import type { SimLinkState } from './types';

/**
 * Sim Link — live telemetry from the SimDeck PC bridge.
 *
 * The bridge (see bridge/ in the project repo) runs on the sim PC,
 * reads Microsoft Flight Simulator (2020 or 2024) over SimConnect and
 * serves one JSON document:
 *
 *   GET http://<bridge-address>/state
 *   {
 *     "connected": bool,          // bridge <-> sim link is up
 *     "aircraft": string,         // sim aircraft title
 *     "latitude": number, "longitude": number,
 *     "altitude_ft": number, "ground_speed_kt": number,
 *     "heading_deg": number, "vertical_speed_fpm": number,
 *     "on_ground": bool,
 *     "sim_time_utc": string      // optional
 *   }
 *
 * The protocol is sim-agnostic: any adapter that serves this JSON
 * (an X-Plane adapter is planned) works with the app unchanged.
 */

type Dict = Record<string, unknown>;

function dict(v: unknown): Dict {
  return typeof v === 'object' && v !== null ? (v as Dict) : {};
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

/** "192.168.1.50:8950" (also tolerates a pasted http:// prefix). */
export function normalizeBridgeAddress(input: string): string | null {
  const a = input
    .trim()
    .replace(/^https?:\/\//i, '')
    .replace(/\/+$/, '');
  if (!/^[A-Za-z0-9.-]+:\d{2,5}$/.test(a)) return null;
  return a;
}

export async function fetchSimLinkState(
  address: string,
  timeoutMs = 1800,
): Promise<SimLinkState> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(`http://${address}/state`, {
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`Bridge returned HTTP ${res.status}`);
    const d = dict(await res.json());
    return {
      connected: d['connected'] === true,
      aircraft: str(d['aircraft']),
      latitude: num(d['latitude']),
      longitude: num(d['longitude']),
      altitudeFt: num(d['altitude_ft']),
      groundSpeedKt: num(d['ground_speed_kt']),
      headingDeg: num(d['heading_deg']),
      verticalSpeedFpm: num(d['vertical_speed_fpm']),
      onGround: typeof d['on_ground'] === 'boolean' ? (d['on_ground'] as boolean) : undefined,
      simTimeUtc: str(d['sim_time_utc']),
    };
  } finally {
    clearTimeout(timer);
  }
}
