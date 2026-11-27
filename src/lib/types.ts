export interface Settings {
  simbriefId: string;
  homeAirport: string;
  defaultAircraftId: string;
  /** Local address of the Sim Link PC bridge, e.g. "192.168.1.50:8950". */
  simBridgeAddress: string;
}

export const DEFAULT_SETTINGS: Settings = {
  simbriefId: '',
  homeAirport: 'KJFK',
  defaultAircraftId: 'b738',
  simBridgeAddress: '',
};

/** Normalized flight briefing, from SimBrief or the bundled sample. */
export interface Briefing {
  source: 'simbrief' | 'sample';
  fetchedAt: number; // ms epoch
  airline?: string;
  flightNumber?: string;
  aircraftType: string; // ICAO code, e.g. B738
  aircraftName?: string;
  registration?: string;
  origin: string; // ICAO
  originName?: string;
  originLat?: number;
  originLon?: number;
  destination: string; // ICAO
  destinationName?: string;
  destinationLat?: number;
  destinationLon?: number;
  alternate?: string;
  alternateName?: string;
  route: string;
  cruiseAltitudeFt?: number;
  cruiseMach?: string;
  schedOut?: number; // unix seconds
  estOut?: number;
  schedIn?: number;
  estIn?: number;
  schedOff?: number; // unix seconds — takeoff
  estOff?: number;
  schedOn?: number; // unix seconds — touchdown
  estOn?: number;
  enrouteSec?: number;
  blockSec?: number;
  schedBlockSec?: number;
  taxiOutSec?: number;
  taxiInSec?: number;
  /* Fuel ladder (plan units, see `units`) — every field verified
     against a live SimBrief JSON v2 response. */
  tripFuel?: number;
  blockFuel?: number;
  fuelTaxi?: number;
  fuelContingency?: number;
  fuelAlternate?: number;
  fuelReserve?: number; // final reserve
  fuelEtops?: number;
  fuelExtra?: number;
  fuelMinTakeoff?: number;
  fuelTakeoff?: number; // planned takeoff fuel
  fuelLanding?: number; // planned fuel on board at landing
  units: 'kgs' | 'lbs';
  costIndex?: string;
  /** Raw step-climb string from the plan, e.g. "KJFK/0340". */
  stepClimbs?: string;
  zfw?: number;
  tow?: number;
  lw?: number;
  maxZfw?: number;
  maxTow?: number;
  maxLw?: number;
  oew?: number;
  cargo?: number;
  payload?: number;
  paxCount?: number;
  /** Direct URL of SimBrief's OFP PDF for this plan (files.directory + files.pdf.link). */
  ofpPdfUrl?: string;
}

export interface CloudLayer {
  cover: string; // CLR, FEW, SCT, BKN, OVC, OVX
  base?: number; // feet AGL
}

export interface Metar {
  icaoId: string;
  name?: string;
  rawOb: string;
  fltCat?: string;
  temp?: number;
  dewp?: number;
  wdir?: number | string;
  wspd?: number;
  wgst?: number;
  visib?: string | number; // statute miles
  altimHpa?: number;
  clouds: CloudLayer[];
  vertVis?: number;
  wxString?: string;
  obsTime?: number; // unix seconds
}

export interface TafGroup {
  timeFrom: number; // unix seconds
  timeTo: number;
  change?: string; // FM, TEMPO, BECMG, PROB30...
  prob?: number;
  wdir?: number | string;
  wspd?: number;
  wgst?: number;
  visib?: string | number;
  clouds: CloudLayer[];
  vertVis?: number;
  wxString?: string;
}

export interface Taf {
  icaoId: string;
  name?: string;
  rawTAF: string;
  issueTime?: string;
  validFrom?: number;
  validTo?: number;
  groups: TafGroup[];
}

export interface StationWeather {
  icaoId: string;
  metar?: Metar;
  taf?: Taf;
  error?: string;
}

export interface WeatherCache {
  query: string;
  fetchedAt: number;
  results: StationWeather[];
}

/* ------------------------------------------------------------------ */
/* FAA charts (d-TPP, resolved by the /api/charts endpoint)            */
/* ------------------------------------------------------------------ */

export interface ChartItem {
  code: string; // APD, IAP, DP, STR (STAR), MIN, HOT, ...
  name: string;
  pdf: string; // file name inside the cycle folder, e.g. 00610AD.PDF
}

export interface AirportCharts {
  airport: { icao: string; faaIdent: string; name: string };
  cycle: string; // d-TPP cycle id, e.g. "2612"
  pdfBase: string; // e.g. https://aeronav.faa.gov/d-tpp/2612/
  charts: ChartItem[];
}

/* ------------------------------------------------------------------ */
/* Flight tracking                                                     */
/* ------------------------------------------------------------------ */

/** A live real-world flight from the ADS-B feed (adsb.lol). */
export interface TrackedFlight {
  callsign: string;
  registration?: string;
  aircraftType?: string; // ICAO type designator, e.g. B738
  latitude: number;
  longitude: number;
  altitudeFt?: number; // undefined when on the ground
  onGround: boolean;
  groundSpeedKt?: number;
  headingDeg?: number;
  verticalRateFpm?: number;
  squawk?: string;
  fetchedAt: number; // ms epoch of the fetch that produced this
}

/** One airborne aircraft from the Route Finder's live pool (adsb.lol). */
export interface FinderFlight {
  callsign: string; // ICAO-style, e.g. DAL415
  airlineCode: string; // leading 3 letters of the callsign, e.g. DAL
  registration?: string;
  aircraftType: string; // ICAO type designator, e.g. A21N
  latitude: number;
  longitude: number;
  altitudeFt: number;
  groundSpeedKt?: number;
}

/** A scheduled route for a callsign, resolved via adsbdb. */
export interface FlightRoute {
  callsignIcao: string;
  airlineName?: string;
  airlineIcao?: string;
  origin: string; // ICAO
  originCity?: string;
  originName?: string;
  originLat?: number;
  originLon?: number;
  destination: string; // ICAO
  destinationCity?: string;
  destinationName?: string;
  destinationLat?: number;
  destinationLon?: number;
}

/** A displayable Route Finder card: live flight + its resolved route. */
export interface RouteCardData {
  flight: FinderFlight;
  route: FlightRoute;
  distanceNm?: number;
  estBlockMin?: number;
}

/** An airport resolved for the Departing-soon board. */
export interface AirportInfo {
  icao: string;
  name?: string;
  lat: number;
  lon: number;
}

/** A pilot flying on the VATSIM network (v3 data feed). */
export interface VatsimFlight {
  callsign: string;
  pilotName?: string;
  aircraft?: string; // short type, e.g. B738
  latitude: number;
  longitude: number;
  altitudeFt: number;
  groundSpeedKt: number;
  headingDeg: number;
  departure?: string;
  arrival?: string;
  cruiseAltitude?: string;
  /** 0..1 of the filed enroute time elapsed, when computable. */
  progress?: number;
  fetchedAt: number;
}

/* ------------------------------------------------------------------ */
/* Sim flight log + offline session (on-device only)                   */
/* ------------------------------------------------------------------ */

export type LogSource = 'manual' | 'session' | 'simlink' | 'vatsim';

export interface LogEntry {
  id: string;
  date: string; // yyyy-mm-dd
  origin: string;
  destination: string;
  aircraft: string;
  blockMinutes: number;
  note?: string;
  createdAt: number;
  /**
   * Auto-log lifecycle. Absent = a completed entry (every entry stored
   * before auto-log existed migrates to completed). 'inprogress' entries
   * are created by the Tracker the moment a tracked flight starts and
   * are completed in place when it ends; they never count in totals.
   */
  status?: 'inprogress' | 'completed';
  /** How the entry got here. Absent = manual (pre-auto-log entries). */
  source?: LogSource;
  /** Stable id of the tracked flight that owns this entry — dedupe key. */
  sessionId?: string;
  startedAtMs?: number;
  /** Air time (takeoff → landing) when telemetry distinguishes it. */
  airMinutes?: number;
}

export type SimPhase = 'preflight' | 'departed' | 'cruise' | 'descending' | 'landed';

export interface SimSession {
  origin: string;
  destination: string;
  aircraft: string;
  originLat?: number;
  originLon?: number;
  destLat?: number;
  destLon?: number;
  plannedBlockSec?: number;
  startedAt: number; // ms epoch
  phase: SimPhase;
  /** Auto-log entry key for this session (set when the session starts). */
  logSessionId?: string;
}

/* ------------------------------------------------------------------ */
/* Scratchpad drawing                                                  */
/* ------------------------------------------------------------------ */

/**
 * One pen/eraser stroke on the scratchpad canvas. Points are stored
 * NORMALIZED (0..1 relative to the canvas the stroke was drawn on) so
 * the drawing survives rotation and different screen sizes.
 */
export interface DrawStroke {
  id: string;
  points: { x: number; y: number }[];
  /** Stroke width in points at draw time. */
  width: number;
  erase: boolean;
}

/** Telemetry from the Sim Link PC bridge (GET http://<bridge>/state). */
export interface SimLinkState {
  connected: boolean;
  aircraft?: string;
  latitude?: number;
  longitude?: number;
  altitudeFt?: number;
  groundSpeedKt?: number;
  headingDeg?: number;
  verticalSpeedFpm?: number;
  onGround?: boolean;
  simTimeUtc?: string;
}
