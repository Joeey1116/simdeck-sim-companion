import type { Briefing } from './types';

/**
 * Bundled SAMPLE briefing so the app is fully demonstrable before a
 * SimBrief Pilot ID is entered. Modeled on a typical SimBrief LIDO OFP
 * for a short Pacific Northwest hop: KSEA → KPDX in a Boeing 737-800.
 * Clearly labeled as sample data everywhere it is shown.
 */
export const SAMPLE_BRIEFING: Briefing = {
  source: 'sample',
  fetchedAt: Date.now(),
  airline: 'ASA',
  flightNumber: '1247',
  aircraftType: 'B738',
  aircraftName: 'Boeing 737-800',
  registration: 'N563AS',
  origin: 'KSEA',
  originName: 'Seattle-Tacoma Intl',
  originLat: 47.4499,
  originLon: -122.3118,
  destination: 'KPDX',
  destinationName: 'Portland Intl',
  destinationLat: 45.5898,
  destinationLon: -122.5951,
  alternate: 'KOLM',
  alternateName: 'Olympia Rgnl',
  route: 'SUMMA2 SUMMA J5 HIO HELNS5',
  cruiseAltitudeFt: 23000,
  cruiseMach: '0.76',
  // Fixed, plausible UTC times for the sample (17:05Z out, 18:02Z in).
  schedOut: 1764359100,
  estOut: 1764359100,
  schedIn: 1764362520,
  estIn: 1764362520,
  enrouteSec: 2460,
  blockSec: 3420,
  tripFuel: 1480,
  blockFuel: 2380,
  units: 'kgs',
  zfw: 58520,
  tow: 62340,
  lw: 60860,
  payload: 13980,
  paxCount: 142,
};
