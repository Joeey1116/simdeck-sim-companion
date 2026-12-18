// SimDeck — static PWA host + API proxies.
//
// Serves the Expo web export (dist/) via the ASSETS binding and proxies
// the data sources that browsers cannot reach directly:
//   /api/wx/*          -> NOAA Aviation Weather Center (no CORS headers)
//   /api/track/{CS}    -> adsb.lol live ADS-B by callsign (no CORS headers)
//   /api/finder/*      -> Route Finder: adsb.lol by type / by point,
//                         adsbdb callsign routes (see handleFinder)
//   /api/charts?apt=   -> FAA d-TPP chart index resolver (see below)
// Native builds call the wx/adsb.lol endpoints directly; charts always
// resolve through this Worker because the FAA index is a 16 MB XML file
// that has to be searched server-side.

const WX_PREFIX = '/api/wx';
const WX_UPSTREAM = 'https://aviationweather.gov/api/data';
const TRACK_PREFIX = '/api/track/';
const ADSB_UPSTREAM = 'https://api.adsb.lol/v2/callsign';
const ADSB_FALLBACK = 'https://opendata.adsb.fi/api/v2/callsign';
const FINDER_PREFIX = '/api/finder/';
const ADSBDB_UPSTREAM = 'https://api.adsbdb.com/v0/callsign';
const UA = 'simdeck/1.0 (flight-sim companion)';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Accept, Content-Type',
};

function preflight() {
  return new Response(null, {
    status: 204,
    headers: { ...CORS, 'Access-Control-Max-Age': '86400' },
  });
}

function jsonResponse(obj, status, extraHeaders = {}) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { 'Content-Type': 'application/json', ...CORS, ...extraHeaders },
  });
}

/* ------------------------------------------------------------------ */
/* /api/wx — NOAA proxy                                                */
/* ------------------------------------------------------------------ */

async function handleWx(request, url) {
  const upstream = new URL(WX_UPSTREAM + url.pathname.slice(WX_PREFIX.length));
  upstream.search = url.search;
  const resp = await fetch(upstream.toString(), {
    method: request.method,
    headers: {
      Accept: request.headers.get('Accept') || 'application/json',
      'User-Agent': UA,
    },
  });
  const headers = new Headers(resp.headers);
  headers.set('Access-Control-Allow-Origin', '*');
  return new Response(resp.body, { status: resp.status, headers });
}

/* ------------------------------------------------------------------ */
/* /api/track — adsb.lol proxy                                         */
/* ------------------------------------------------------------------ */

async function handleTrack(request, url) {
  const cs = decodeURIComponent(url.pathname.slice(TRACK_PREFIX.length))
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '');
  if (!cs || cs.length > 10) return jsonResponse({ error: 'bad callsign' }, 400);
  const upstream = `${ADSB_UPSTREAM}/${cs}`;
  const cache = caches.default;
  const cacheKey = new Request(upstream);
  const hit = await cache.match(cacheKey);
  if (hit) {
    const headers = new Headers(hit.headers);
    headers.set('Access-Control-Allow-Origin', '*');
    return new Response(hit.body, { status: hit.status, headers });
  }
  // adsb.lol rate-limits per source IP (500/day) and Worker egress IPs
  // are shared, so a 429 here often means someone else's traffic drained
  // that IP's bucket — a retry frequently egresses differently and
  // succeeds. Retry a couple of times before giving up.
  let resp = null;
  let body = '';
  for (let attempt = 0; attempt < 3; attempt++) {
    if (attempt > 0) await new Promise((r) => setTimeout(r, 300 * attempt));
    resp = await fetch(upstream, {
      headers: { Accept: 'application/json', 'User-Agent': UA },
    });
    body = await resp.text();
    if (resp.status !== 429 && resp.status !== 503) break;
  }
  if (resp.status === 429 || resp.status === 503) {
    // No rate-limit wall for users (Joey Dec 18): fall back to the
    // adsb.fi community mirror (same schema) before giving up.
    const fb = await fetch(`${ADSB_FALLBACK}/${cs}`, {
      headers: { Accept: 'application/json', 'User-Agent': UA },
    }).catch(() => null);
    if (fb && fb.ok) {
      resp = fb;
      body = await fb.text();
    }
  }
  if (resp.ok) {
    // ADS-B positions move fast; a 30 s edge cache matches the app's
    // refresh cadence and smooths the community API's rate limits.
    await cache.put(
      cacheKey,
      new Response(body, {
        headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=30' },
      }),
    );
  }
  return new Response(body, {
    status: resp.status,
    headers: { 'Content-Type': 'application/json', ...CORS },
  });
}

/* ------------------------------------------------------------------ */
/* /api/finder — Route Finder proxies                                  */
/*                                                                     */
/*   /api/finder/type/{TYPE}          -> adsb.lol /v2/type/{TYPE}      */
/*   /api/finder/point/{lat}/{lon}/{nm} -> adsb.lol /v2/point/...      */
/*   /api/finder/route/{CS}           -> adsbdb /v0/callsign/{CS}      */
/*                                                                     */
/* Same shape as handleTrack: edge cache + a couple of retries on      */
/* 429/503 (shared Worker egress IPs drain adsb.lol's per-IP bucket;   */
/* a retry often egresses differently). Traffic responses cache for    */
/* 30 s like the Tracker; route responses are schedule data and        */
/* cache for 10 minutes, which also keeps adsbdb lookups gentle.       */
/* ------------------------------------------------------------------ */

async function proxyCachedJson(upstream, cacheSeconds) {
  const cache = caches.default;
  const cacheKey = new Request(upstream);
  const hit = await cache.match(cacheKey);
  if (hit) {
    const headers = new Headers(hit.headers);
    headers.set('Access-Control-Allow-Origin', '*');
    return new Response(hit.body, { status: hit.status, headers });
  }
  let resp = null;
  let body = '';
  for (let attempt = 0; attempt < 3; attempt++) {
    if (attempt > 0) await new Promise((r) => setTimeout(r, 300 * attempt));
    resp = await fetch(upstream, {
      headers: { Accept: 'application/json', 'User-Agent': UA },
    });
    body = await resp.text();
    if (resp.status !== 429 && resp.status !== 503) break;
  }
  if ((resp.status === 429 || resp.status === 503) && upstream.includes('api.adsb.lol')) {
    const fbUrl = upstream.replace('https://api.adsb.lol/v2', 'https://opendata.adsb.fi/api/v2');
    const fb = await fetch(fbUrl, {
      headers: { Accept: 'application/json', 'User-Agent': UA },
    }).catch(() => null);
    if (fb && fb.ok) {
      resp = fb;
      body = await fb.text();
    }
  }
  if (resp.ok) {
    await cache.put(
      cacheKey,
      new Response(body, {
        headers: {
          'Content-Type': 'application/json',
          'Cache-Control': `public, max-age=${cacheSeconds}`,
        },
      }),
    );
  }
  return new Response(body, {
    status: resp.status,
    headers: { 'Content-Type': 'application/json', ...CORS },
  });
}

async function handleFinder(request, url) {
  const rest = url.pathname.slice(FINDER_PREFIX.length);
  const parts = rest.split('/').filter(Boolean);

  if (parts[0] === 'type' && parts.length === 2) {
    const type = parts[1].toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (!/^[A-Z0-9]{2,5}$/.test(type)) return jsonResponse({ error: 'bad aircraft type' }, 400);
    return proxyCachedJson(`https://api.adsb.lol/v2/type/${type}`, 30);
  }

  if (parts[0] === 'point' && parts.length === 4) {
    const lat = Number(parts[1]);
    const lon = Number(parts[2]);
    const nm = Number(parts[3]);
    if (
      !Number.isFinite(lat) || !Number.isFinite(lon) || !Number.isFinite(nm) ||
      lat < -90 || lat > 90 || lon < -180 || lon > 180 || nm < 1 || nm > 250
    ) {
      return jsonResponse({ error: 'bad point query' }, 400);
    }
    return proxyCachedJson(`https://api.adsb.lol/v2/point/${lat}/${lon}/${nm}`, 30);
  }

  if (parts[0] === 'route' && parts.length === 2) {
    const cs = parts[1].toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (!cs || cs.length > 10) return jsonResponse({ error: 'bad callsign' }, 400);
    return proxyCachedJson(`${ADSBDB_UPSTREAM}/${cs}`, 600);
  }

  return jsonResponse({ error: 'unknown finder route' }, 404);
}

/* ------------------------------------------------------------------ */
/* /api/charts — FAA d-TPP resolver                                    */
/*                                                                     */
/* d-TPP PDF file names are NOT derivable from the airport code, so   */
/* they are resolved from the FAA's own per-cycle index, the d-TPP    */
/* Metafile: aeronav.faa.gov/d-tpp/<cycle>/xml_data/d-TPP_Metafile.xml */
/* Cycles are 28 days, 13 per year, named yyNN. Anchor (verified      */
/* live 2026-11-27): cycle 2612 runs 2026-11-26 09:01Z to             */
/* 2026-12-24 09:01Z. The metafile's own from/to window is validated   */
/* against the clock, stepping one cycle either way if needed.        */
/* ------------------------------------------------------------------ */

const CYCLE_MS = 28 * 24 * 3600 * 1000;
const CYCLE_ANCHOR = Date.UTC(2026, 10, 26, 9, 1); // start of cycle 2612

function cycleIdAt(offsetCycles) {
  const startMs = CYCLE_ANCHOR + offsetCycles * CYCLE_MS;
  const start = new Date(startMs);
  const year = start.getUTCFullYear();
  let firstMs = startMs;
  while (new Date(firstMs - CYCLE_MS).getUTCFullYear() === year) firstMs -= CYCLE_MS;
  const seq = Math.round((startMs - firstMs) / CYCLE_MS) + 1;
  return String(year).slice(2) + String(seq).padStart(2, '0');
}

function cycleOffsetNow() {
  return Math.floor((Date.now() - CYCLE_ANCHOR) / CYCLE_MS);
}

async function fetchMetafile(cycle) {
  const url = `https://aeronav.faa.gov/d-tpp/${cycle}/xml_data/d-TPP_Metafile.xml`;
  const cache = caches.default;
  const key = new Request(url);
  const hit = await cache.match(key);
  if (hit) return hit.text();
  const resp = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!resp.ok) return null;
  const text = await resp.text();
  await cache.put(
    key,
    new Response(text, {
      headers: { 'Content-Type': 'application/xml', 'Cache-Control': 'public, max-age=86400' },
    }),
  );
  return text;
}

/** The metafile root element carries its own validity window:
 *  <digital_tpp cycle="2612" from_edate="0901Z  11/26/26" to_edate="0901Z  12/24/26"> */
function cycleCoversNow(xml) {
  const m =
    /from_edate="(\d{2})(\d{2})Z\s+(\d{2})\/(\d{2})\/(\d{2})"[^>]*to_edate="(\d{2})(\d{2})Z\s+(\d{2})\/(\d{2})\/(\d{2})"/.exec(
      xml,
    );
  if (!m) return false;
  const from = Date.UTC(2000 + Number(m[5]), Number(m[3]) - 1, Number(m[4]), Number(m[1]), Number(m[2]));
  const to = Date.UTC(2000 + Number(m[10]), Number(m[8]) - 1, Number(m[9]), Number(m[6]), Number(m[7]));
  const now = Date.now();
  return now >= from && now <= to;
}

function decodeEntities(s) {
  return s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'");
}

function attr(tag, name) {
  const m = new RegExp(`${name}="([^"]*)"`).exec(tag);
  return m ? decodeEntities(m[1]) : '';
}

/** Records carry their fields as child elements, not attributes:
 *  <record><chart_code>APD</chart_code><chart_name>..</chart_name>
 *  <pdf_name>00610AD.PDF</pdf_name>...</record> */
function childText(xml, tag) {
  const m = new RegExp(`<${tag}>([^<]*)</${tag}>`).exec(xml);
  return m ? decodeEntities(m[1].trim()) : '';
}

function extractAirport(xml, idents) {
  for (const ident of idents) {
    for (const attrName of ['icao_ident', 'apt_ident']) {
      const idx = xml.indexOf(`${attrName}="${ident}"`);
      if (idx === -1) continue;
      const start = xml.lastIndexOf('<airport_name', idx);
      const end = xml.indexOf('</airport_name>', idx);
      if (start === -1 || end === -1) continue;
      const block = xml.slice(start, end);
      const headEnd = block.indexOf('>');
      const head = block.slice(0, headEnd + 1);
      const charts = [];
      const recRe = /<record>([\s\S]*?)<\/record>/g;
      let rm;
      while ((rm = recRe.exec(block)) !== null) {
        const code = childText(rm[1], 'chart_code');
        const pdf = childText(rm[1], 'pdf_name');
        const name = childText(rm[1], 'chart_name');
        if (code && pdf) charts.push({ code, name, pdf });
      }
      if (charts.length > 0) {
        return {
          airport: {
            icao: attr(head, 'icao_ident') || ident,
            faaIdent: attr(head, 'apt_ident'),
            name: attr(head, 'ID'),
          },
          charts,
        };
      }
    }
  }
  return null;
}

async function handleCharts(request, url) {
  const apt = (url.searchParams.get('apt') || '').toUpperCase().trim();
  if (!/^[A-Z0-9]{3,4}$/.test(apt)) return jsonResponse({ error: 'bad airport code' }, 400);

  const cache = caches.default;
  const cacheKey = new Request(url.toString());
  const hit = await cache.match(cacheKey);
  if (hit) {
    const headers = new Headers(hit.headers);
    headers.set('Access-Control-Allow-Origin', '*');
    return new Response(hit.body, { status: hit.status, headers });
  }

  const idents = [apt];
  if (apt.length === 4 && apt.startsWith('K')) idents.push(apt.slice(1));
  if (apt.length === 3) idents.push('K' + apt);

  const base = cycleOffsetNow();
  let fallback = null;
  for (const off of [base, base - 1, base + 1]) {
    const cycle = cycleIdAt(off);
    const xml = await fetchMetafile(cycle);
    if (!xml) continue;
    const found = extractAirport(xml, idents);
    if (!found) continue;
    const result = {
      ...found,
      cycle,
      pdfBase: `https://aeronav.faa.gov/d-tpp/${cycle}/`,
    };
    if (cycleCoversNow(xml)) {
      const body = JSON.stringify(result);
      await cache.put(
        cacheKey,
        new Response(body, {
          headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=21600' },
        }),
      );
      return new Response(body, {
        headers: { 'Content-Type': 'application/json', ...CORS },
      });
    }
    fallback = fallback ?? result;
  }
  if (fallback) return jsonResponse(fallback, 200);
  return jsonResponse({ error: `No FAA d-TPP charts found for ${apt} (US airports only).` }, 404);
}

/* ------------------------------------------------------------------ */

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (path === '/api/charts') {
      if (request.method === 'OPTIONS') return preflight();
      return handleCharts(request, url);
    }
    if (path.startsWith(TRACK_PREFIX)) {
      if (request.method === 'OPTIONS') return preflight();
      return handleTrack(request, url);
    }
    if (path.startsWith(FINDER_PREFIX)) {
      if (request.method === 'OPTIONS') return preflight();
      return handleFinder(request, url);
    }
    if (path === WX_PREFIX || path.startsWith(WX_PREFIX + '/')) {
      if (request.method === 'OPTIONS') return preflight();
      return handleWx(request, url);
    }

    // Static assets, with SPA fallback: /weather -> /weather.html,
    // anything unknown -> /index.html.
    let resp = await env.ASSETS.fetch(request);
    if (resp.status === 404) {
      const p = path.replace(/\/+$/, '');
      if (p && !p.split('/').pop().includes('.')) {
        const routeResp = await env.ASSETS.fetch(
          new Request(new URL(p + '.html', url.origin), request),
        );
        if (routeResp.status !== 404) return routeResp;
      }
      resp = await env.ASSETS.fetch(new Request(new URL('/index.html', url.origin), request));
    }
    return resp;
  },
};
