import { Platform } from 'react-native';
import type { CloudLayer, Metar, StationWeather, Taf, TafGroup } from './types';

/**
 * Aviation weather from the NOAA Aviation Weather Center — free, no key.
 *
 * Verified against the AWC Data API docs (aviationweather.gov/data/api):
 *   GET https://aviationweather.gov/api/data/metar?ids=KJFK&format=json
 *   GET https://aviationweather.gov/api/data/taf?ids=KJFK&format=json
 * `ids` accepts a comma-separated list of ICAO station IDs. The JSON METAR
 * includes decoded fields (temp, dewp, wdir, wspd, visib, altim in hPa,
 * clouds[{cover, base}], fltCat) plus the raw report in `rawOb`. The JSON
 * TAF carries `rawTAF` and decoded forecast groups in `fcsts[]`.
 */

/**
 * API base. NOAA's AWC sends no CORS headers, so browsers cannot call it
 * directly — on web we go through the same-origin `/api/wx` proxy served
 * by the cockpit-companion Cloudflare Worker (which forwards to
 * aviationweather.gov/api/data and adds Access-Control-Allow-Origin).
 * Native fetches the AWC API directly; it is unaffected by CORS.
 */
const BASE =
  Platform.OS === 'web' ? '/api/wx' : 'https://aviationweather.gov/api/data';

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

function parseClouds(v: unknown): CloudLayer[] {
  return arr(v).map((c) => {
    const d = dict(c);
    return { cover: str(d['cover']) ?? '', base: num(d['base']) };
  });
}

function parseMetar(d: Dict): Metar {
  return {
    icaoId: str(d['icaoId']) ?? '????',
    name: str(d['name']),
    rawOb: str(d['rawOb']) ?? '',
    fltCat: str(d['fltCat']),
    temp: num(d['temp']),
    dewp: num(d['dewp']),
    wdir: typeof d['wdir'] === 'string' ? d['wdir'] : num(d['wdir']),
    wspd: num(d['wspd']),
    wgst: num(d['wgst']),
    visib: typeof d['visib'] === 'string' ? d['visib'] : num(d['visib']),
    altimHpa: num(d['altim']),
    clouds: parseClouds(d['clouds']),
    vertVis: num(d['vertVis']),
    wxString: str(d['wxString']),
    obsTime: num(d['obsTime']),
  };
}

function parseTafGroup(d: Dict): TafGroup {
  return {
    timeFrom: num(d['timeFrom']) ?? 0,
    timeTo: num(d['timeTo']) ?? 0,
    change: str(d['fcstChange']),
    prob: num(d['probability']),
    wdir: typeof d['wdir'] === 'string' ? d['wdir'] : num(d['wdir']),
    wspd: num(d['wspd']),
    wgst: num(d['wgst']),
    visib: typeof d['visib'] === 'string' ? d['visib'] : num(d['visib']),
    clouds: parseClouds(d['clouds']),
    vertVis: num(d['vertVis']),
    wxString: str(d['wxString']),
  };
}

function parseTaf(d: Dict): Taf {
  return {
    icaoId: str(d['icaoId']) ?? '????',
    name: str(d['name']),
    rawTAF: str(d['rawTAF']) ?? '',
    issueTime: str(d['issueTime']),
    validFrom: num(d['validTimeFrom']),
    validTo: num(d['validTimeTo']),
    groups: arr(d['fcsts']).map((g) => parseTafGroup(dict(g))),
  };
}

async function fetchJson(path: string): Promise<unknown> {
  const res = await fetch(`${BASE}${path}`, { headers: { Accept: 'application/json' } });
  if (res.status === 204) return [];
  if (!res.ok) throw new Error(`Weather service returned HTTP ${res.status}`);
  return res.json();
}

export function normalizeIds(input: string): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const part of input.split(/[\s,]+/)) {
    const id = part.trim().toUpperCase();
    if (id && !seen.has(id)) {
      seen.add(id);
      out.push(id);
    }
  }
  return out.slice(0, 8);
}

export async function fetchWeather(ids: string[]): Promise<StationWeather[]> {
  if (ids.length === 0) return [];
  const q = encodeURIComponent(ids.join(','));
  let metars: unknown;
  let tafs: unknown;
  try {
    [metars, tafs] = await Promise.all([
      fetchJson(`/metar?ids=${q}&format=json`),
      fetchJson(`/taf?ids=${q}&format=json`),
    ]);
  } catch (e) {
    throw new Error(
      e instanceof Error && e.message.startsWith('Weather service')
        ? e.message
        : 'Network error — could not reach the weather service. Check your connection and try again.',
    );
  }
  const metarById = new Map<string, Metar>();
  for (const m of arr(metars)) {
    const parsed = parseMetar(dict(m));
    metarById.set(parsed.icaoId.toUpperCase(), parsed);
  }
  const tafById = new Map<string, Taf>();
  for (const t of arr(tafs)) {
    const parsed = parseTaf(dict(t));
    tafById.set(parsed.icaoId.toUpperCase(), parsed);
  }
  return ids.map((id) => {
    const metar = metarById.get(id);
    const taf = tafById.get(id);
    if (!metar && !taf) {
      return { icaoId: id, error: 'No reports found. Check the ICAO code (e.g. KJFK, EGLL).' };
    }
    return { icaoId: id, metar, taf };
  });
}

/* ------------------------------------------------------------------ */
/* Plain-English decoding                                              */
/* ------------------------------------------------------------------ */

const COVER_WORDS: Record<string, string> = {
  CLR: 'clear',
  SKC: 'clear',
  CAVOK: 'clear, good visibility',
  FEW: 'few clouds',
  SCT: 'scattered clouds',
  BKN: 'broken clouds (ceiling)',
  OVC: 'overcast (ceiling)',
  OVX: 'sky obscured',
  NSC: 'no significant clouds',
  NCD: 'no clouds detected',
};

const WX_WORDS: Record<string, string> = {
  RA: 'rain',
  SN: 'snow',
  DZ: 'drizzle',
  BR: 'mist',
  FG: 'fog',
  HZ: 'haze',
  TS: 'thunderstorm',
  SH: 'showers',
  GR: 'hail',
  GS: 'small hail',
  PL: 'ice pellets',
  IC: 'ice crystals',
  FU: 'smoke',
  DU: 'dust',
  SA: 'sand',
  PY: 'spray',
  SQ: 'squalls',
  FC: 'funnel cloud',
  UP: 'unknown precipitation',
};

export function decodeWx(wx?: string): string | undefined {
  if (!wx) return undefined;
  const parts: string[] = [];
  for (const token of wx.split(/\s+/)) {
    let t = token;
    let prefix = '';
    if (t.startsWith('+')) {
      prefix = 'heavy ';
      t = t.slice(1);
    } else if (t.startsWith('-')) {
      prefix = 'light ';
      t = t.slice(1);
    }
    if (t.startsWith('VC')) {
      prefix = `nearby ${prefix}`;
      t = t.slice(2);
    }
    // Split concatenated codes like "TSRA" or "SHSN" greedily.
    const words: string[] = [];
    let rest = t;
    while (rest.length >= 2) {
      const code = rest.slice(0, 2);
      if (WX_WORDS[code]) {
        words.push(WX_WORDS[code]);
        rest = rest.slice(2);
      } else {
        break;
      }
    }
    if (words.length > 0 && rest.length === 0) {
      parts.push(prefix + words.join(' with '));
    } else {
      parts.push(token);
    }
  }
  return parts.join(', ');
}

export function windText(
  wdir?: number | string,
  wspd?: number,
  wgst?: number,
): string {
  if (wspd == null) return 'Wind not reported';
  if (wspd === 0) return 'Calm';
  const dir =
    typeof wdir === 'string'
      ? 'variable'
      : wdir != null
        ? `${String(Math.round(wdir)).padStart(3, '0')}°`
        : '—';
  const gust = wgst ? `, gusting ${wgst} kt` : '';
  return `${dir} at ${wspd} kt${gust}`;
}

export function visText(visib?: string | number): string {
  if (visib == null) return 'Visibility not reported';
  return `${visib} SM`;
}

/** Lowest ceiling in feet, from BKN/OVC layers or vertical visibility. */
export function ceilingOf(clouds: CloudLayer[], vertVis?: number): number | undefined {
  if (vertVis != null) return vertVis;
  let lowest: number | undefined;
  for (const c of clouds) {
    if ((c.cover === 'BKN' || c.cover === 'OVC' || c.cover === 'OVX') && c.base != null) {
      if (lowest == null || c.base < lowest) lowest = c.base;
    }
  }
  return lowest;
}

export function cloudsText(clouds: CloudLayer[], vertVis?: number): string {
  if (vertVis != null) return `Vertical visibility ${vertVis.toLocaleString()} ft (sky obscured)`;
  if (clouds.length === 0) return 'No cloud layers reported';
  return clouds
    .map((c) => {
      const word = COVER_WORDS[c.cover] ?? c.cover;
      return c.base != null ? `${word} at ${c.base.toLocaleString()} ft` : word;
    })
    .join('; ');
}

export function altimeterText(altimHpa?: number): string {
  if (altimHpa == null) return 'Altimeter not reported';
  const inHg = (altimHpa * 0.02953).toFixed(2);
  return `${inHg} inHg (${Math.round(altimHpa)} hPa)`;
}

export function metarSummaryLines(m: Metar): string[] {
  const lines: string[] = [];
  lines.push(`Wind: ${windText(m.wdir, m.wspd, m.wgst)}`);
  lines.push(`Visibility: ${visText(m.visib)}`);
  const wx = decodeWx(m.wxString);
  if (wx) lines.push(`Weather: ${wx}`);
  const ceil = ceilingOf(m.clouds, m.vertVis);
  lines.push(
    ceil != null
      ? `Ceiling: ${ceil.toLocaleString()} ft — ${cloudsText(m.clouds, m.vertVis)}`
      : `Clouds: ${cloudsText(m.clouds, m.vertVis)} (no ceiling)`,
  );
  if (m.temp != null && m.dewp != null) {
    lines.push(`Temperature ${m.temp}°C · dew point ${m.dewp}°C`);
  }
  lines.push(`Altimeter: ${altimeterText(m.altimHpa)}`);
  return lines;
}

export function tafGroupSummary(g: TafGroup): string {
  const bits: string[] = [];
  bits.push(windText(g.wdir, g.wspd, g.wgst));
  bits.push(`vis ${visText(g.visib)}`);
  const wx = decodeWx(g.wxString);
  if (wx) bits.push(wx);
  const ceil = ceilingOf(g.clouds, g.vertVis);
  bits.push(ceil != null ? `ceiling ${ceil.toLocaleString()} ft` : cloudsText(g.clouds, g.vertVis));
  return bits.join(' · ');
}
