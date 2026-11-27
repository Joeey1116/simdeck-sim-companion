import { getJSON, Keys, setJSON } from './storage';
import type { LogEntry, SimSession } from './types';

/**
 * On-device sim flight log + offline session state.
 *
 * The log is deliberately lightweight — a personal record of sim
 * flights (date, route, aircraft, block time, note) with totals. It is
 * NOT the Flight Journal app: no currency tracking, no export.
 * Everything persists in AsyncStorage via the shared storage layer.
 */

export async function loadLogEntries(): Promise<LogEntry[]> {
  const entries = await getJSON<LogEntry[]>(Keys.flightLog, []);
  return [...entries].sort((a, b) => b.createdAt - a.createdAt);
}

export async function addLogEntry(entry: Omit<LogEntry, 'id' | 'createdAt'>): Promise<LogEntry> {
  const entries = await loadLogEntries();
  const full: LogEntry = {
    status: 'completed',
    source: 'manual',
    ...entry,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    createdAt: Date.now(),
  };
  await setJSON(Keys.flightLog, [full, ...entries]);
  return full;
}

export async function deleteLogEntry(id: string): Promise<LogEntry[]> {
  const entries = await loadLogEntries();
  const target = entries.find((e) => e.id === id);
  // Deleting an in-progress auto-log entry tombstones its session id so
  // the tracker does not resurrect it when the flight ends.
  if (target?.sessionId && target.status === 'inprogress') {
    await addTombstone(target.sessionId);
  }
  const next = entries.filter((e) => e.id !== id);
  await setJSON(Keys.flightLog, next);
  return next;
}

/** Totals count COMPLETED entries only — in-progress flights are not
    flights yet. Entries without a status predate auto-log and are
    completed by definition. */
export function totalBlockMinutes(entries: LogEntry[]): number {
  return entries
    .filter((e) => e.status !== 'inprogress')
    .reduce((sum, e) => sum + (e.blockMinutes || 0), 0);
}

export function completedCount(entries: LogEntry[]): number {
  return entries.filter((e) => e.status !== 'inprogress').length;
}

/* ------------------------------------------------------------------ */
/* Auto-log: tracked flights write themselves into the log             */
/* ------------------------------------------------------------------ */

/**
 * Tombstones: session ids whose in-progress entry was deleted (or whose
 * session was discarded) while the flight was still being tracked. The
 * completion path checks this list and stays silent for them.
 */
async function loadTombstones(): Promise<string[]> {
  return getJSON<string[]>(Keys.flightLogTombstones, []);
}

async function addTombstone(sessionId: string): Promise<void> {
  const list = await loadTombstones();
  if (!list.includes(sessionId)) {
    await setJSON(Keys.flightLogTombstones, [...list, sessionId].slice(-100));
  }
}

function todayLocal(): string {
  const d = new Date();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${mm}-${dd}`;
}

export interface TrackedFlightStart {
  sessionId: string;
  source: 'session' | 'simlink' | 'vatsim';
  origin: string;
  destination: string;
  aircraft: string;
  startedAtMs: number;
}

/**
 * Create the in-progress log entry for a tracked flight. Idempotent:
 * an existing entry for the session is returned untouched, and a
 * tombstoned session (user deleted it) creates nothing.
 */
export async function startTrackedEntry(t: TrackedFlightStart): Promise<LogEntry | null> {
  const entries = await loadLogEntries();
  const existing = entries.find((e) => e.sessionId === t.sessionId);
  if (existing) return existing;
  if ((await loadTombstones()).includes(t.sessionId)) return null;
  const entry: LogEntry = {
    id: `${t.startedAtMs}-${Math.random().toString(36).slice(2, 8)}`,
    date: todayLocal(),
    origin: t.origin,
    destination: t.destination,
    aircraft: t.aircraft,
    blockMinutes: 0,
    note:
      t.source === 'session'
        ? 'Auto-logged — Tracker session'
        : t.source === 'simlink'
          ? 'Auto-logged — Sim Link'
          : 'Auto-logged — VATSIM',
    createdAt: t.startedAtMs,
    status: 'inprogress',
    source: t.source,
    sessionId: t.sessionId,
    startedAtMs: t.startedAtMs,
  };
  await setJSON(Keys.flightLog, [entry, ...entries]);
  return entry;
}

/**
 * Complete the in-progress entry for a tracked flight, in place.
 * Silent no-op when the entry is gone (deleted → tombstoned, or never
 * created), so a flight end can never resurrect or duplicate an entry.
 */
export async function completeTrackedEntry(
  sessionId: string,
  blockMinutes: number,
  airMinutes?: number,
): Promise<void> {
  const entries = await loadLogEntries();
  const idx = entries.findIndex((e) => e.sessionId === sessionId);
  if (idx < 0) return;
  const e = entries[idx];
  if (e.status !== 'inprogress') return;
  const next = [...entries];
  next[idx] = {
    ...e,
    status: 'completed',
    blockMinutes: Math.max(1, Math.round(blockMinutes)),
    airMinutes: airMinutes != null ? Math.max(0, Math.round(airMinutes)) : e.airMinutes,
  };
  await setJSON(Keys.flightLog, next);
}

/** Fill in route/aircraft on an in-progress entry once known (VATSIM
    flight plans and Sim Link telemetry arrive after tracking starts). */
export async function updateTrackedEntry(
  sessionId: string,
  patch: Partial<Pick<LogEntry, 'origin' | 'destination' | 'aircraft'>>,
): Promise<void> {
  const entries = await loadLogEntries();
  const idx = entries.findIndex((e) => e.sessionId === sessionId);
  if (idx < 0 || entries[idx].status !== 'inprogress') return;
  const next = [...entries];
  next[idx] = { ...entries[idx], ...patch };
  await setJSON(Keys.flightLog, next);
}

/** Drop a tracked flight's entry entirely (session discarded before
    completion) and tombstone the session so nothing resurrects it. */
export async function discardTrackedEntry(sessionId: string): Promise<void> {
  await addTombstone(sessionId);
  const entries = await loadLogEntries();
  await setJSON(
    Keys.flightLog,
    entries.filter((e) => e.sessionId !== sessionId),
  );
}

/* ------------------------------------------------------------------ */
/* Offline session                                                     */
/* ------------------------------------------------------------------ */

export async function loadSession(): Promise<SimSession | null> {
  return getJSON<SimSession | null>(Keys.simSession, null);
}

export async function saveSession(s: SimSession | null): Promise<void> {
  await setJSON(Keys.simSession, s);
}

/* ------------------------------------------------------------------ */
/* Airport coordinates + great-circle math (for session estimates)     */
/* ------------------------------------------------------------------ */

/**
 * Coordinates for common US sim airports, used only to draw the
 * ESTIMATED position of an offline session (manual entries). Sessions
 * started from a SimBrief briefing use the briefing's own coordinates.
 */
export const AIRPORT_COORDS: Record<string, { lat: number; lon: number }> = {
  KJFK: { lat: 40.6398, lon: -73.7789 },
  KLGA: { lat: 40.7769, lon: -73.874 },
  KEWR: { lat: 40.6895, lon: -74.1745 },
  KBOS: { lat: 42.3656, lon: -71.0096 },
  KORD: { lat: 41.9742, lon: -87.9073 },
  KATL: { lat: 33.6407, lon: -84.4277 },
  KDFW: { lat: 32.8998, lon: -97.0403 },
  KDEN: { lat: 39.8561, lon: -104.6737 },
  KLAX: { lat: 33.9416, lon: -118.4085 },
  KSFO: { lat: 37.6213, lon: -122.379 },
  KSEA: { lat: 47.4499, lon: -122.3118 },
  KPDX: { lat: 45.5898, lon: -122.5951 },
  KLAS: { lat: 36.084, lon: -115.1537 },
  KPHX: { lat: 33.4373, lon: -112.0078 },
  KIAH: { lat: 29.9902, lon: -95.3368 },
  KMIA: { lat: 25.7959, lon: -80.287 },
  KFLL: { lat: 26.0726, lon: -80.1527 },
  KPBI: { lat: 26.6832, lon: -80.0956 },
  KMCO: { lat: 28.5455, lon: -81.3081 },
  KTPA: { lat: 27.9755, lon: -82.5332 },
  KDTW: { lat: 42.2162, lon: -83.3554 },
  KMSP: { lat: 44.8848, lon: -93.2223 },
  KSLC: { lat: 40.7899, lon: -111.9791 },
  KSAN: { lat: 32.7338, lon: -117.1933 },
  KAUS: { lat: 30.1975, lon: -97.6664 },
  KDAL: { lat: 32.8471, lon: -96.8518 },
  KHOU: { lat: 29.6454, lon: -95.2789 },
  KBNA: { lat: 36.1263, lon: -86.6774 },
  KCLT: { lat: 35.2144, lon: -80.9473 },
  KRDU: { lat: 35.88, lon: -78.788 },
  KDCA: { lat: 38.8512, lon: -77.0402 },
  KIAD: { lat: 38.9531, lon: -77.4565 },
  KBWI: { lat: 39.1754, lon: -76.6684 },
  KPHL: { lat: 39.8744, lon: -75.2424 },
  KPIT: { lat: 40.4915, lon: -80.2329 },
  KSTL: { lat: 38.7487, lon: -90.37 },
  KMCI: { lat: 39.2976, lon: -94.7139 },
  KMDW: { lat: 41.7868, lon: -87.7522 },
  KHPN: { lat: 41.067, lon: -73.7076 },
  KTEB: { lat: 40.8501, lon: -74.0608 },
  KFRG: { lat: 40.7288, lon: -73.4134 },
  KISP: { lat: 40.7952, lon: -73.1002 },
};

export function coordsFor(icao: string): { lat: number; lon: number } | undefined {
  return AIRPORT_COORDS[icao.trim().toUpperCase()];
}

const toRad = (d: number) => (d * Math.PI) / 180;
const toDeg = (r: number) => (r * 180) / Math.PI;

/** Great-circle distance in nautical miles. */
export function distanceNm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 3440.065 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

/**
 * Point at fraction t (0..1) along the great circle from A to B
 * (spherical linear interpolation), plus the initial bearing.
 */
export function interpolate(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
  t: number,
): { lat: number; lon: number; bearingDeg: number } {
  const p1 = toRad(lat1);
  const l1 = toRad(lon1);
  const p2 = toRad(lat2);
  const l2 = toRad(lon2);
  const d =
    Math.sin(p1) * Math.sin(p2) + Math.cos(p1) * Math.cos(p2) * Math.cos(l2 - l1);
  const delta = Math.acos(Math.min(1, Math.max(-1, d)));
  let lat = lat1;
  let lon = lon1;
  if (delta > 1e-6) {
    const a = Math.sin((1 - t) * delta) / Math.sin(delta);
    const b = Math.sin(t * delta) / Math.sin(delta);
    const x = a * Math.cos(p1) * Math.cos(l1) + b * Math.cos(p2) * Math.cos(l2);
    const y = a * Math.cos(p1) * Math.sin(l1) + b * Math.cos(p2) * Math.sin(l2);
    const z = a * Math.sin(p1) + b * Math.sin(p2);
    lat = toDeg(Math.atan2(z, Math.sqrt(x * x + y * y)));
    lon = toDeg(Math.atan2(y, x));
  }
  const y = Math.sin(l2 - l1) * Math.cos(p2);
  const x = Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(l2 - l1);
  const bearingDeg = (toDeg(Math.atan2(y, x)) + 360) % 360;
  return { lat, lon, bearingDeg };
}
