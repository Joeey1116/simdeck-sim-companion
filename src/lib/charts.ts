import { Platform } from 'react-native';
import type { AirportCharts, ChartItem } from './types';

/**
 * Free FAA charts (d-TPP) for a US airport.
 *
 * Chart file names in the FAA's digital Terminal Procedures Publication
 * are NOT derivable from the ICAO code, so they are resolved server-side
 * from the FAA's own per-cycle index — the d-TPP Metafile
 * (aeronav.faa.gov/d-tpp/<cycle>/xml_data/d-TPP_Metafile.xml), which
 * lists every published chart with its official PDF file name. The
 * cockpit-companion Worker endpoint GET /api/charts?apt=KJFK fetches
 * that index (cached at the edge), extracts the airport's records and
 * returns them as JSON; this module is the client. PDFs themselves are
 * served by the FAA: https://aeronav.faa.gov/d-tpp/<cycle>/<pdf_name>
 * (verified live: HTTP 200, application/pdf).
 *
 * US FAA airports only — the endpoint 404s for anything else and the UI
 * says so plainly.
 */
const BASE =
  Platform.OS === 'web' ? '/api/charts' : 'https://cockpit.beatrackfam.info/api/charts';

export interface ChartGroup {
  code: string;
  title: string;
  items: ChartItem[];
}

/** Display order + labels for the d-TPP chart codes. */
const GROUP_DEFS: { code: string; title: string }[] = [
  { code: 'APD', title: 'Airport Diagram' },
  { code: 'IAP', title: 'Instrument Approaches' },
  { code: 'DP', title: 'Departures (SIDs)' },
  { code: 'STR', title: 'Arrivals (STARs)' },
  { code: 'MIN', title: 'Minimums' },
  { code: 'HOT', title: 'Hot Spots' },
];

export function groupCharts(charts: AirportCharts): ChartGroup[] {
  const groups: ChartGroup[] = GROUP_DEFS.map((g) => ({
    ...g,
    items: charts.charts.filter((c) => c.code === g.code),
  })).filter((g) => g.items.length > 0);
  const known = new Set(GROUP_DEFS.map((g) => g.code));
  const other = charts.charts.filter((c) => !known.has(c.code));
  if (other.length > 0) groups.push({ code: 'OTHER', title: 'Other Charts', items: other });
  return groups;
}

export function chartPdfUrl(charts: AirportCharts, item: ChartItem): string {
  return charts.pdfBase + item.pdf;
}

export async function fetchCharts(aptInput: string): Promise<AirportCharts> {
  const apt = aptInput.trim().toUpperCase();
  if (!/^[A-Z0-9]{3,4}$/.test(apt)) {
    throw new Error('Enter an airport ICAO code, e.g. KJFK or LLBG.');
  }
  let res: Response;
  try {
    res = await fetch(`${BASE}?apt=${encodeURIComponent(apt)}`, {
      headers: { Accept: 'application/json' },
    });
  } catch {
    throw new Error('Network error — could not reach the charts service. Check your connection and try again.');
  }
  if (res.status === 404) {
    throw new Error(`No FAA charts found for ${apt}.`);
  }
  if (!res.ok) {
    throw new Error(`Charts service returned HTTP ${res.status}. Please try again.`);
  }
  const data = (await res.json()) as AirportCharts;
  if (!data || !Array.isArray(data.charts) || data.charts.length === 0) {
    throw new Error(`No FAA charts found for ${apt}.`);
  }
  return data;
}

/* ------------------------------------------------------------------ */
/* Worldwide charts (Joey Dec 18, 2026: "It has to be worldwide")      */
/* US airports resolve to official FAA PDFs above. Every other ICAO   */
/* worldwide resolves to free public sources: ChartFox (official AIP */
/* charts, free VATSIM login) deep link + the country's official AIP  */
/* where verified. Links verified live Dec 18, 2026.                  */
/* ------------------------------------------------------------------ */

export interface WorldwideChartLink {
  label: string;
  sub: string;
  url: string;
}

const AIP_BY_PREFIX: { prefix: string; label: string; url: string }[] = [
  { prefix: 'LL', label: 'Israel eAIP (CAAI)', url: 'https://e-aip.azurefd.net/' },
  { prefix: 'EG', label: 'UK AIP (NATS)', url: 'https://www.aurora.nats.co.uk/' },
  { prefix: 'LE', label: 'Spain AIP (ENAIRE)', url: 'https://aip.enaire.es/AIP/' },
  { prefix: 'ED', label: 'Germany AIP (DFS)', url: 'https://www.dfs.de/homepage/en/' },
  { prefix: 'LF', label: 'France AIP (SIA)', url: 'https://www.sia.aviation-civile.gouv.fr/' },
  { prefix: 'LS', label: 'Switzerland AIP (Skybriefing)', url: 'https://www.skybriefing.com/' },
  { prefix: 'LI', label: 'Italy AIP (ENAV)', url: 'https://www.enav.it/' },
  { prefix: 'Y', label: 'Australia AIP (Airservices)', url: 'https://www.airservicesaustralia.com/aip/aip.asp' },
  { prefix: 'C', label: 'Canada (NAV CANADA)', url: 'https://www.navcanada.ca/' },
  { prefix: 'SB', label: 'Brazil AIS (DECEA)', url: 'https://aisweb.decea.mil.br/' },
];

export function isUsAirport(icao: string): boolean {
  return /^[KP]/.test(icao.trim().toUpperCase());
}

export function worldwideChartLinks(icaoInput: string): WorldwideChartLink[] {
  const icao = icaoInput.trim().toUpperCase();
  const links: WorldwideChartLink[] = [
    {
      label: `${icao} charts on ChartFox`,
      sub: 'Free official AIP charts — plates, SIDs, STARs (free VATSIM login)',
      url: `https://chartfox.org/${icao}`,
    },
  ];
  const aip = AIP_BY_PREFIX.find((a) => icao.startsWith(a.prefix));
  if (aip) {
    links.push({
      label: aip.label,
      sub: 'Official aeronautical information publication — free',
      url: aip.url,
    });
  }
  return links;
}
