# SimDeck Bridge

A tiny program that runs on your sim PC and feeds live telemetry from
your flight simulator to the **SimDeck** app (Tracker → My Sim Flight →
Sim Link): position, altitude, speed, heading, vertical speed and
air/ground state, about once per second, over your home Wi-Fi.

**Works with Microsoft Flight Simulator (2020) and MSFS 2024** — both
use the same SimConnect protocol, and this bridge attaches to whichever
one is running.

## Install & run

1. Install Python 3.9+ from [python.org](https://www.python.org/downloads/)
   (on Windows, tick "Add Python to PATH" during setup).
2. Install the SimConnect client library:
   ```
   pip install SimConnect
   ```
3. Start Microsoft Flight Simulator (2020 or 2024) and load into a flight.
4. Run the bridge:
   ```
   python bridge.py
   ```
5. The first time, Windows Firewall will ask — allow it (Private network).
   Without this, your phone can't reach the bridge.
6. The bridge prints an address like `192.168.1.50:8950`. In the SimDeck
   app, enter it under **Settings → Sim Link → Sim bridge address**.
7. Open **Tracker → My Sim Flight → Sim Link** in the app. Keep the
   bridge window open while you fly; Ctrl+C stops it.

Your phone and the PC must be on the **same Wi-Fi network**. Sim Link
works in the SimDeck app — the web version can't reach the bridge
(browsers block local-network calls from secure pages).

If no sim is running, the bridge still answers with
`"connected": false`, so the app can tell "bridge found, waiting for
the sim" apart from "no bridge at this address".

## The /state protocol

`GET http://<bridge-address>/state` returns one JSON document:

| Field | Type | Meaning |
|---|---|---|
| `connected` | bool | Bridge ↔ simulator link is up |
| `aircraft` | string | Simulator aircraft title |
| `latitude` | number | Degrees, +N / −S |
| `longitude` | number | Degrees, +E / −W |
| `altitude_ft` | number | Plane altitude, feet MSL |
| `ground_speed_kt` | number | Ground speed, knots |
| `heading_deg` | number | True heading, 0–360 |
| `vertical_speed_fpm` | number | Vertical speed, feet/minute (+ climbing) |
| `on_ground` | bool | Weight on wheels |
| `sim_time_utc` | string | ISO timestamp (optional) |

The protocol is deliberately simulator-agnostic — the app only reads
this JSON. SimVars read from MSFS: `PLANE LATITUDE`, `PLANE LONGITUDE`,
`PLANE ALTITUDE`, `GROUND VELOCITY`, `PLANE HEADING DEGREES TRUE`,
`VERTICAL SPEED`, `SIM ON GROUND`, `TITLE`.

## Roadmap

- **X-Plane support is planned** via an adapter (X-Plane 12 REST API /
  DataRef over UDP) that serves this same `/state` protocol, so the app
  won't need to change when it lands.
