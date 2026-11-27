import { Platform } from 'react-native';
import type { AirportInfo, FinderFlight, FlightRoute } from './types';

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

/* ------------------------------------------------------------------ */
/* Departing soon — ground board (fallback data path)                  */
/*                                                                     */
/* There is no free, no-key feed of true scheduled departures that    */
/* an app can call at runtime (the FlightAware data in the agent      */
/* environment is a managed CLI service with no endpoint a deployed   */
/* app or Worker can reach, and every public schedule API needs a     */
/* paid key). So this board shows something real instead: aircraft    */
/* physically ON THE GROUND at the chosen airport right now that      */
/* carry airline callsigns, enriched with their adsbdb routes. They   */
/* are likely to depart soon — but NO departure time is published     */
/* for them here, and the UI says exactly that. Nothing is invented.  */
/* ------------------------------------------------------------------ */

const WX_BASE =
  Platform.OS === 'web' ? '/api/wx' : 'https://aviationweather.gov/api/data';

/** Major airports with known coordinates — instant, no lookup. Any
 *  other ICAO resolves through the NOAA station info service (the
 *  same source the Weather tab uses, via the same /api/wx proxy). */
export const AIRPORT_COORDS: Record<string, { lat: number; lon: number; name: string }> = {
  KJFK: { lat: 40.6413, lon: -73.7781, name: 'New York JFK' },
  KLAX: { lat: 33.9416, lon: -118.4085, name: 'Los Angeles Intl' },
  KATL: { lat: 33.6407, lon: -84.4277, name: 'Atlanta Hartsfield-Jackson' },
  KORD: { lat: 41.9742, lon: -87.9073, name: "Chicago O'Hare" },
  KDFW: { lat: 32.8998, lon: -97.0403, name: 'Dallas/Fort Worth' },
  KDEN: { lat: 39.8561, lon: -104.6737, name: 'Denver Intl' },
  KSFO: { lat: 37.6213, lon: -122.379, name: 'San Francisco Intl' },
  KSEA: { lat: 47.4502, lon: -122.3088, name: 'Seattle-Tacoma' },
  KLAS: { lat: 36.084, lon: -115.1537, name: 'Las Vegas Harry Reid' },
  KMIA: { lat: 25.7959, lon: -80.287, name: 'Miami Intl' },
  KBOS: { lat: 42.3656, lon: -71.0096, name: 'Boston Logan' },
  KEWR: { lat: 40.6895, lon: -74.1745, name: 'Newark Liberty' },
  KLGA: { lat: 40.7769, lon: -73.874, name: 'New York LaGuardia' },
  KDCA: { lat: 38.8512, lon: -77.0402, name: 'Washington National' },
  KIAH: { lat: 29.9902, lon: -95.3368, name: 'Houston Intercontinental' },
  KPHX: { lat: 33.4373, lon: -112.0078, name: 'Phoenix Sky Harbor' },
  KSAN: { lat: 32.7338, lon: -117.1933, name: 'San Diego Intl' },
  KPDX: { lat: 45.5898, lon: -122.5951, name: 'Portland Intl (OR)' },
  KSLC: { lat: 40.7899, lon: -111.9791, name: 'Salt Lake City Intl' },
  KAUS: { lat: 30.1975, lon: -97.6664, name: 'Austin-Bergstrom' },
  KBNA: { lat: 36.1263, lon: -86.6774, name: 'Nashville Intl' },
  KMSP: { lat: 44.8848, lon: -93.2223, name: 'Minneapolis-St Paul' },
  KDTW: { lat: 42.2162, lon: -83.3554, name: 'Detroit Metro' },
  KBWI: { lat: 39.1774, lon: -76.6684, name: 'Baltimore/Washington' },
  KCLT: { lat: 35.2144, lon: -80.9473, name: 'Charlotte Douglas' },
  CYYZ: { lat: 43.6777, lon: -79.6248, name: 'Toronto Pearson' },
  CYVR: { lat: 49.1967, lon: -123.1815, name: 'Vancouver Intl' },
  EGLL: { lat: 51.47, lon: -0.4543, name: 'London Heathrow' },
  EHAM: { lat: 52.3105, lon: 4.7683, name: 'Amsterdam Schiphol' },
  EDDF: { lat: 50.0379, lon: 8.5622, name: 'Frankfurt Main' },
  LEMD: { lat: 40.4983, lon: -3.5676, name: 'Madrid Barajas' },
  LIRF: { lat: 41.8003, lon: 12.25, name: 'Rome Fiumicino' },
  OMDB: { lat: 25.2532, lon: 55.3657, name: 'Dubai Intl' },
  VHHH: { lat: 22.308, lon: 113.9185, name: 'Hong Kong Intl' },
  RJTT: { lat: 35.5494, lon: 139.7798, name: 'Tokyo Haneda' },
  YSSY: { lat: -33.9399, lon: 151.1753, name: 'Sydney Kingsford Smith' },
  SBGR: { lat: -23.4356, lon: -46.4731, name: 'São Paulo Guarulhos' },
};

/** Popular airports offered as one-tap chips on the ground board. */
export const POPULAR_AIRPORTS = ['KJFK', 'KLAX', 'KATL', 'KORD', 'EGLL', 'OMDB'];

const airportCache = new Map<string, AirportInfo | null>();

export async function fetchAirportInfo(icaoInput: string): Promise<AirportInfo | null> {
  const icao = icaoInput.trim().toUpperCase();
  if (!/^[A-Z0-9]{3,4}$/.test(icao)) return null;
  const cached = airportCache.get(icao);
  if (cached !== undefined) return cached;
  const known = AIRPORT_COORDS[icao];
  if (known) {
    const info = { icao, name: known.name, lat: known.lat, lon: known.lon };
    airportCache.set(icao, info);
    return info;
  }
  let info: AirportInfo | null = null;
  try {
    const res = await fetch(`${WX_BASE}/stationinfo?ids=${encodeURIComponent(icao)}&format=json`, {
      headers: { Accept: 'application/json' },
    });
    if (res.ok) {
      const list = arr(await res.json()).map(dict);
      const st = list.find((s) => (str(s['icaoId']) ?? str(s['id'])) === icao) ?? list[0];
      const lat = st ? num(st['lat']) : undefined;
      const lon = st ? num(st['lon']) : undefined;
      if (st && lat != null && lon != null) {
        info = { icao, name: str(st['site']), lat, lon };
      }
    }
  } catch {
    info = null;
  }
  airportCache.set(icao, info);
  return info;
}

/**
 * Aircraft on the ground at an airport right now: a point query
 * around the field, keeping only ADS-B contacts reporting "ground"
 * within 8 nm of the airport reference point (tight enough that a
 * neighbouring airport's ramps don't leak in — JFK and LaGuardia are
 * ~9 nm apart), with an airline-style callsign and a known type.
 */
export async function fetchGroundFlights(info: AirportInfo): Promise<FinderFlight[]> {
  const data = await fetchJson(
    `${ADSB_BASE}/point/${info.lat}/${info.lon}/25`,
    'The ADS-B service',
  );
  const out = new Map<string, FinderFlight>();
  for (const raw of arr(data['ac'])) {
    const a = dict(raw);
    const callsign = (str(a['flight']) ?? '').toUpperCase();
    const lat = num(a['lat']);
    const lon = num(a['lon']);
    const type = str(a['t']);
    if (!AIRLINE_CS.test(callsign)) continue;
    if (a['alt_baro'] !== 'ground' || lat == null || lon == null || !type) continue;
    if (haversineNm(info.lat, info.lon, lat, lon) > 8) continue;
    const hex = str(a['hex']) ?? callsign;
    if (out.has(hex)) continue;
    out.set(hex, {
      callsign,
      airlineCode: callsign.slice(0, 3),
      registration: str(a['r']),
      aircraftType: type.toUpperCase(),
      latitude: lat,
      longitude: lon,
      altitudeFt: 0,
      groundSpeedKt: num(a['gs']),
    });
  }
  return [...out.values()].sort((x, y) => x.callsign.localeCompare(y.callsign));
}
