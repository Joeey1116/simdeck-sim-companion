import type { Briefing } from './types';

/**
 * SimBrief "latest OFP" fetcher.
 *
 * Verified against the Navigraph developer documentation
 * (developers.navigraph.com/docs/simbrief/fetching-ofp-data):
 *
 *   GET https://www.simbrief.com/api/xml.fetcher.php?userid={pilotId}&client={app}&json=v2
 *
 * - `userid` is the numeric SimBrief Pilot ID (1–7 digits, found on the
 *   SimBrief Account Settings page).
 * - `&json=v2` returns the OFP as a JSON object (the recommended format;
 *   the older `&json=1` is still supported but less stable). Without it the
 *   endpoint returns XML.
 * - `&client=` identifies the calling app, as the docs request.
 * - Success: HTTP 200 with the OFP. Failure (bad user, no plan): HTTP 400
 *   with a small error payload. All numeric values arrive as strings.
 */

const FETCHER = 'https://www.simbrief.com/api/xml.fetcher.php';
const CLIENT = 'SimDeck-1.0.0';

type Dict = Record<string, unknown>;

function dict(v: unknown): Dict {
  return typeof v === 'object' && v !== null ? (v as Dict) : {};
}

function str(v: unknown): string | undefined {
  if (typeof v === 'string') return v.trim() === '' ? undefined : v.trim();
  if (typeof v === 'number') return String(v);
  return undefined;
}

function num(v: unknown): number | undefined {
  if (typeof v === 'number') return Number.isFinite(v) ? v : undefined;
  if (typeof v === 'string') {
    const n = Number(v.replace(/,/g, ''));
    return Number.isFinite(n) && v.trim() !== '' ? n : undefined;
  }
  return undefined;
}

/** Extract an error message from either a JSON or XML error payload. */
function extractError(body: string): string | undefined {
  try {
    const j = JSON.parse(body) as Dict;
    const fetchNode = dict(j['fetch']);
    const msg =
      str(j['error']) ??
      str(fetchNode['message']) ??
      str(dict(j['params'])['message']);
    if (msg) return msg;
    const status = str(fetchNode['status']);
    if (status && status.toLowerCase() !== 'success') return `SimBrief: ${status}`;
  } catch {
    // Not JSON — try the XML error shape.
    const m = body.match(/<fetch>[\s\S]*?<status>([^<]+)<\/status>/i);
    if (m) return `SimBrief: ${m[1].trim()}`;
    const m2 = body.match(/<error>([^<]+)<\/error>/i);
    if (m2) return m2[1].trim();
  }
  return undefined;
}

/**
 * SimBrief JSON v2 time fields are ISO-8601 strings
 * ("2026-11-27T18:25:00Z"), NOT unix timestamps — reading them with the
 * numeric parser yields NaN, which is exactly why ETD/ETA used to show
 * as dashes. Parse to unix seconds.
 */
function isoSec(v: unknown): number | undefined {
  const s = str(v);
  if (s) {
    const ms = Date.parse(s);
    if (Number.isFinite(ms)) return Math.floor(ms / 1000);
  }
  return num(v);
}

/** SimBrief durations are "HH:MM:SS" strings ("03:23:39") → seconds. */
function durSec(v: unknown): number | undefined {
  const s = str(v);
  if (s) {
    const m = s.match(/^(\d+):([0-5]\d):([0-5]\d)$/);
    if (m) return Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]);
  }
  return num(v);
}

function normalizeOfp(root: Dict): Briefing {
  const general = dict(root['general']);
  const origin = dict(root['origin']);
  const destination = dict(root['destination']);
  // `alternate` arrives as a LIST of alternates in JSON v2 (older plans
  // may carry a single object) — accept both, take the first.
  const altRaw = root['alternate'];
  const alternate = Array.isArray(altRaw) ? dict(altRaw[0]) : dict(altRaw);
  const aircraft = dict(root['aircraft']);
  const times = dict(root['times']);
  const fuel = dict(root['fuel']);
  const weights = dict(root['weights']);
  const params = dict(root['params']);
  const files = dict(root['files']);

  const unitsRaw = (str(params['units']) ?? 'kgs').toLowerCase();
  const units: 'kgs' | 'lbs' = unitsRaw.startsWith('lb') ? 'lbs' : 'kgs';

  const schedOut = isoSec(times['sched_out']);
  const schedIn = isoSec(times['sched_in']);
  const estOut = isoSec(times['est_out']);
  const estIn = isoSec(times['est_in']);
  const blockSec =
    durSec(times['est_block']) ??
    (estOut && estIn ? estIn - estOut : undefined) ??
    (schedOut && schedIn ? schedIn - schedOut : undefined);

  // OFP PDF: files.directory + files.pdf.link (verified live).
  const pdfNode = dict(files['pdf']);
  const pdfLink = str(pdfNode['link']);
  const pdfDir = str(files['directory']);
  const ofpPdfUrl = pdfLink ? (pdfDir ? `${pdfDir}${pdfLink}` : pdfLink) : undefined;

  return {
    source: 'simbrief',
    fetchedAt: Date.now(),
    airline: str(general['icao_airline']),
    flightNumber: str(general['flight_number']),
    aircraftType: str(aircraft['icaocode']) ?? str(general['aircraft_icao']) ?? '—',
    aircraftName: str(aircraft['name']),
    registration: str(aircraft['reg']),
    origin: str(origin['icao_code']) ?? '????',
    originName: str(origin['name']),
    originLat: num(origin['pos_lat']),
    originLon: num(origin['pos_long']),
    destination: str(destination['icao_code']) ?? '????',
    destinationName: str(destination['name']),
    destinationLat: num(destination['pos_lat']),
    destinationLon: num(destination['pos_long']),
    alternate: str(alternate['icao_code']),
    alternateName: str(alternate['name']),
    route: str(general['route']) ?? 'Route not provided',
    cruiseAltitudeFt: num(general['initial_altitude']),
    cruiseMach: str(general['cruise_mach']) ?? str(general['initial_mach']),
    costIndex: str(general['costindex']),
    stepClimbs: str(general['stepclimb_string']),
    schedOut,
    estOut,
    schedIn,
    estIn,
    schedOff: isoSec(times['sched_off']),
    estOff: isoSec(times['est_off']),
    schedOn: isoSec(times['sched_on']),
    estOn: isoSec(times['est_on']),
    enrouteSec: durSec(times['est_time_enroute']) ?? durSec(times['sched_time_enroute']),
    blockSec,
    schedBlockSec: durSec(times['sched_block']),
    taxiOutSec: durSec(times['taxi_out']),
    taxiInSec: durSec(times['taxi_in']),
    tripFuel: num(fuel['enroute_burn']) ?? num(fuel['trip']),
    blockFuel: num(fuel['plan_ramp']) ?? num(fuel['plan_takeoff']),
    fuelTaxi: num(fuel['taxi']),
    fuelContingency: num(fuel['contingency']),
    fuelAlternate: num(fuel['alternate_burn']),
    fuelReserve: num(fuel['reserve']),
    fuelEtops: num(fuel['etops']),
    fuelExtra: num(fuel['extra']),
    fuelMinTakeoff: num(fuel['min_takeoff']),
    fuelTakeoff: num(fuel['plan_takeoff']),
    fuelLanding: num(fuel['plan_landing']),
    units,
    zfw: num(weights['est_zfw']),
    tow: num(weights['est_tow']),
    lw: num(weights['est_ldw']),
    maxZfw: num(weights['max_zfw']),
    maxTow: num(weights['max_tow']),
    maxLw: num(weights['max_ldw']),
    oew: num(weights['oew']),
    cargo: num(weights['cargo']),
    payload: num(weights['payload']),
    paxCount: num(weights['pax_count_actual']) ?? num(weights['pax_count']),
    ofpPdfUrl,
  };
}

export async function fetchLatestBriefing(pilotId: string): Promise<Briefing> {
  const id = pilotId.trim();
  if (!/^\d{1,7}$/.test(id)) {
    throw new Error(
      'Enter your numeric SimBrief Pilot ID (1–7 digits). You can find it on the SimBrief Account Settings page.',
    );
  }
  const url = `${FETCHER}?userid=${encodeURIComponent(id)}&client=${encodeURIComponent(CLIENT)}&json=v2`;

  let res: Response;
  try {
    res = await fetch(url, { headers: { Accept: 'application/json' } });
  } catch {
    throw new Error('Network error — could not reach SimBrief. Check your connection and try again.');
  }

  const body = await res.text();
  if (!res.ok) {
    throw new Error(
      extractError(body) ??
        `SimBrief returned HTTP ${res.status}. The Pilot ID may be wrong, or no flight plan has been generated yet.`,
    );
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(body);
  } catch {
    throw new Error('SimBrief returned an unreadable response. Please try again.');
  }
  const root = dict(parsed);
  const status = str(dict(root['fetch'])['status']);
  if (status && status.toLowerCase() !== 'success') {
    throw new Error(extractError(body) ?? `SimBrief reported: ${status}`);
  }
  if (!str(dict(root['origin'])['icao_code'])) {
    throw new Error('That SimBrief account has no flight plan yet. Generate one on simbrief.com first.');
  }
  return normalizeOfp(root);
}

/**
 * "Send to SimBrief" — documented Dispatch Redirect (Navigraph forum
 * guide): https://dispatch.simbrief.com/options/custom?orig=&dest=&type=
 * Opens SimBrief in the browser with options pre-filled; user logs in
 * there and generates. Verified params: orig, dest, type, airline, fltnum.
 */
export function simbriefDispatchUrl(opts: {
  orig?: string;
  dest?: string;
  type?: string;
  airline?: string;
  fltnum?: string;
}): string {
  const p = new URLSearchParams();
  if (opts.orig) p.set('orig', opts.orig.toUpperCase());
  if (opts.dest) p.set('dest', opts.dest.toUpperCase());
  if (opts.type) p.set('type', opts.type.toUpperCase());
  if (opts.airline) p.set('airline', opts.airline.toUpperCase());
  if (opts.fltnum) p.set('fltnum', opts.fltnum);
  return `https://dispatch.simbrief.com/options/custom?${p.toString()}`;
}
