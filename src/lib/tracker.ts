import { Platform } from 'react-native';
import type { TrackedFlight, VatsimFlight } from './types';

/**
 * Live flight tracking — two free, no-key sources, both verified live
 * on 2026-11-27:
 *
 * REAL FLIGHTS — adsb.lol (community ADS-B aggregator, ODbL data):
 *   GET https://api.adsb.lol/v2/callsign/{CALLSIGN}
 *   -> { ac: [ { flight, r, t, lat, lon, alt_baro (ft | "ground"), gs
 *        (kt), track (deg), baro_rate (fpm), squawk, ... } ], total }
 * An empty `ac` array means the flight is not airborne / not found.
 * The API sends NO CORS headers, so the web build goes through the
 * same-origin /api/track proxy on the app Worker; native calls it
 * directly. adsb.lol provides no route (origin/destination) data.
 *
 * VATSIM — the network's official v3 data feed:
 *   GET https://data.vatsim.net/v3/vatsim-data.json  (~2 MB, all pilots)
 * Sends `Access-Control-Allow-Origin: *`, so web and native both fetch
 * it directly. Each pilot carries lat/lon/altitude/groundspeed/heading
 * plus their filed flight_plan (departure, arrival, deptime, enroute).
 */

const REAL_BASE =
  Platform.OS === 'web' ? '/api/track' : 'https://api.adsb.lol/v2/callsign';

const VATSIM_FEED = 'https://data.vatsim.net/v3/vatsim-data.json';

type Dict = Record<string, unknown>;

function dict(v: unknown): Dict {
  return typeof v === 'object' && v !== null ? (v as Dict) : {};
}

function arr(v: unknown): unknown[] {
  return Array.isArray(v) ? v : [];
}

function num(v: unknown): number | undefined {
  if (typeof v === 'number') return Number.isFinite(v) ? v : undefined;
  if (typeof v === 'string') {
    const n = Number(v);
    return Number.isFinite(n) && v.trim() !== '' ? n : undefined;
  }
  return undefined;
}

function str(v: unknown): string | undefined {
  return typeof v === 'string' && v.trim() !== '' ? v.trim() : undefined;
}

export function normalizeCallsign(input: string): string {
  return input.trim().toUpperCase().replace(/\s+/g, '');
}

/* ------------------------------------------------------------------ */
/* Real flights (ADS-B)                                                */
/* ------------------------------------------------------------------ */

export async function fetchRealFlight(callsignInput: string): Promise<TrackedFlight | null> {
  const cs = normalizeCallsign(callsignInput);
  if (!cs) throw new Error('Enter a flight number or callsign, e.g. DL415 or LY012.');
  let res: Response;
  try {
    res = await fetch(`${REAL_BASE}/${encodeURIComponent(cs)}`, {
      headers: { Accept: 'application/json' },
    });
  } catch {
    throw new Error('Network error — could not reach the tracking service. Check your connection and try again.');
  }
  if (res.status === 429) {
    throw new Error(
      'The free ADS-B network is rate-limiting requests right now. Wait a few seconds and try again.',
    );
  }
  if (!res.ok) throw new Error(`Tracking service returned HTTP ${res.status}. Please try again.`);
  const data = dict(await res.json());
  const ac = arr(data['ac']).map(dict);
  if (ac.length === 0) return null;
  // Prefer an entry that actually has a position.
  const a = ac.find((x) => num(x['lat']) != null && num(x['lon']) != null) ?? ac[0];
  const lat = num(a['lat']);
  const lon = num(a['lon']);
  if (lat == null || lon == null) return null;
  const altRaw = a['alt_baro'];
  return {
    callsign: str(a['flight']) ?? cs,
    registration: str(a['r']),
    aircraftType: str(a['t']),
    latitude: lat,
    longitude: lon,
    altitudeFt: typeof altRaw === 'number' ? altRaw : undefined,
    onGround: altRaw === 'ground',
    groundSpeedKt: num(a['gs']),
    headingDeg: num(a['track']),
    verticalRateFpm: num(a['baro_rate']),
    squawk: str(a['squawk']),
    fetchedAt: Date.now(),
  };
}

/* ------------------------------------------------------------------ */
/* VATSIM                                                              */
/* ------------------------------------------------------------------ */

/** "HHMM" zulu strings from a VATSIM flight plan -> minutes. */
function hhmmToMin(v: unknown): number | undefined {
  const s = str(v);
  if (!s || !/^\d{3,4}$/.test(s)) return undefined;
  const padded = s.padStart(4, '0');
  const hh = Number(padded.slice(0, 2));
  const mm = Number(padded.slice(2, 4));
  if (hh > 23 || mm > 59) return undefined;
  return hh * 60 + mm;
}

function vatsimProgress(pilot: Dict): number | undefined {
  const plan = dict(pilot['flight_plan']);
  const dep = hhmmToMin(plan['deptime']);
  const enr = hhmmToMin(plan['enroute_time']);
  if (dep == null || enr == null || enr <= 0) return undefined;
  const now = new Date();
  const nowMin = now.getUTCHours() * 60 + now.getUTCMinutes();
  let elapsed = nowMin - dep;
  if (elapsed < -60) elapsed += 24 * 60; // filed for a departure just past midnight UTC
  if (elapsed < 0 || elapsed > enr * 1.5) return undefined;
  return Math.min(1, Math.max(0, elapsed / enr));
}

export async function fetchVatsimFlight(callsignInput: string): Promise<VatsimFlight | null> {
  const cs = normalizeCallsign(callsignInput);
  if (!cs) throw new Error('Enter your VATSIM callsign, e.g. ASA1247.');
  let res: Response;
  try {
    res = await fetch(VATSIM_FEED, { headers: { Accept: 'application/json' } });
  } catch {
    throw new Error('Network error — could not reach VATSIM. Check your connection and try again.');
  }
  if (!res.ok) throw new Error(`VATSIM feed returned HTTP ${res.status}. Please try again.`);
  const data = dict(await res.json());
  const pilots = arr(data['pilots']).map(dict);
  const p = pilots.find((x) => (str(x['callsign']) ?? '').toUpperCase() === cs);
  if (!p) return null;
  const lat = num(p['latitude']);
  const lon = num(p['longitude']);
  if (lat == null || lon == null) return null;
  const plan = dict(p['flight_plan']);
  return {
    callsign: str(p['callsign']) ?? cs,
    pilotName: str(p['name']),
    aircraft: str(plan['aircraft_short']) ?? str(plan['aircraft']),
    latitude: lat,
    longitude: lon,
    altitudeFt: num(p['altitude']) ?? 0,
    groundSpeedKt: num(p['groundspeed']) ?? 0,
    headingDeg: num(p['heading']) ?? 0,
    departure: str(plan['departure']),
    arrival: str(plan['arrival']),
    cruiseAltitude: str(plan['altitude']),
    progress: vatsimProgress(p),
    fetchedAt: Date.now(),
  };
}

/** Link out to the position on a map (no embedded map SDK). */
export function mapUrl(lat: number, lon: number): string {
  return `https://www.openstreetmap.org/?mlat=${lat.toFixed(5)}&mlon=${lon.toFixed(5)}#map=8/${lat.toFixed(5)}/${lon.toFixed(5)}`;
}
