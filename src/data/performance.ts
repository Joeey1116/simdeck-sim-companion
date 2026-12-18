/**
 * Takeoff / landing reference speeds for flight simulation.
 *
 * Values are typical published sim-reference figures, cross-checked from
 * widely used community references (PMDG / Laminar-style 737-800 speed
 * guidelines and FMC-typical ranges, A320neo FCOM-typical VLS/V-speed
 * tables, and the Cessna 172S POH). They are smooth, plausible reference
 * numbers for sim use — NOT certified performance data.
 *
 * Takeoff tables are per flap setting; landing tables give VREF per flap.
 * Speeds between table rows are linearly interpolated.
 */

export interface SpeedRow {
  weight: number;
  v1: number | null; // null where not applicable (single-engine piston)
  vr: number;
  v2: number | null;
}

export interface VrefRow {
  weight: number;
  vref: number;
}

export interface FlapOption {
  key: string;
  label: string;
}

export interface AircraftPerf {
  id: string;
  name: string;
  shortName: string;
  weightUnit: 'kg' | 'lb';
  minWeight: number;
  maxWeight: number; // MTOW
  maxLandingWeight: number;
  takeoffFlaps: FlapOption[];
  landingFlaps: FlapOption[];
  takeoff: Record<string, SpeedRow[]>;
  landing: Record<string, VrefRow[]>;
  /** Extra reference lines shown under the results (e.g. Vx / Vy). */
  extras?: (weight: number) => { label: string; value: string }[];
}

function interp<T extends { weight: number }>(rows: T[], weight: number): [T, T, number] {
  if (weight <= rows[0].weight) return [rows[0], rows[0], 0];
  const last = rows[rows.length - 1];
  if (weight >= last.weight) return [last, last, 0];
  for (let i = 0; i < rows.length - 1; i++) {
    const a = rows[i];
    const b = rows[i + 1];
    if (weight >= a.weight && weight <= b.weight) {
      return [a, b, (weight - a.weight) / (b.weight - a.weight)];
    }
  }
  return [last, last, 0];
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export interface TakeoffSpeeds {
  v1: number | null;
  vr: number;
  v2: number | null;
}

export function takeoffSpeeds(ac: AircraftPerf, flapKey: string, weight: number): TakeoffSpeeds {
  const rows = ac.takeoff[flapKey] ?? ac.takeoff[ac.takeoffFlaps[0].key];
  const [a, b, t] = interp(rows, weight);
  return {
    v1: a.v1 == null || b.v1 == null ? null : Math.round(lerp(a.v1, b.v1, t)),
    vr: Math.round(lerp(a.vr, b.vr, t)),
    v2: a.v2 == null || b.v2 == null ? null : Math.round(lerp(a.v2, b.v2, t)),
  };
}

export function landingVref(ac: AircraftPerf, flapKey: string, weight: number): number {
  const rows = ac.landing[flapKey] ?? ac.landing[ac.landingFlaps[0].key];
  const [a, b, t] = interp(rows, weight);
  return Math.round(lerp(a.vref, b.vref, t));
}

/* ------------------------------------------------------------------ */

const B738: AircraftPerf = {
  id: 'b738',
  name: 'Boeing 737-800',
  shortName: 'B738',
  weightUnit: 'kg',
  minWeight: 45000,
  maxWeight: 79016,
  maxLandingWeight: 66361,
  takeoffFlaps: [
    { key: 'f5', label: 'Flaps 5' },
    { key: 'f15', label: 'Flaps 15' },
  ],
  landingFlaps: [
    { key: 'f30', label: 'Flaps 30' },
    { key: 'f40', label: 'Flaps 40' },
  ],
  takeoff: {
    f5: [
      { weight: 50000, v1: 124, vr: 127, v2: 131 },
      { weight: 55000, v1: 132, vr: 135, v2: 139 },
      { weight: 60000, v1: 140, vr: 142, v2: 147 },
      { weight: 65000, v1: 147, vr: 149, v2: 153 },
      { weight: 70000, v1: 152, vr: 155, v2: 159 },
      { weight: 75000, v1: 157, vr: 160, v2: 165 },
      { weight: 79016, v1: 159, vr: 164, v2: 169 },
    ],
    f15: [
      { weight: 50000, v1: 119, vr: 122, v2: 126 },
      { weight: 55000, v1: 127, vr: 130, v2: 134 },
      { weight: 60000, v1: 134, vr: 137, v2: 141 },
      { weight: 65000, v1: 141, vr: 144, v2: 148 },
      { weight: 70000, v1: 146, vr: 149, v2: 154 },
      { weight: 75000, v1: 151, vr: 155, v2: 160 },
      { weight: 79016, v1: 154, vr: 159, v2: 164 },
    ],
  },
  landing: {
    f30: [
      { weight: 45000, vref: 126 },
      { weight: 50000, vref: 131 },
      { weight: 55000, vref: 136 },
      { weight: 60000, vref: 141 },
      { weight: 65000, vref: 146 },
      { weight: 66361, vref: 148 },
    ],
    f40: [
      { weight: 45000, vref: 121 },
      { weight: 50000, vref: 126 },
      { weight: 55000, vref: 131 },
      { weight: 60000, vref: 136 },
      { weight: 65000, vref: 141 },
      { weight: 66361, vref: 143 },
    ],
  },
};

const A320NEO: AircraftPerf = {
  id: 'a320neo',
  name: 'Airbus A320neo',
  shortName: 'A20N',
  weightUnit: 'kg',
  minWeight: 45000,
  maxWeight: 79000,
  maxLandingWeight: 67400,
  takeoffFlaps: [
    { key: 'c1f', label: 'CONF 1+F' },
    { key: 'c2', label: 'CONF 2' },
  ],
  landingFlaps: [
    { key: 'full', label: 'CONF FULL' },
    { key: 'c3', label: 'CONF 3' },
  ],
  takeoff: {
    c1f: [
      { weight: 50000, v1: 118, vr: 121, v2: 125 },
      { weight: 55000, v1: 126, vr: 129, v2: 133 },
      { weight: 60000, v1: 134, vr: 136, v2: 141 },
      { weight: 65000, v1: 142, vr: 144, v2: 148 },
      { weight: 70000, v1: 149, vr: 151, v2: 155 },
      { weight: 75000, v1: 156, vr: 158, v2: 162 },
      { weight: 79000, v1: 161, vr: 163, v2: 167 },
    ],
    c2: [
      { weight: 50000, v1: 115, vr: 118, v2: 122 },
      { weight: 55000, v1: 123, vr: 126, v2: 130 },
      { weight: 60000, v1: 131, vr: 133, v2: 138 },
      { weight: 65000, v1: 139, vr: 141, v2: 145 },
      { weight: 70000, v1: 146, vr: 148, v2: 152 },
      { weight: 75000, v1: 153, vr: 155, v2: 159 },
      { weight: 79000, v1: 158, vr: 160, v2: 164 },
    ],
  },
  landing: {
    full: [
      { weight: 50000, vref: 118 },
      { weight: 55000, vref: 124 },
      { weight: 60000, vref: 130 },
      { weight: 65000, vref: 135 },
      { weight: 67400, vref: 138 },
    ],
    c3: [
      { weight: 50000, vref: 123 },
      { weight: 55000, vref: 129 },
      { weight: 60000, vref: 135 },
      { weight: 65000, vref: 140 },
      { weight: 67400, vref: 143 },
    ],
  },
};

const C172: AircraftPerf = {
  id: 'c172',
  name: 'Cessna 172S Skyhawk',
  shortName: 'C172',
  weightUnit: 'lb',
  minWeight: 1600,
  maxWeight: 2550,
  maxLandingWeight: 2550,
  takeoffFlaps: [
    { key: 'f0', label: 'Flaps UP' },
    { key: 'f10', label: 'Flaps 10° (short field)' },
  ],
  landingFlaps: [
    { key: 'f30', label: 'Flaps 30°' },
    { key: 'f10l', label: 'Flaps 10°' },
  ],
  takeoff: {
    // V1 / V2 do not apply to a single-engine piston; rotation speed only.
    f0: [
      { weight: 1800, v1: null, vr: 48, v2: null },
      { weight: 2000, v1: null, vr: 50, v2: null },
      { weight: 2200, v1: null, vr: 52, v2: null },
      { weight: 2400, v1: null, vr: 54, v2: null },
      { weight: 2550, v1: null, vr: 55, v2: null },
    ],
    f10: [
      { weight: 1800, v1: null, vr: 46, v2: null },
      { weight: 2000, v1: null, vr: 48, v2: null },
      { weight: 2200, v1: null, vr: 50, v2: null },
      { weight: 2400, v1: null, vr: 52, v2: null },
      { weight: 2550, v1: null, vr: 53, v2: null },
    ],
  },
  landing: {
    f30: [
      { weight: 1800, vref: 56 },
      { weight: 2000, vref: 58 },
      { weight: 2200, vref: 60 },
      { weight: 2400, vref: 63 },
      { weight: 2550, vref: 65 },
    ],
    f10l: [
      { weight: 1800, vref: 61 },
      { weight: 2000, vref: 63 },
      { weight: 2200, vref: 65 },
      { weight: 2400, vref: 68 },
      { weight: 2550, vref: 70 },
    ],
  },
  extras: (weight: number) => {
    // Best-angle (Vx) and best-rate (Vy) climb speeds scale slightly with weight.
    const f = (weight - 1800) / 750; // 0 at 1800 lb, 1 at 2550 lb
    const vx = Math.round(60 + 2 * Math.min(1, Math.max(0, f)));
    const vy = Math.round(70 + 4 * Math.min(1, Math.max(0, f)));
    return [
      { label: 'Vx (best angle)', value: `${vx} KIAS` },
      { label: 'Vy (best rate)', value: `${vy} KIAS` },
      { label: 'Stall, landing config (Vs0)', value: '48 KCAS at max weight' },
    ];
  },
};

export const AIRCRAFT_PERF: AircraftPerf[] = [B738, A320NEO, C172];

export function perfById(id: string): AircraftPerf {
  return AIRCRAFT_PERF.find((a) => a.id === id) ?? B738;
}

/** ICAO type -> closest performance dataset (only 3 datasets exist). */
export function perfIdForIcao(code: string): string {
  const c = code.trim().toUpperCase();
  if (c.startsWith('A3') || c.startsWith('A2')) return 'a320neo';
  if (c.startsWith('C1') || c.startsWith('C2') || c.startsWith('P') || c.startsWith('SR') || c.startsWith('DA')) return 'c172';
  return 'b738';
}
