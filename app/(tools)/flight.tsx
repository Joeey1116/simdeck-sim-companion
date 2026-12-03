import { useFocusEffect, useLocalSearchParams } from 'expo-router';
import React, { useCallback, useRef, useState } from 'react';
import { Linking, StyleSheet, Text, View } from 'react-native';
import {
  BackHeader,
  Card,
  CardTitle,
  DataRow,
  EmptyState,
  ErrorBox,
  GhostButton,
  Screen,
  ScreenTitle,
} from '../../src/components/ui';
import { fmtAltitude, fmtInt, timeAgo } from '../../src/lib/format';
import {
  fetchFlightRoute,
  fetchRealFlight,
  iataFormOf,
  mapUrl,
  normalizeCallsign,
  trackerLinks,
} from '../../src/lib/tracker';
import type { FlightRouteInfo } from '../../src/lib/tracker';
import type { TrackedFlight } from '../../src/lib/types';
import { colors, fontSize, spacing } from '../../src/theme';

/**
 * Flight detail — everything SimDeck honestly knows about one real
 * flight on a single page: the route it flies (adsbdb) and, when the
 * flight is inside ground-receiver coverage, its live ADS-B position
 * (adsb.lol, refreshed every 30 s). When it isn't visible — mid-ocean
 * is the usual case — the page says so and hands off to FlightAware's
 * free public flight page instead of inventing a position.
 */

function posText(lat: number, lon: number): string {
  const la = `${Math.abs(lat).toFixed(4)}° ${lat >= 0 ? 'N' : 'S'}`;
  const lo = `${Math.abs(lon).toFixed(4)}° ${lon >= 0 ? 'E' : 'W'}`;
  return `${la}, ${lo}`;
}

function airportLine(iata?: string, airport?: string, city?: string, icao?: string): string {
  const place = [airport, city].filter(Boolean).join(', ');
  const codes = [iata, icao].filter(Boolean).join(' · ');
  return [place, codes ? `(${codes})` : ''].filter(Boolean).join(' ') || '—';
}

export default function FlightDetailScreen() {
  const params = useLocalSearchParams<{ cs?: string }>();
  const cs = normalizeCallsign(params.cs ?? '');
  const [flight, setFlight] = useState<TrackedFlight | null>(null);
  const [route, setRoute] = useState<FlightRouteInfo | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'notfound'>('loading');
  const [error, setError] = useState<string | null>(null);
  const routeTried = useRef(false);

  const load = useCallback(
    async (initial: boolean) => {
      if (!cs) return;
      try {
        const f = await fetchRealFlight(cs);
        if (f) setFlight(f);
        else if (initial) setFlight(null);
        if (!routeTried.current) {
          routeTried.current = true;
          const r = await fetchFlightRoute(cs).catch(() => null);
          if (r) setRoute(r);
          setStatus(f || r ? 'ready' : 'notfound');
        } else if (f) {
          setStatus('ready');
        }
        if (initial) setError(null);
      } catch (e) {
        if (initial) setError(e instanceof Error ? e.message : 'Tracking failed.');
      }
    },
    [cs],
  );

  useFocusEffect(
    useCallback(() => {
      void load(true);
      const iv = setInterval(() => void load(false), 30_000);
      return () => clearInterval(iv);
    }, [load]),
  );

  const title = route?.callsign ?? flight?.callsign ?? cs;
  const links = trackerLinks(
    flight?.callsign ?? route?.callsign ?? cs,
    route?.callsignIata ?? iataFormOf(cs),
  );

  return (
    <Screen>
      <BackHeader label="Tracker" />
      <ScreenTitle title={title || 'Flight'} subtitle="Route + live position, refreshed every 30 seconds" />

      {error ? <ErrorBox message={error} /> : null}

      {status === 'loading' && !flight && !route ? (
        <EmptyState title="Looking it up…" body="Checking the live ADS-B network and the route database." />
      ) : null}

      {status === 'notfound' ? (
        <EmptyState
          title="Flight not found"
          body="That flight number isn't on the live ADS-B network and isn't in the route database — check the flight number and try again. Nothing is shown that we can't verify."
        />
      ) : null}

      {route ? (
        <Card>
          <CardTitle>Route</CardTitle>
          {route.airline ? <DataRow label="Airline" value={route.airline} /> : null}
          <DataRow
            label="From"
            value={airportLine(route.originIata, route.originAirport, route.originName, route.originIcao)}
          />
          <DataRow
            label="To"
            value={airportLine(
              route.destinationIata,
              route.destinationAirport,
              route.destinationName,
              route.destinationIcao,
            )}
            accent
          />
        </Card>
      ) : null}

      {flight ? (
        <Card>
          <View style={styles.headerRow}>
            <CardTitle>Live position</CardTitle>
            <Text style={styles.liveChip}>{flight.onGround ? 'ON GROUND' : '● LIVE'}</Text>
          </View>
          <DataRow
            label="Aircraft"
            value={[flight.aircraftType, flight.registration].filter(Boolean).join(' · ') || '—'}
          />
          <DataRow label="Position" value={posText(flight.latitude, flight.longitude)} />
          <DataRow
            label="Altitude"
            value={flight.onGround ? 'On ground' : fmtAltitude(flight.altitudeFt)}
            accent
          />
          <DataRow
            label="Ground speed"
            value={flight.groundSpeedKt != null ? `${fmtInt(flight.groundSpeedKt)} kt` : '—'}
          />
          <DataRow
            label="Heading"
            value={flight.headingDeg != null ? `${String(Math.round(flight.headingDeg)).padStart(3, '0')}°` : '—'}
          />
          {flight.verticalRateFpm != null ? (
            <DataRow
              label="Vertical speed"
              value={`${flight.verticalRateFpm > 0 ? '+' : ''}${fmtInt(flight.verticalRateFpm)} fpm`}
            />
          ) : null}
          {flight.squawk ? <DataRow label="Squawk" value={flight.squawk} /> : null}
          <Text style={styles.note}>
            Last updated {new Date(flight.fetchedAt).toISOString().slice(11, 19)}Z ({timeAgo(flight.fetchedAt)}).
            Auto-refreshes every 30 seconds.
          </Text>
          <View style={styles.btn}>
            <GhostButton
              title="View on map"
              onPress={() => void Linking.openURL(mapUrl(flight.latitude, flight.longitude))}
            />
          </View>
        </Card>
      ) : status === 'ready' && route ? (
        <Card>
          <CardTitle>Live position</CardTitle>
          <Text style={styles.note}>
            Not visible on the free ADS-B network right now — over the ocean there are no ground
            receivers, and satellite tracking is paid data we don't use. Nothing is faked: if this
            flight is airborne, it will appear here when it's back in coverage. Still checking
            every 30 seconds.
          </Text>
        </Card>
      ) : null}

      {status === 'ready' ? (
        <Card>
          <CardTitle>Track elsewhere</CardTitle>
          <Text style={styles.note}>
            These sites track with satellite and fused data — live maps, departure and arrival
            times, and delays, free on their pages.
          </Text>
          {links.map((l) => (
            <View key={l.label} style={styles.btn}>
              <GhostButton title={l.label} onPress={() => void Linking.openURL(l.url)} />
            </View>
          ))}
        </Card>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  liveChip: {
    color: colors.cyan,
    fontSize: fontSize.small,
    fontWeight: '700',
  },
  note: {
    color: colors.textDim,
    fontSize: fontSize.small,
    lineHeight: 20,
    marginTop: spacing.sm,
  },
  btn: {
    marginTop: spacing.md,
  },
});
