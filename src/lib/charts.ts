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
    throw new Error('Enter a US airport code, e.g. KJFK or KSEA.');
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
    throw new Error(
      `No FAA charts found for ${apt}. Charts cover US FAA airports only — check the code (e.g. KJFK, KSEA, KORD).`,
    );
  }
  if (!res.ok) {
    throw new Error(`Charts service returned HTTP ${res.status}. Please try again.`);
  }
  const data = (await res.json()) as AirportCharts;
  if (!data || !Array.isArray(data.charts) || data.charts.length === 0) {
    throw new Error(`No FAA charts found for ${apt}. Charts cover US FAA airports only.`);
  }
  return data;
}
