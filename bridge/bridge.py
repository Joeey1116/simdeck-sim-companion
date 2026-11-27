#!/usr/bin/env python3
"""
SimDeck Bridge — Microsoft Flight Simulator -> SimDeck app.

Reads live telemetry from Microsoft Flight Simulator (2020) or
MSFS 2024 over SimConnect and serves it as one JSON document:

    GET http://<this-pc>:8950/state

    {
      "connected": true,
      "aircraft": "Boeing 737-800",
      "latitude": 40.6413, "longitude": -73.7781,
      "altitude_ft": 0, "ground_speed_kt": 0,
      "heading_deg": 130, "vertical_speed_fpm": 0,
      "on_ground": true,
      "sim_time_utc": "2026-11-27T18:04:12Z"
    }

SimConnect is the same client protocol in MSFS 2020 and MSFS 2024 —
this bridge is generic: it attaches to whichever sim is running.
When no sim is running (or no flight is loaded) it still serves
/state with "connected": false so the app can say "bridge found,
waiting for the sim" instead of timing out.

Requirements: Python 3.9+, `pip install SimConnect`, the sim running.
Run:  python bridge.py
"""

import json
import socket
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

PORT = 8950

# SimVars read on every poll, mapped to the /state protocol fields.
REQUESTS = [
    # (SimVar name, unit, protocol field)
    ("PLANE LATITUDE", "degrees", "latitude"),
    ("PLANE LONGITUDE", "degrees", "longitude"),
    ("PLANE ALTITUDE", "feet", "altitude_ft"),
    ("GROUND VELOCITY", "knots", "ground_speed_kt"),
    ("PLANE HEADING DEGREES TRUE", "degrees", "heading_deg"),
    ("VERTICAL SPEED", "feet per minute", "vertical_speed_fpm"),
    ("SIM ON GROUND", "bool", "on_ground"),
    ("TITLE", None, "aircraft"),
]

_state = {"connected": False}
_state_lock = threading.Lock()
_sim_name = None


def _get(getter, name, unit=None):
    """Best-effort SimVar read — different SimConnect package versions
    expose slightly different getter call shapes, so try the known ones."""
    try:
        if unit is not None:
            try:
                return getter.get(name, unit)
            except TypeError:
                pass
        return getter.get(name)
    except Exception:
        return None


def telemetry_loop():
    """Keep a SimConnect session open and refresh the shared state."""
    global _sim_name
    try:
        from SimConnect import AircraftRequests, SimConnect
    except ImportError:
        print("ERROR: the SimConnect package is not installed.")
        print("Install it with:  pip install SimConnect")
        return

    while True:
        sm = None
        try:
            sm = SimConnect()
            aq = AircraftRequests(sm, _time=200)
            # The API does not consistently expose the sim's product
            # name; use it when present, stay generic otherwise.
            _sim_name = (
                getattr(sm, "sim_name", None)
                or getattr(sm, "FacName", None)
                or "Microsoft Flight Simulator"
            )
            print(f"Connected to {_sim_name} — serving live telemetry.")
            with _state_lock:
                _state["connected"] = True
            while True:
                snap = {"connected": True}
                for var, unit, field in REQUESTS:
                    value = _get(aq, var, unit)
                    if value is None:
                        continue
                    if field == "on_ground":
                        snap[field] = bool(value)
                    elif field == "aircraft":
                        snap[field] = str(value)
                    else:
                        snap[field] = round(float(value), 5)
                snap["sim_time_utc"] = time.strftime(
                    "%Y-%m-%dT%H:%M:%SZ", time.gmtime()
                )
                with _state_lock:
                    _state.clear()
                    _state.update(snap)
                time.sleep(0.25)
        except Exception:
            with _state_lock:
                _state.clear()
                _state.update({"connected": False})
            try:
                if sm is not None:
                    sm.exit()
            except Exception:
                pass
            time.sleep(2)  # sim not running yet — keep retrying quietly


class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path.split("?")[0] != "/state":
            self.send_response(404)
            self.send_header("Access-Control-Allow-Origin", "*")
            self.end_headers()
            return
        with _state_lock:
            body = json.dumps(_state).encode()
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, OPTIONS")
        self.end_headers()

    def log_message(self, *args):  # keep the console clean
        pass


def local_ip():
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except Exception:
        return socket.gethostbyname(socket.gethostname())


def main():
    ip = local_ip()
    print("=" * 56)
    print("  SimDeck Bridge")
    print("  Works with Microsoft Flight Simulator (2020) and MSFS 2024")
    print("=" * 56)
    print()
    print("  In the SimDeck app:  Settings -> Sim Link -> Sim bridge address")
    print(f"  Enter this address:  {ip}:{PORT}")
    print()
    print("  Keep this window open while you fly. Ctrl+C to stop.")
    print("  Waiting for the sim to start..." )
    threading.Thread(target=telemetry_loop, daemon=True).start()
    server = ThreadingHTTPServer(("0.0.0.0", PORT), Handler)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nBridge stopped.")


if __name__ == "__main__":
    main()
