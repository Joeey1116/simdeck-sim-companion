import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import {
  BackHeader,
  Card,
  CardTitle,
  DataRow,
  EmptyState,
  ErrorBox,
  Field,
  GhostButton,
  PrimaryButton,
  Screen,
  ScreenTitle,
  Segmented,
} from '../../src/components/ui';
import { useApp } from '../../src/context/AppContext';
import { fmtAltitude, fmtDuration, fmtInt, timeAgo } from '../../src/lib/format';
import {
  AIRLINE_NAMES,
  COMMON_TYPES,
  POPULAR_AIRPORTS,
  estimateBlockMin,
  fetchAirbornePool,
  fetchAirportInfo,
  fetchGroundFlights,
  fetchRoute,
  haversineNm,
  simbriefDispatchUrl,
} from '../../src/lib/routefinder';
import type { AirportInfo, FinderFlight, RouteCardData } from '../../src/lib/types';
import { colors, fontSize, radius, spacing } from '../../src/theme';

/**
 * Route Finder — two boards of real flights a simmer can re-fly:
 *
 * AIRBORNE NOW — real flights in the air right now (adsb.lol) with
 * the routes they're flying (adsbdb).
 *
 * DEPARTING SOON — aircraft physically on the ground at a chosen
 * airport right now, with their known routes. There is no free
 * schedule feed an app can call, so this board shows NO departure
 * times rather than invented ones — see the board's own explainer.
 *
 * Lives in the Tools hub: the tab bar stays at five, and discovery
 * is a tool, not a tracker mode. Route lookups run only for flights
 * that pass the filters, ~25 cards at a time.
 */

const PAGE_CARDS = 25;
const MAX_LOOKUPS_PER_BATCH = 75;

function applyAirline(pool: FinderFlight[], airline: string | null): FinderFlight[] {
  return airline ? pool.filter((f) => f.airlineCode === airline) : pool;
}

function Chip({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.chip, active && styles.chipActive]}
      accessibilityRole="button"
      accessibilityState={{ selected: active }}>
      <Text style={[styles.chipText, active && styles.chipTextActive]}>{label}</Text>
    </Pressable>
  );
}

function FlightCard({ card }: { card: RouteCardData }) {
  const { flight, route } = card;
  const airline = route.airlineName ?? AIRLINE_NAMES[flight.airlineCode] ?? flight.airlineCode;
  const routeCities =
    route.originCity && route.destinationCity
      ? `${route.originCity} → ${route.destinationCity}`
      : undefined;
  return (
    <Card>
      <View style={styles.flightHeader}>
        <Text style={styles.flightCallsign}>{flight.callsign}</Text>
        <Text style={styles.liveChip}>● AIRBORNE NOW</Text>
      </View>
      <Text style={styles.airlineLine}>
        {airline} · {flight.aircraftType}
        {flight.registration ? ` · ${flight.registration}` : ''}
      </Text>
      <Text style={styles.routeCodes}>
        {route.origin} → {route.destination}
      </Text>
      {routeCities ? <Text style={styles.routeCities}>{routeCities}</Text> : null}
      <View style={styles.rowsGap}>
        <DataRow
          label="Distance"
          value={card.distanceNm != null ? `${fmtInt(card.distanceNm)} nm` : '—'}
        />
        <DataRow
          label="Est. block time"
          value={card.estBlockMin != null ? `~${fmtDuration(card.estBlockMin * 60)} (estimate)` : '—'}
          accent
        />
        <DataRow label="Altitude now" value={fmtAltitude(flight.altitudeFt)} />
      </View>
      <View style={styles.btnGap}>
        <PrimaryButton
          title="Send to SimBrief"
          onPress={() => void Linking.openURL(simbriefDispatchUrl(flight, route))}
        />
      </View>
    </Card>
  );
}

function AirborneBoard() {
  const [pool, setPool] = useState<FinderFlight[] | null>(null);
  const [poolAt, setPoolAt] = useState(0);
  const [loadingPool, setLoadingPool] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [typeFilter, setTypeFilter] = useState<string | null>(null);
  const [airlineFilter, setAirlineFilter] = useState<string | null>(null);
  const [cards, setCards] = useState<RouteCardData[]>([]);
  const [loadingCards, setLoadingCards] = useState(false);
  const [exhausted, setExhausted] = useState(false);

  const cursorRef = useRef(0);
  const genRef = useRef(0);
  const loadingRef = useRef(false);

  const filtered = useMemo(() => (pool ? applyAirline(pool, airlineFilter) : []), [pool, airlineFilter]);

  const airlineOptions = useMemo(() => {
    if (!pool) return [];
    const counts = new Map<string, number>();
    for (const f of pool) counts.set(f.airlineCode, (counts.get(f.airlineCode) ?? 0) + 1);
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([code, count]) => ({ code, count, name: AIRLINE_NAMES[code] }));
  }, [pool]);

  /** Resolve routes for the next batch of `list` and append cards. */
  const loadMore = async (list: FinderFlight[]) => {
    if (loadingRef.current) return;
    const gen = genRef.current;
    if (cursorRef.current >= list.length) {
      setExhausted(true);
      return;
    }
    loadingRef.current = true;
    setLoadingCards(true);
    const added: RouteCardData[] = [];
    let lookups = 0;
    try {
      while (added.length < PAGE_CARDS && lookups < MAX_LOOKUPS_PER_BATCH) {
        const chunk = list.slice(cursorRef.current, cursorRef.current + 10);
        if (chunk.length === 0) break;
        cursorRef.current += chunk.length;
        lookups += chunk.length;
        const routes = await Promise.all(chunk.map((f) => fetchRoute(f.callsign)));
        if (genRef.current !== gen) return; // selection changed mid-flight
        chunk.forEach((f, i) => {
          const route = routes[i];
          if (!route) return;
          const distanceNm =
            route.originLat != null &&
            route.originLon != null &&
            route.destinationLat != null &&
            route.destinationLon != null
              ? haversineNm(route.originLat, route.originLon, route.destinationLat, route.destinationLon)
              : undefined;
          added.push({
            flight: f,
            route,
            distanceNm,
            estBlockMin: distanceNm != null ? estimateBlockMin(distanceNm, f.aircraftType) : undefined,
          });
        });
      }
    } finally {
      loadingRef.current = false;
      if (genRef.current === gen) {
        setCards((prev) => {
          const key = (c: RouteCardData) => `${c.flight.callsign}|${c.route.origin}|${c.route.destination}`;
          const seen = new Set(prev.map(key));
          return [...prev, ...added.filter((c) => !seen.has(key(c)))];
        });
        setExhausted(cursorRef.current >= list.length);
        setLoadingCards(false);
      }
    }
  };

  /** Fetch a fresh pool (event-handler path: type change, refresh, retry). */
  const loadPool = async (type: string | null, airline: string | null) => {
    genRef.current += 1;
    setLoadingPool(true);
    setError(null);
    setPool(null);
    setCards([]);
    setExhausted(false);
    cursorRef.current = 0;
    try {
      const flights = await fetchAirbornePool(type);
      setPool(flights);
      setPoolAt(Date.now());
      void loadMore(applyAirline(flights, airline));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not load live traffic.');
    } finally {
      setLoadingPool(false);
    }
  };

  // Initial load: the all-types hub sample. All state updates happen
  // after the await, per the pattern used across the app.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const flights = await fetchAirbornePool(null);
        if (cancelled) return;
        setPool(flights);
        setPoolAt(Date.now());
        void loadMore(flights);
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : 'Could not load live traffic.');
        }
      } finally {
        if (!cancelled) setLoadingPool(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const onType = (t: string | null) => {
    if (t === typeFilter) return;
    setTypeFilter(t);
    setAirlineFilter(null);
    void loadPool(t, null);
  };

  const onAirline = (code: string | null) => {
    if (code === airlineFilter || !pool) return;
    genRef.current += 1;
    setAirlineFilter(code);
    cursorRef.current = 0;
    setCards([]);
    setExhausted(false);
    void loadMore(applyAirline(pool, code));
  };

  const typeChips = useMemo(() => {
    const list = [...COMMON_TYPES];
    if (typeFilter && !list.includes(typeFilter)) list.unshift(typeFilter);
    return list;
  }, [typeFilter]);

  return (
    <>
      <Card>
        <CardTitle>How it works</CardTitle>
        <Text style={styles.bodyText}>
          Every card is a real flight that is airborne at this moment, on the route it is
          actually flying. Tap <Text style={styles.bodyStrong}>Send to SimBrief</Text> and
          SimBrief opens with the route, aircraft and flight number already filled in —
          generate the plan there, then come back to SimDeck and it arrives in your Brief
          tab from your SimBrief Pilot ID, like any other plan.
        </Text>
      </Card>

      <Card>
        <CardTitle>Aircraft type</CardTitle>
        <View style={styles.chipRow}>
          <Chip label="All types" active={typeFilter === null} onPress={() => onType(null)} />
          {typeChips.map((t) => (
            <Chip key={t} label={t} active={typeFilter === t} onPress={() => onType(t)} />
          ))}
        </View>
        <CardTitle>Airline</CardTitle>
        <View style={styles.chipRow}>
          <Chip label="All airlines" active={airlineFilter === null} onPress={() => onAirline(null)} />
          {airlineOptions.map((a) => (
            <Chip
              key={a.code}
              label={`${a.name ?? a.code} (${a.count})`}
              active={airlineFilter === a.code}
              onPress={() => onAirline(a.code)}
            />
          ))}
        </View>
        <View style={styles.btnGap}>
          <GhostButton
            title="Refresh live traffic"
            onPress={() => void loadPool(typeFilter, airlineFilter)}
          />
        </View>
      </Card>

      {error ? (
        <>
          <ErrorBox message={error} />
          <View style={styles.retryWrap}>
            <GhostButton
              title="Try again"
              onPress={() => void loadPool(typeFilter, airlineFilter)}
            />
          </View>
        </>
      ) : null}

      {pool ? (
        <Text style={styles.countLine}>
          {cards.length} flights · from {pool.length} airborne now
          {airlineFilter ? ` · ${AIRLINE_NAMES[airlineFilter] ?? airlineFilter} only` : ''}
          {typeFilter ? ` · ${typeFilter} only` : ''} · updated {timeAgo(poolAt)}
        </Text>
      ) : null}

      {loadingPool ? (
        <Card>
          <View style={styles.loadingRow}>
            <ActivityIndicator color={colors.amber} />
            <Text style={styles.bodyText}>Loading live traffic…</Text>
          </View>
        </Card>
      ) : null}

      {!loadingPool && pool && pool.length === 0 && !error ? (
        <EmptyState
          title="Nothing airborne matched"
          body="The live network returned no airline flights for this selection right now. Try a different aircraft type, or refresh in a few minutes — traffic changes constantly."
        />
      ) : null}

      {cards.map((card) => (
        <FlightCard
          key={`${card.flight.callsign}|${card.route.origin}|${card.route.destination}`}
          card={card}
        />
      ))}

      {!loadingPool && pool && loadingCards ? (
        <Card>
          <View style={styles.loadingRow}>
            <ActivityIndicator color={colors.amber} />
            <Text style={styles.bodyText}>Resolving routes…</Text>
          </View>
        </Card>
      ) : null}

      {!loadingPool && pool && !loadingCards && cards.length === 0 && !error && filtered.length > 0 ? (
        <EmptyState
          title="No routes resolved in this batch"
          body="Routes come from a community schedule database, and not every airborne flight is in it. Show more to keep looking through the flights in the air right now."
        />
      ) : null}

      {!loadingPool && pool && !exhausted && filtered.length > 0 ? (
        <GhostButton
          title={loadingCards ? 'Resolving routes…' : 'Show more flights'}
          onPress={() => void loadMore(filtered)}
        />
      ) : null}

      {!loadingPool && pool && exhausted && cards.length > 0 ? (
        <Text style={styles.endNote}>
          That&apos;s every matching flight with a known route right now. Refresh for the
          latest traffic.
        </Text>
      ) : null}

    </>
  );
}

/* ------------------------------------------------------------------ */
/* Departing soon — the ground board                                   */
/* ------------------------------------------------------------------ */

function DepartingCard({ card, airport }: { card: RouteCardData; airport: string }) {
  const { flight, route } = card;
  const airline = route.airlineName ?? AIRLINE_NAMES[flight.airlineCode] ?? flight.airlineCode;
  const routeCities =
    route.originCity && route.destinationCity
      ? `${route.originCity} → ${route.destinationCity}`
      : undefined;
  return (
    <Card>
      <View style={styles.flightHeader}>
        <Text style={styles.flightCallsign}>{flight.callsign}</Text>
        <Text style={styles.groundChip}>● ON THE GROUND</Text>
      </View>
      <Text style={styles.airlineLine}>
        {airline} · {flight.aircraftType}
        {flight.registration ? ` · ${flight.registration}` : ''}
      </Text>
      <Text style={styles.routeCodes}>
        {route.origin} → {route.destination}
      </Text>
      {routeCities ? <Text style={styles.routeCities}>{routeCities}</Text> : null}
      <View style={styles.rowsGap}>
        <DataRow label="Status" value={`On the ground at ${airport} now`} accent />
        <DataRow label="Scheduled departure" value="Not published" />
        <DataRow
          label="Distance"
          value={card.distanceNm != null ? `${fmtInt(card.distanceNm)} nm` : '—'}
        />
        <DataRow
          label="Est. block time"
          value={card.estBlockMin != null ? `~${fmtDuration(card.estBlockMin * 60)} (estimate)` : '—'}
        />
      </View>
      <View style={styles.btnGap}>
        <PrimaryButton
          title="Send to SimBrief"
          onPress={() => void Linking.openURL(simbriefDispatchUrl(flight, route))}
        />
      </View>
    </Card>
  );
}

function DepartingBoard() {
  const { settings } = useApp();
  const [input, setInput] = useState(settings.homeAirport || 'KJFK');
  const [airport, setAirport] = useState<AirportInfo | null>(null);
  const [pool, setPool] = useState<FinderFlight[] | null>(null);
  const [poolAt, setPoolAt] = useState(0);
  const [loadingPool, setLoadingPool] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [typeFilter, setTypeFilter] = useState<string | null>(null);
  const [airlineFilter, setAirlineFilter] = useState<string | null>(null);
  const [cards, setCards] = useState<RouteCardData[]>([]);
  const [loadingCards, setLoadingCards] = useState(false);
  const [exhausted, setExhausted] = useState(false);

  const cursorRef = useRef(0);
  const genRef = useRef(0);
  const loadingRef = useRef(false);
  const seededRef = useRef(false);

  const filtered = useMemo(() => {
    if (!pool) return [];
    return pool.filter(
      (f) =>
        (!typeFilter || f.aircraftType === typeFilter) &&
        (!airlineFilter || f.airlineCode === airlineFilter),
    );
  }, [pool, typeFilter, airlineFilter]);

  const typeOptions = useMemo(() => {
    if (!pool) return COMMON_TYPES;
    const present = new Set(pool.map((f) => f.aircraftType));
    const list = COMMON_TYPES.filter((t) => present.has(t));
    for (const t of present) if (!list.includes(t)) list.push(t);
    return list;
  }, [pool]);

  const airlineOptions = useMemo(() => {
    if (!pool) return [];
    const counts = new Map<string, number>();
    for (const f of pool) counts.set(f.airlineCode, (counts.get(f.airlineCode) ?? 0) + 1);
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([code, count]) => ({ code, count, name: AIRLINE_NAMES[code] }));
  }, [pool]);

  /** Resolve routes for the next batch of `list` and append cards.
   *  Flights whose known route starts at this airport sort first. */
  const loadMore = async (list: FinderFlight[], here: string) => {
    if (loadingRef.current) return;
    const gen = genRef.current;
    if (cursorRef.current >= list.length) {
      setExhausted(true);
      return;
    }
    loadingRef.current = true;
    setLoadingCards(true);
    const added: RouteCardData[] = [];
    let lookups = 0;
    try {
      while (added.length < PAGE_CARDS && lookups < MAX_LOOKUPS_PER_BATCH) {
        const chunk = list.slice(cursorRef.current, cursorRef.current + 10);
        if (chunk.length === 0) break;
        cursorRef.current += chunk.length;
        lookups += chunk.length;
        const routes = await Promise.all(chunk.map((f) => fetchRoute(f.callsign)));
        if (genRef.current !== gen) return;
        chunk.forEach((f, i) => {
          const route = routes[i];
          if (!route) return;
          const distanceNm =
            route.originLat != null &&
            route.originLon != null &&
            route.destinationLat != null &&
            route.destinationLon != null
              ? haversineNm(route.originLat, route.originLon, route.destinationLat, route.destinationLon)
              : undefined;
          added.push({
            flight: f,
            route,
            distanceNm,
            estBlockMin: distanceNm != null ? estimateBlockMin(distanceNm, f.aircraftType) : undefined,
          });
        });
      }
    } finally {
      loadingRef.current = false;
      if (genRef.current === gen) {
        added.sort((a, b) => {
          const am = a.route.origin === here ? 0 : 1;
          const bm = b.route.origin === here ? 0 : 1;
          return am - bm;
        });
        setCards((prev) => {
          const key = (c: RouteCardData) => `${c.flight.callsign}|${c.route.origin}|${c.route.destination}`;
          const seen = new Set(prev.map(key));
          return [...prev, ...added.filter((c) => !seen.has(key(c)))];
        });
        setExhausted(cursorRef.current >= list.length);
        setLoadingCards(false);
      }
    }
  };

  const loadAirport = async (icaoInput: string) => {
    const icao = icaoInput.trim().toUpperCase();
    if (!/^[A-Z0-9]{3,4}$/.test(icao)) {
      setError('Enter an airport ICAO code, e.g. KJFK or EGLL.');
      return;
    }
    genRef.current += 1;
    setLoadingPool(true);
    setError(null);
    setPool(null);
    setCards([]);
    setExhausted(false);
    cursorRef.current = 0;
    try {
      const info = await fetchAirportInfo(icao);
      if (!info) {
        setAirport(null);
        setError(
          `Couldn't find ${icao}. Check the ICAO code — the airport lookup covers airports with a NOAA weather station, plus all major fields.`,
        );
        return;
      }
      setAirport(info);
      const flights = await fetchGroundFlights(info);
      setPool(flights);
      setPoolAt(Date.now());
      void loadMore(
        flights.filter(
          (f) =>
            (!typeFilter || f.aircraftType === typeFilter) &&
            (!airlineFilter || f.airlineCode === airlineFilter),
        ),
        info.icao,
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not load the ground board.');
    } finally {
      setLoadingPool(false);
    }
  };

  // First visit: load the board for the default airport automatically.
  useEffect(() => {
    if (seededRef.current) return;
    seededRef.current = true;
    void loadAirport(settings.homeAirport || 'KJFK');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onFilter = (type: string | null, airline: string | null) => {
    if (!pool || !airport) return;
    genRef.current += 1;
    setTypeFilter(type);
    setAirlineFilter(airline);
    cursorRef.current = 0;
    setCards([]);
    setExhausted(false);
    void loadMore(
      pool.filter(
        (f) => (!type || f.aircraftType === type) && (!airline || f.airlineCode === airline),
      ),
      airport.icao,
    );
  };

  return (
    <>
      <Card>
        <CardTitle>Read this board honestly</CardTitle>
        <Text style={styles.bodyText}>
          Real departure boards run on airline schedule feeds that aren&apos;t free for
          apps to use — so instead of inventing times, this board shows aircraft that are{' '}
          <Text style={styles.bodyStrong}>physically on the ground at the airport right
          now</Text>, with the routes they&apos;re known to fly. They&apos;re likely to
          leave soon, but no departure time is published for them here, so none is shown.
        </Text>
      </Card>

      <Card>
        <Field
          label="Airport ICAO"
          value={input}
          onChangeText={setInput}
          placeholder="KJFK"
          autoCapitalize="characters"
        />
        <View style={styles.chipRow}>
          {POPULAR_AIRPORTS.map((apt) => (
            <Chip
              key={apt}
              label={apt}
              active={airport?.icao === apt}
              onPress={() => {
                setInput(apt);
                void loadAirport(apt);
              }}
            />
          ))}
        </View>
        <PrimaryButton
          title="Show ground board"
          onPress={() => void loadAirport(input)}
          loading={loadingPool}
        />
      </Card>

      {error ? (
        <>
          <ErrorBox message={error} />
          {airport ? (
            <View style={styles.retryWrap}>
              <GhostButton title="Try again" onPress={() => void loadAirport(airport.icao)} />
            </View>
          ) : null}
        </>
      ) : null}

      {airport && pool ? (
        <Text style={styles.countLine}>
          {cards.length} flights · from {pool.length} on the ground at {airport.icao}
          {airport.name ? ` — ${airport.name}` : ''} · updated {timeAgo(poolAt)}
        </Text>
      ) : null}

      {loadingPool ? (
        <Card>
          <View style={styles.loadingRow}>
            <ActivityIndicator color={colors.amber} />
            <Text style={styles.bodyText}>Reading the ramp…</Text>
          </View>
        </Card>
      ) : null}

      {pool && pool.length > 0 ? (
        <Card>
          <CardTitle>Aircraft type</CardTitle>
          <View style={styles.chipRow}>
            <Chip label="All types" active={typeFilter === null} onPress={() => onFilter(null, airlineFilter)} />
            {typeOptions.map((t) => (
              <Chip key={t} label={t} active={typeFilter === t} onPress={() => onFilter(t, airlineFilter)} />
            ))}
          </View>
          <CardTitle>Airline</CardTitle>
          <View style={styles.chipRow}>
            <Chip label="All airlines" active={airlineFilter === null} onPress={() => onFilter(typeFilter, null)} />
            {airlineOptions.map((a) => (
              <Chip
                key={a.code}
                label={`${a.name ?? a.code} (${a.count})`}
                active={airlineFilter === a.code}
                onPress={() => onFilter(typeFilter, a.code)}
              />
            ))}
          </View>
          <View style={styles.btnGap}>
            <GhostButton
              title="Refresh ground board"
              onPress={() => airport && void loadAirport(airport.icao)}
            />
          </View>
        </Card>
      ) : null}

      {!loadingPool && pool && pool.length === 0 && !error ? (
        <EmptyState
          title="Ramp is quiet"
          body="No airliners are showing on the ground at this airport on the live ADS-B network right now — coverage varies by airport and hour. Try another airport, or check back in a bit."
        />
      ) : null}

      {airport
        ? cards.map((card) => (
            <DepartingCard
              key={`${card.flight.callsign}|${card.route.origin}|${card.route.destination}`}
              card={card}
              airport={airport.icao}
            />
          ))
        : null}

      {!loadingPool && pool && loadingCards ? (
        <Card>
          <View style={styles.loadingRow}>
            <ActivityIndicator color={colors.amber} />
            <Text style={styles.bodyText}>Resolving routes…</Text>
          </View>
        </Card>
      ) : null}

      {!loadingPool && pool && !loadingCards && cards.length === 0 && !error && filtered.length > 0 ? (
        <EmptyState
          title="No routes resolved in this batch"
          body="Routes come from a community schedule database, and not every aircraft on the ramp is in it. Show more to keep looking through the aircraft on the ground."
        />
      ) : null}

      {!loadingPool && pool && airport && !exhausted && filtered.length > 0 ? (
        <GhostButton
          title={loadingCards ? 'Resolving routes…' : 'Show more flights'}
          onPress={() => void loadMore(filtered, airport.icao)}
        />
      ) : null}

      {!loadingPool && pool && exhausted && cards.length > 0 ? (
        <Text style={styles.endNote}>
          That&apos;s every aircraft on the ground here with a known route. Refresh for
          the latest ramp picture.
        </Text>
      ) : null}
    </>
  );
}

/* ------------------------------------------------------------------ */

export default function RouteFinderScreen() {
  const [mode, setMode] = useState<'airborne' | 'departing'>('airborne');
  return (
    <Screen bottomPad={40}>
      <BackHeader />
      <ScreenTitle
        title="Route Finder"
        subtitle="Real flights to re-fly — airborne now, or on the ground and leaving soon"
      />
      <View style={styles.modeSwitch}>
        <Segmented
          options={[
            { value: 'airborne' as const, label: 'Airborne now' },
            { value: 'departing' as const, label: 'Departing soon' },
          ]}
          value={mode}
          onChange={setMode}
        />
      </View>
      {mode === 'airborne' ? <AirborneBoard /> : <DepartingBoard />}
      <Text style={styles.footer}>
        Live traffic: adsb.lol community ADS-B network · Routes: adsbdb community database.
        {'\n'}Simulator use only — not for real-world flight.
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  bodyText: { color: colors.textDim, fontSize: fontSize.small, lineHeight: 21 },
  bodyStrong: { color: colors.text, fontWeight: '700' },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginBottom: spacing.lg },
  chip: {
    backgroundColor: colors.inset,
    borderColor: colors.cardBorder,
    borderWidth: 1,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
  },
  chipActive: { borderColor: colors.amber, backgroundColor: colors.bgRaised },
  chipText: { color: colors.textDim, fontSize: fontSize.small, fontWeight: '600' },
  chipTextActive: { color: colors.amber, fontWeight: '700' },
  countLine: { color: colors.textDim, fontSize: fontSize.small, fontWeight: '600', marginBottom: spacing.lg },
  flightHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  flightCallsign: { color: colors.text, fontSize: fontSize.large, fontWeight: '800' },
  liveChip: { color: colors.green, fontSize: fontSize.caption, fontWeight: '800', letterSpacing: 1 },
  groundChip: { color: colors.amber, fontSize: fontSize.caption, fontWeight: '800', letterSpacing: 1 },
  modeSwitch: { marginBottom: spacing.lg },
  airlineLine: { color: colors.textDim, fontSize: fontSize.small, marginBottom: spacing.sm },
  routeCodes: { color: colors.text, fontSize: fontSize.large, fontWeight: '800', letterSpacing: 0.5 },
  routeCities: { color: colors.cyan, fontSize: fontSize.small, fontWeight: '600', marginTop: 2 },
  rowsGap: { marginTop: spacing.md },
  btnGap: { marginTop: spacing.md },
  retryWrap: { marginBottom: spacing.lg },
  loadingRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  endNote: { color: colors.textFaint, fontSize: fontSize.caption, lineHeight: 17, marginTop: spacing.md },
  footer: {
    color: colors.textFaint,
    fontSize: fontSize.caption,
    lineHeight: 17,
    marginTop: spacing.xl,
    textAlign: 'center',
  },
});
