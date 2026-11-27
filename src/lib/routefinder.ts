import { Platform } from 'react-native';
import type { FinderFlight, FlightRoute } from './types';

/**
 * Route Finder data — real flights airborne right now, with the routes
 * they are flying, so a simmer can re-fly them. Two free, no-key
 * sources (both verified live on 2026-11-27):
 *
 * LIVE TRAFFIC — adsb.lol, same source as the Tracker:
 *   GET https://api.adsb.lol/v2/type/{TYPE}          all airborne aircraft of a type
 *   GET https://api.adsb.lol/v2/point/{lat}/{lon}/{nm}  traffic within a radius
 * The API sends NO CORS headers, so the web build goes through the
 * /api/finder proxy on the app Worker (which also edge-caches for
 * 30 s); native calls it directly — same pattern as src/lib/tracker.ts.
 *
 * ROUTES — adsbdb public API:
 *   GET https://api.adsbdb.com/v0/callsign/{CALLSIGN}
 *   -> { response: { flightroute: { callsign_icao, airline: { name,
 *        icao }, origin: { icao_code, municipality, name, latitude,
 *        longitude }, destination: { ... } } } }
 * An unknown callsign returns { response: "unknown callsign" }.
 * Web goes through the Worker proxy too (longer edge cache — routes
 * are schedule data); native calls adsbdb directly.
 *
 * Route lookups are the expensive part, so they only happen for
 * flights that pass the current filters and are about to be shown,
 * in small batches, and every result (hit or miss) is cached in
 * memory for the rest of the session.
 */

const ADSB_BASE =
  Platform.OS === 'web' ? '/api/finder' : 'https://api.adsb.lol/v2';
const ROUTE_BASE =
  Platform.OS === 'web' ? '/api/finder/route' : 'https://api.adsbdb.com/v0/callsign';

/** Hub points sampled for the "All types" pool: lat, lon, radius nm.
 *  One point covers ~250 nm, so a handful of the world's busiest
 *  airspaces gives a broad, honest "airborne now" sample. */
const HUB_POINTS: { lat: number; lon: number; nm: number }[] = [
  { lat: 40.7, lon: -74.0, nm: 250 }, // US Northeast (NY / Boston / DC)
  { lat: 33.6, lon: -84.4, nm: 250 }, // US Southeast (Atlanta / Florida)
  { lat: 41.9, lon: -87.6, nm: 250 }, // US Midwest (Chicago / Detroit)
  { lat: 34.0, lon: -118.2, nm: 250 }, // US West (LA / SF / Las Vegas)
  { lat: 51.5, lon: 0.5, nm: 250 }, // London / Paris / Amsterdam
  { lat: 50.1, lon: 8.7, nm: 250 }, // Frankfurt / Munich / Zurich
  { lat: 25.25, lon: 55.36, nm: 250 }, // Gulf (Dubai / Doha / Abu Dhabi)
  { lat: 35.6, lon: 139.7, nm: 250 }, // Japan (Tokyo / Osaka)
];

/** Aircraft types simmers most often re-fly — the type picker chips. */
export const COMMON_TYPES = [
  'A388', 'A359', 'A333', 'A339', 'B77W', 'B789', 'B763',
  'A320', 'A321', 'A21N', 'A20N', 'B738', 'B739', 'B38M',
  'E190', 'AT76',
];

/** ICAO airline code -> name for the majors (filter labels + cards
 *  before a route lookup lands). Routes resolved via adsbdb carry
 *  the authoritative name and override this table. */
export const AIRLINE_NAMES: Record<string, string> = {
  AAL: 'American Airlines', ACA: 'Air Canada', AFR: 'Air France',
  AIC: 'Air India', AMX: 'Aeroméxico', ANA: 'All Nippon Airways',
  ANZ: 'Air New Zealand', ASA: 'Alaska Airlines', AUA: 'Austrian Airlines',
  AVA: 'Avianca', AZA: 'ITA Airways', BAW: 'British Airways',
  CCA: 'Air China', CES: 'China Eastern', CLX: 'Cargolux', CMP: 'Copa Airlines',
  CPA: 'Cathay Pacific', CSN: 'China Southern', DAL: 'Delta Air Lines',
  DLH: 'Lufthansa', EIN: 'Aer Lingus', ELY: 'El Al', ETH: 'Ethiopian Airlines',
  ETD: 'Etihad Airways', EVA: 'EVA Air', FDX: 'FedEx Express', FFT: 'Frontier Airlines',
  FIN: 'Finnair', GFA: 'Gulf Air', GLO: 'GOL Linhas Aéreas', GTI: 'Atlas Air',
  HAL: 'Hawaiian Airlines', IBE: 'Iberia', ICE: 'Icelandair', JAL: 'Japan Airlines',
  JBU: 'JetBlue', KAL: 'Korean Air', KLM: 'KLM Royal Dutch Airlines',
  KQA: 'Kenya Airways', LAN: 'LATAM Airlines', LOT: 'LOT Polish Airlines',
  MEA: 'Middle East Airlines', NKS: 'Spirit Airlines', OMA: 'Oman Air',
  QFA: 'Qantas', QTR: 'Qatar Airways', RAM: 'Royal Air Maroc',
  RJA: 'Royal Jordanian', SAS: 'Scandinavian Airlines', SIA: 'Singapore Airlines',
  SVA: 'Saudia', SWA: 'Southwest Airlines', SWR: 'SWISS', TAP: 'TAP Air Portugal',
  THA: 'Thai Airways', THY: 'Turkish Airlines', UAE: 'Emirates',
  UAL: 'United Airlines', UPS: 'UPS Airlines', VIR: 'Virgin Atlantic',
  VLG: 'Vueling', WJA: 'WestJet',
};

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

async function fetchJson(url: string, what: string): Promise<Dict> {
  let res: Response;
  try {
    res = await fetch(url, { headers: { Accept: 'application/json' } });
  } catch {
    throw new Error(`Network error — could not reach ${what}. Check your connection and try again.`);
  }
  if (res.status === 429) {
    throw new Error(
      'The free ADS-B network is rate-limiting requests right now. Wait a few seconds and try again.',
    );
  }
  if (!res.ok) throw new Error(`${what} returned HTTP ${res.status}. Please try again.`);
  return dict(await res.json());
}

/* ------------------------------------------------------------------ */
/* Live pool (adsb.lol)                                                */
/* ------------------------------------------------------------------ */

/** Airline-style callsign: 3 letters + a number (DAL415, BAW117…). */
const AIRLINE_CS = /^[A-Z]{3}\d/;

function parsePool(data: Dict, into: Map<string, FinderFlight>): void {
  for (const raw of arr(data['ac'])) {
    const a = dict(raw);
    const callsign = (str(a['flight']) ?? '').toUpperCase();
    const alt = a['alt_baro'];
    const lat = num(a['lat']);
    const lon = num(a['lon']);
    const type = str(a['t']);
    // Airborne only (alt_baro is the string "ground" on the ground),
    // with a position, an airline-style callsign and a known type.
    if (!AIRLINE_CS.test(callsign)) continue;
    if (typeof alt !== 'number' || lat == null || lon == null || !type) continue;
    const hex = str(a['hex']) ?? callsign;
    if (into.has(hex)) continue;
    into.set(hex, {
      callsign,
      airlineCode: callsign.slice(0, 3),
      registration: str(a['r']),
      aircraftType: type.toUpperCase(),
      latitude: lat,
      longitude: lon,
      altitudeFt: alt,
      groundSpeedKt: num(a['gs']),
    });
  }
}

/**
 * Fetch the live pool. With a type, one global /v2/type query (every
 * airborne aircraft of that type worldwide). Without, the hub points
 * above are sampled and merged. Throws with a friendly message on
 * failure — callers show it with a retry; an empty pool is NOT an
 * error here.
 */
export async function fetchAirbornePool(type: string | null): Promise<FinderFlight[]> {
  const pool = new Map<string, FinderFlight>();
  if (type) {
    const data = await fetchJson(`${ADSB_BASE}/type/${encodeURIComponent(type)}`, 'The ADS-B service');
    parsePool(data, pool);
  } else {
    const results = await Promise.allSettled(
      HUB_POINTS.map((p) =>
        fetchJson(`${ADSB_BASE}/point/${p.lat}/${p.lon}/${p.nm}`, 'The ADS-B service'),
      ),
    );
    let ok = 0;
    for (const r of results) {
      if (r.status === 'fulfilled') {
        ok += 1;
        parsePool(r.value, pool);
      }
    }
    if (ok === 0) {
      const first = results.find((r) => r.status === 'rejected');
      throw first && first.status === 'rejected'
        ? first.reason
        : new Error('Could not load live traffic. Please try again.');
    }
  }
  return [...pool.values()];
}

/* ------------------------------------------------------------------ */
/* Routes (adsbdb) — session-cached                                    */
/* ------------------------------------------------------------------ */

const routeCache = new Map<string, FlightRoute | null>();

export async function fetchRoute(callsign: string): Promise<FlightRoute | null> {
  const cs = callsign.toUpperCase();
  const hit = routeCache.get(cs);
  if (hit !== undefined) return hit;
  let route: FlightRoute | null = null;
  try {
    const data = await fetchJson(`${ROUTE_BASE}/${encodeURIComponent(cs)}`, 'The route service');
    const resp = data['response'];
    if (typeof resp === 'object' && resp !== null) {
      const fr = dict(dict(resp)['flightroute']);
      const airline = dict(fr['airline']);
      const origin = dict(fr['origin']);
      const destination = dict(fr['destination']);
      const oIcao = str(origin['icao_code']);
      const dIcao = str(destination['icao_code']);
      if (oIcao && dIcao) {
        route = {
          callsignIcao: str(fr['callsign_icao']) ?? cs,
          airlineName: str(airline['name']),
          airlineIcao: str(airline['icao']),
          origin: oIcao,
          originCity: str(origin['municipality']),
          originName: str(origin['name']),
          originLat: num(origin['latitude']),
          originLon: num(origin['longitude']),
          destination: dIcao,
          destinationCity: str(destination['municipality']),
          destinationName: str(destination['name']),
          destinationLat: num(destination['latitude']),
          destinationLon: num(destination['longitude']),
        };
      }
    }
  } catch {
    // A failed lookup is a miss, not a screen error — the flight is
    // simply skipped (and not cached, so a later batch can retry it).
    return null;
  }
  routeCache.set(cs, route);
  return route;
}

/* ------------------------------------------------------------------ */
/* Math + SimBrief hand-off                                            */
/* ------------------------------------------------------------------ */

/** Great-circle distance in nautical miles. */
export function haversineNm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 3440.065; // earth radius, nm
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  return 2 * R * Math.asin(Math.sqrt(a));
}

/**
 * Rough block-time estimate from distance + aircraft class: cruise
 * groundspeed for the class plus a fixed 30 min for taxi, climb and
 * descent. An estimate only — the card labels it as one.
 */
export function estimateBlockMin(distanceNm: number, type: string): number {
  const t = type.toUpperCase();
  let cruiseKt = 450; // narrowbody jets
  if (/^(AT[45]|DH8|DHC|SF34)/.test(t)) cruiseKt = 270; // turboprops
  else if (/^(CRJ|E1[3479]|BCS|SU9)/.test(t)) cruiseKt = 430; // regional jets
  else if (/^(A3[3-9]|A30|A31|B7[4-9]|MD1|IL9)/.test(t)) cruiseKt = 490; // widebodies
  const mins = (distanceNm / cruiseKt) * 60 + 30;
  return Math.max(35, Math.round(mins / 5) * 5);
}

/** DAL415 -> { airline: 'DAL', fltnum: '415' } (SimBrief's split). */
export function splitCallsign(cs: string): { airline: string; fltnum: string } | null {
  const m = /^([A-Z]{3})(\d{1,4}[A-Z]?)$/.exec(cs.toUpperCase());
  return m ? { airline: m[1], fltnum: m[2] } : null;
}

/**
 * SimBrief dispatch page, pre-filled. Uses the documented dispatch
 * redirect (dispatch.simbrief.com/options/custom) with the standard
 * SimBrief API parameter names: orig, dest and type are the required
 * trio; airline + fltnum carry the flight's identity. The user
 * reviews and generates there; SimDeck then fetches the finished
 * plan by Pilot ID exactly like any other briefing.
 */
export function simbriefDispatchUrl(flight: FinderFlight, route: FlightRoute): string {
  const params = new URLSearchParams({
    orig: route.origin,
    dest: route.destination,
    type: flight.aircraftType,
  });
  const split = splitCallsign(route.callsignIcao) ?? splitCallsign(flight.callsign);
  if (split) {
    params.set('airline', split.airline);
    params.set('fltnum', split.fltnum);
  }
  return `https://dispatch.simbrief.com/options/custom?${params.toString()}`;
}
