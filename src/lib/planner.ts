import { CATEGORY_PERF, type AircraftType } from '../data/aircraft';
import type { Airport } from '../data/airports';
import { haversineNm } from './routefinder';

/**
 * Standalone flight planner (ported from the FamCharts v1 web platform,
 * Dec 18 2026 — Joey: build what SimDeck doesn't have into SimDeck).
 * SimBrief remains the full briefing path; this is the quick
 * distance / time / fuel planner with saved plans and favorites.
 */

export interface AircraftProfile {
  id: string;
  label: string;
  cruiseKt: number;
  fuelKgPerHour: number;
}

export const AIRCRAFT_PROFILES: AircraftProfile[] = [
  { id: 'a320', label: 'A320 family', cruiseKt: 450, fuelKgPerHour: 2600 },
  { id: 'b737', label: '737 family', cruiseKt: 450, fuelKgPerHour: 2700 },
  { id: 'b777', label: '777 / A350', cruiseKt: 490, fuelKgPerHour: 6800 },
  { id: 'b747', label: '747 / A380', cruiseKt: 495, fuelKgPerHour: 10500 },
  { id: 'ejet', label: 'E-Jet / CRJ', cruiseKt: 430, fuelKgPerHour: 1600 },
  { id: 'ga', label: 'GA piston (C172)', cruiseKt: 115, fuelKgPerHour: 28 },
];

export interface PlanResult {
  distanceNm: number;
  blockMinutes: number;
  fuelKg: number;
}

export function planFlight(from: Airport, to: Airport, profile: AircraftProfile): PlanResult {
  const distanceNm = haversineNm(from.lat, from.lon, to.lat, to.lon);
  // Cruise + 30 min taxi/climb/descent allowance, matching Route Finder.
  const blockMinutes = Math.round((distanceNm / profile.cruiseKt) * 60 + 30);
  // Trip fuel + 45 min reserve, rounded to nearest 10 kg.
  const fuelKg = Math.round(((blockMinutes / 60 + 0.75) * profile.fuelKgPerHour) / 10) * 10;
  return { distanceNm, blockMinutes, fuelKg };
}

export interface SavedPlan {
  id: string;
  from: string;
  to: string;
  aircraftId: string;
  distanceNm: number;
  blockMinutes: number;
  fuelKg: number;
  savedAt: number;
}

export function planText(from: Airport, to: Airport, profile: AircraftProfile, r: PlanResult): string {
  const h = Math.floor(r.blockMinutes / 60);
  const m = r.blockMinutes % 60;
  return [
    `Flight plan — ${from.icao} (${from.iata}) ${from.city} → ${to.icao} (${to.iata}) ${to.city}`,
    `Aircraft: ${profile.label}`,
    `Distance: ${Math.round(r.distanceNm)} nm`,
    `Est. block time: ${h}h ${String(m).padStart(2, '0')}m`,
    `Est. fuel (incl. 45 min reserve): ${r.fuelKg.toLocaleString()} kg`,
    'Planned with SimDeck — estimates only, check your SimBrief OFP.',
  ].join('\n');
}

export function profileForAircraft(a: AircraftType): AircraftProfile {
  const known = AIRCRAFT_PROFILES.find((p) => p.label.startsWith(a.code));
  if (known) return known;
  const perf = CATEGORY_PERF[a.category];
  return { id: a.code, label: `${a.code} ${a.name}`, cruiseKt: perf.cruiseKt, fuelKgPerHour: perf.fuelKgPerHour };
}
