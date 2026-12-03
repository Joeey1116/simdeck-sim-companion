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
 * CALLSIGN FORMS — ADS-B broadcasts the ICAO callsign (ELY5), but
 * people type the IATA flight number (LY05). fetchRealFlight tries
 * the typed form plus spelling variants (leading zeros in/out) and
 * IATA<->ICAO airline-code translations, so LY05 finds ELY5.
 *
 * ROUTE FALLBACK — adsbdb (community route database, CORS *):
 *   GET https://api.adsbdb.com/v0/callsign/{ICAO_CALLSIGN}
 * When a flight is not on the live network (e.g. mid-ocean, outside
 * ground-receiver coverage — satellite ADS-B is paid data), the
 * tracker can still show that the flight exists and the route it
 * flies. No position is ever invented for it.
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

/** IATA -> ICAO airline codes for the carriers people most often track. */
const IATA_TO_ICAO: Record<string, string> = {
  LY: 'ELY', IZ: 'AIZ', DL: 'DAL', UA: 'UAL', AA: 'AAL', WN: 'SWA',
  B6: 'JBU', AS: 'ASA', NK: 'NKS', F9: 'FFT', HA: 'HAL', AC: 'ACA',
  WS: 'WJA', AM: 'AMX', AV: 'AVA', CM: 'CMP', LA: 'LAN', G3: 'GLO',
  BA: 'BAW', VS: 'VIR', EI: 'EIN', LH: 'DLH', AF: 'AFR', KL: 'KLM',
  IB: 'IBE', VY: 'VLG', FR: 'RYR', U2: 'EZY', W6: 'WZZ', LX: 'SWR',
  OS: 'AUA', SN: 'BEL', TP: 'TAP', SK: 'SAS', AY: 'FIN', A3: 'AEE',
  LO: 'LOT', TK: 'THY', PC: 'PGT', EK: 'UAE', EY: 'ETD', QR: 'QTR',
  GF: 'GFA', SV: 'SVA', RJ: 'RJA', ME: 'MEA', KU: 'KAC', MS: 'MSR',
  AT: 'RAM', ET: 'ETH', KQ: 'KQA', SA: 'SAA', QF: 'QFA', NZ: 'ANZ',
  SQ: 'SIA', CX: 'CPA', NH: 'ANA', JL: 'JAL', KE: 'KAL', OZ: 'AAR',
  CA: 'CCA', MU: 'CES', CZ: 'CSN', AI: 'AIC', '6E': 'IGO',
};

/**
 * Every reasonable spelling of the typed callsign, most likely first:
 * as typed, flight number without leading zeros, zero-padded to 3,
 * and the same three with the airline code translated IATA<->ICAO.
 * (LY05 -> LY05, LY5, LY005, ELY5, ELY005.)
 */
export function callsignCandidates(input: string): string[] {
  const cs = normalizeCallsign(input);
  const out: string[] = [];
  const push = (s?: string) => {
    if (s && !out.includes(s)) out.push(s);
  };
  push(cs);
  // Parse prefix + flight number. The prefix must be tried as ICAO
  // (3 letters) and as IATA (2 chars) separately — a single greedy
  // pattern eats the flight number's leading zero into the prefix
  // (LY05 -> prefix "LY0"), which breaks every variant.
  const icao = cs.match(/^([A-Z]{3})(\d{1,4})([A-Z])?$/);
  const iata = cs.match(/^([A-Z0-9]{2})(\d{1,4})([A-Z])?$/);
  let parsed: RegExpMatchArray | null = null;
  if (icao && !iata) parsed = icao;
  else if (iata && IATA_TO_ICAO[iata[1]]) parsed = iata;
  else if (icao) parsed = icao;
  else if (iata) parsed = iata;
  if (parsed) {
    const prefix = parsed[1];
    const bare = String(parseInt(parsed[2], 10));
    const suffix = parsed[3] ?? '';
    push(prefix + bare + suffix);
    push(prefix + bare.padStart(3, '0') + suffix);
    const icaoCode = IATA_TO_ICAO[prefix];
    if (icaoCode) {
      push(icaoCode + bare + suffix);
      push(icaoCode + bare.padStart(3, '0') + suffix);
    }
    const iataCode = Object.keys(IATA_TO_ICAO).find((k) => IATA_TO_ICAO[k] === prefix);
    if (iataCode) {
      push(iataCode + bare + suffix);
      push(iataCode + bare.padStart(3, '0') + suffix);
    }
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* Real flights (ADS-B)                                                */
/* ------------------------------------------------------------------ */

async function fetchAdsbLol(cs: string): Promise<TrackedFlight | null> {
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
/* Dynamic airline resolution — ANY airline, not just the table above  */
/* ------------------------------------------------------------------ */

const airlineCache = new Map<string, string | null>();

/** IATA airline code -> ICAO code via adsbdb's airline database. */
async function resolveIcaoForIata(iata: string): Promise<string | null> {
  if (IATA_TO_ICAO[iata]) return IATA_TO_ICAO[iata];
  if (airlineCache.has(iata)) return airlineCache.get(iata) ?? null;
  let icao: string | null = null;
  try {
    const res = await fetch(`https://api.adsbdb.com/v0/airline/${encodeURIComponent(iata)}`, {
      headers: { Accept: 'application/json' },
    });
    if (res.ok) {
      const data = dict(await res.json());
      const first = arr(data['response']).map(dict)[0];
      if (first) icao = str(first['icao']) ?? null;
    }
  } catch {
    icao = null;
  }
  airlineCache.set(iata, icao);
  return icao;
}

/**
 * callsignCandidates plus, when the typed prefix is an IATA airline
 * code the built-in table doesn't know, its ICAO translation looked
 * up live — so the spelling fix works for every airline, not a list.
 */
async function allCandidates(input: string): Promise<string[]> {
  const out = callsignCandidates(input);
  const cs = normalizeCallsign(input);
  const iata = cs.match(/^([A-Z0-9]{2})(\d{1,4})([A-Z])?$/);
  if (iata && !IATA_TO_ICAO[iata[1]]) {
    const icao = await resolveIcaoForIata(iata[1]);
    if (icao) {
      const bare = String(parseInt(iata[2], 10));
      const suffix = iata[3] ?? '';
      for (const c of [icao + bare + suffix, icao + bare.padStart(3, '0') + suffix]) {
        if (!out.includes(c)) out.push(c);
      }
    }
  }
  return out;
}

export async function fetchRealFlight(callsignInput: string): Promise<TrackedFlight | null> {
  const cs = normalizeCallsign(callsignInput);
  if (!cs) throw new Error('Enter a flight number or callsign, e.g. DL415 or LY012.');
  // Try every spelling (LY05 also tries ELY5) until one is airborne.
  for (const candidate of await allCandidates(cs)) {
    const f = await fetchAdsbLol(candidate);
    if (f) return f;
  }
  return null;
}

/* ------------------------------------------------------------------ */
/* Route fallback (adsbdb) — flight exists, but no live position       */
/* ------------------------------------------------------------------ */

export interface FlightRouteInfo {
  callsign: string; // ICAO callsign, e.g. ELY5
  callsignIata?: string; // IATA flight number, e.g. LY5
  airline?: string;
  originIata?: string;
  originIcao?: string;
  originName?: string; // city, e.g. "Tel Aviv"
  originAirport?: string; // airport name, e.g. "Ben Gurion"
  destinationIata?: string;
  destinationIcao?: string;
  destinationName?: string;
  destinationAirport?: string;
}

/**
 * FlightAware's public flight page for a callsign. Their idents use
 * the ICAO callsign with no zero padding (ELY5, not ELY005) — the
 * page itself is free to view, and it's the honest hand-off when a
 * flight is outside the free network's coverage.
 */
export function flightAwareUrl(callsignInput: string): string {
  const cs = normalizeCallsign(callsignInput);
  const m = cs.match(/^([A-Z]{3})(\d{1,4})([A-Z])?$/);
  const ident = m ? m[1] + String(parseInt(m[2], 10)) + (m[3] ?? '') : cs;
  return `https://www.flightaware.com/live/flight/${ident}`;
}

/** The IATA flight-number form (LY5) of any callsign spelling, if derivable. */
export function iataFormOf(callsignInput: string): string | undefined {
  const cs = normalizeCallsign(callsignInput);
  const icao = cs.match(/^([A-Z]{3})(\d{1,4})([A-Z])?$/);
  if (icao) {
    const iata = Object.keys(IATA_TO_ICAO).find((k) => IATA_TO_ICAO[k] === icao[1]);
    return iata ? iata + String(parseInt(icao[2], 10)) + (icao[3] ?? '') : undefined;
  }
  const iata = cs.match(/^([A-Z0-9]{2})(\d{1,4})([A-Z])?$/);
  if (iata) return iata[1] + String(parseInt(iata[2], 10)) + (iata[3] ?? '');
  return undefined;
}

export interface TrackerLink {
  label: string;
  url: string;
}

/**
 * Free public tracking pages for one flight. FlightAware and
 * FlightStats/Flightradar24 cover oceanic flights with satellite /
 * fused data the free ADS-B network can't see; ADS-B Exchange is the
 * same community data as adsb.lol on a map. URL formats verified live
 * on 2026-12-03 (FR24 bot-walls scripts but the path is canonical).
 */
export function trackerLinks(icaoCallsign: string, iataCallsign?: string): TrackerLink[] {
  const links: TrackerLink[] = [{ label: 'FlightAware', url: flightAwareUrl(icaoCallsign) }];
  const iata = iataCallsign ?? iataFormOf(icaoCallsign);
  if (iata) {
    links.push({
      label: 'Flightradar24',
      url: `https://www.flightradar24.com/flight/${iata.toLowerCase()}`,
    });
    const m = iata.match(/^([A-Z0-9]{2})(\d{1,4})$/);
    if (m) {
      links.push({
        label: 'FlightStats',
        url: `https://www.flightstats.com/v2/flight-tracker/${m[1]}/${parseInt(m[2], 10)}`,
      });
    }
  }
  links.push({
    label: 'ADS-B Exchange',
    url: `https://globe.adsbexchange.com/?callsign=${encodeURIComponent(normalizeCallsign(icaoCallsign))}`,
  });
  return links;
}

/**
 * Look up the flight's route on adsbdb. Returns null when the flight
 * number is unknown there too. Never carries a position — this only
 * proves the flight exists and says where it flies.
 */
export async function fetchFlightRoute(callsignInput: string): Promise<FlightRouteInfo | null> {
  const cs = normalizeCallsign(callsignInput);
  if (!cs) return null;
  // adsbdb only accepts ICAO callsigns — try those spellings first.
  const candidates = (await allCandidates(cs)).sort(
    (a, b) => (/^[A-Z]{3}/.test(a) ? 0 : 1) - (/^[A-Z]{3}/.test(b) ? 0 : 1),
  );
  for (const candidate of candidates) {
    let res: Response;
    try {
      res = await fetch(`https://api.adsbdb.com/v0/callsign/${encodeURIComponent(candidate)}`, {
        headers: { Accept: 'application/json' },
      });
    } catch {
      return null; // offline — the live lookup's error path already reported
    }
    if (!res.ok) continue;
    const data = dict(await res.json());
    const route = dict(dict(data['response'])['flightroute']);
    if (!route || Object.keys(route).length === 0) continue;
    const airline = dict(route['airline']);
    const origin = dict(route['origin']);
    const destination = dict(route['destination']);
    return {
      callsign: str(route['callsign_icao']) ?? str(route['callsign']) ?? candidate,
      callsignIata: str(route['callsign_iata']),
      airline: str(airline['name']),
      originIata: str(origin['iata_code']),
      originIcao: str(origin['icao_code']),
      originName: str(origin['municipality']),
      originAirport: str(origin['name']),
      destinationIata: str(destination['iata_code']),
      destinationIcao: str(destination['icao_code']),
      destinationName: str(destination['municipality']),
      destinationAirport: str(destination['name']),
    };
  }
  return null;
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
