import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Thin JSON persistence layer over AsyncStorage.
 * On web, AsyncStorage is backed by localStorage — same API, no changes needed.
 * Every read is defensive: corrupt or missing data resolves to the fallback.
 */
export async function getJSON<T>(key: string, fallback: T): Promise<T> {
  try {
    const raw = await AsyncStorage.getItem(key);
    if (raw == null) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export async function setJSON(key: string, value: unknown): Promise<void> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage full / unavailable: the app keeps working in-memory.
  }
}

export const Keys = {
  settings: 'cc.settings.v1',
  briefing: 'cc.briefing.v1',
  weatherCache: 'cc.weather.v1',
  checklists: 'cc.checklists.v1',
  scratchNotes: 'cc.scratch.notes.v1',
  scratchClearance: 'cc.scratch.clearance.v1',
  scratchDrawing: 'cc.scratch.drawing.v1',
  perfPrefs: 'cc.perf.v1',
  chartsCache: 'cc.charts.v1',
  flightLog: 'cc.flightlog.v1',
  flightLogTombstones: 'cc.flightlog.tombstones.v1',
  simSession: 'cc.simsession.v1',
  plannerPlans: 'cc.planner.plans.v1',
  favoriteAirports: 'cc.favorites.airports.v1',
} as const;
