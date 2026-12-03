import { router, useFocusEffect } from 'expo-router';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Linking, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import {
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
import { fmtAltitude, fmtClock, fmtInt, timeAgo } from '../../src/lib/format';
import {
  completeTrackedEntry,
  coordsFor,
  discardTrackedEntry,
  interpolate,
  loadSession,
  saveSession,
  startTrackedEntry,
  updateTrackedEntry,
} from '../../src/lib/flightlog';
import { fetchSimLinkState, normalizeBridgeAddress } from '../../src/lib/simlink';
import {
  fetchFlightRoute,
  fetchRealFlight,
  fetchVatsimFlight,
  mapUrl,
  normalizeCallsign,
  trackerLinks,
} from '../../src/lib/tracker';
import type { FlightRouteInfo } from '../../src/lib/tracker';
import type { SimLinkState, SimPhase, SimSession, TrackedFlight, VatsimFlight } from '../../src/lib/types';
import { colors, fontSize, radius, spacing } from '../../src/theme';

/* ------------------------------------------------------------------ */

function ProgressBar({ ratio }: { ratio: number }) {
  const pct = Math.round(Math.min(1, Math.max(0, ratio)) * 100);
  return (
    <View style={styles.progressTrack}>
      <View style={[styles.progressFill, { width: `${pct}%` }]} />
    </View>
  );
}

function updatedLabel(ms: number): string {
  return `Last updated ${new Date(ms).toISOString().slice(11, 19)}Z (${timeAgo(ms)})`;
}

function posText(lat: number, lon: number): string {
  const la = `${Math.abs(lat).toFixed(4)}° ${lat >= 0 ? 'N' : 'S'}`;
  const lo = `${Math.abs(lon).toFixed(4)}° ${lon >= 0 ? 'E' : 'W'}`;
  return `${la}, ${lo}`;
}

/* ------------------------------------------------------------------ */
/* Real flight (ADS-B)                                                 */
/* ------------------------------------------------------------------ */

function RealTracker() {
  const [input, setInput] = useState('');
  const [flight, setFlight] = useState<TrackedFlight | null>(null);
  const [route, setRoute] = useState<FlightRouteInfo | null>(null);
  const routeRef = useRef<FlightRouteInfo | null>(null);
  const [status, setStatus] = useState<'idle' | 'loading' | 'found' | 'route' | 'notfound'>('idle');
  const [error, setError] = useState<string | null>(null);
  const [tracking, setTracking] = useState<string | null>(null); // callsign being auto-refreshed

  const doFetch = useCallback(async (cs: string, initial: boolean) => {
    try {
      const f = await fetchRealFlight(cs);
      if (f) {
        setFlight(f);
        setStatus('found');
        setError(null);
        routeRef.current = null;
        setRoute(null);
      } else if (initial) {
        setFlight(null);
        // Not on the live network — check whether the flight exists
        // and what route it flies (e.g. mid-ocean, out of coverage).
        const r = await fetchFlightRoute(cs).catch(() => null);
        routeRef.current = r;
        setRoute(r);
        setStatus(r ? 'route' : 'notfound');
      } else if (!routeRef.current) {
        setStatus('notfound');
      }
      // A refresh miss while a route is on screen keeps the route —
      // the flight may re-enter coverage on a later poll.
    } catch (e) {
      if (initial) setError(e instanceof Error ? e.message : 'Tracking failed.');
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      if (!tracking) return;
      const iv = setInterval(() => void doFetch(tracking, false), 30_000);
      return () => clearInterval(iv);
    }, [tracking, doFetch]),
  );

  const onTrack = async () => {
    const cs = normalizeCallsign(input);
    if (!cs) {
      setError('Enter a flight number or callsign, e.g. DL415.');
      return;
    }
    setStatus('loading');
    setError(null);
    setTracking(null);
    await doFetch(cs, true);
    setTracking(cs);
  };

  return (
    <>
      <Card>
        <Field
          label="Flight number / callsign"
          value={input}
          onChangeText={setInput}
          placeholder="DL415, LY012, UAL123…"
          autoCapitalize="characters"
        />
        <PrimaryButton title="Track flight" onPress={() => void onTrack()} loading={status === 'loading'} />
        <Text style={styles.sourceNote}>
          Live positions from the adsb.lol community ADS-B network. Auto-refreshes every 30
          seconds while you stay on this tab.
        </Text>
      </Card>

      {error ? <ErrorBox message={error} /> : null}

      {status === 'notfound' ? (
        <EmptyState
          title="Not airborne right now"
          body="That flight isn't showing on the live ADS-B network at the moment — it may not have departed yet, may already have landed, or may be outside receiver coverage. Nothing is faked: when it's airborne, it will appear here."
        />
      ) : null}

      {status === 'route' && route ? (
        <Card>
          <View style={styles.flightHeader}>
            <Text style={styles.flightCallsign}>{route.callsign}</Text>
            <Text style={styles.liveChip}>NO LIVE POSITION</Text>
          </View>
          {route.airline ? <DataRow label="Airline" value={route.airline} /> : null}
          <DataRow
            label="Route"
            value={[route.originIata, route.originName, '→', route.destinationIata, route.destinationName]
              .filter(Boolean)
              .join(' ')}
            accent
          />
          <Text style={styles.updatedNote}>
            This flight is real, but it's not visible on the free ADS-B network right now —
            over the ocean there are no ground receivers, and satellite tracking is paid data
            we don't use. Nothing is faked: it will appear here live when it's back in
            coverage, and we're still checking every 30 seconds.
          </Text>
          <View style={styles.mapBtn}>
            <GhostButton
              title="Flight details"
              onPress={() => router.push({ pathname: '/flight', params: { cs: route.callsign } })}
            />
          </View>
          {trackerLinks(route.callsign, route.callsignIata).map((l) => (
            <View key={l.label} style={styles.mapBtn}>
              <GhostButton title={`View on ${l.label}`} onPress={() => void Linking.openURL(l.url)} />
            </View>
          ))}
        </Card>
      ) : null}

      {flight ? (
        <Card>
          <View style={styles.flightHeader}>
            <Text style={styles.flightCallsign}>{flight.callsign}</Text>
            <Text style={styles.liveChip}>{flight.onGround ? 'ON GROUND' : '● LIVE'}</Text>
          </View>
          <DataRow label="Aircraft" value={[flight.aircraftType, flight.registration].filter(Boolean).join(' · ') || '—'} />
          <DataRow label="Position" value={posText(flight.latitude, flight.longitude)} />
          <DataRow label="Altitude" value={flight.onGround ? 'On ground' : fmtAltitude(flight.altitudeFt)} accent />
          <DataRow label="Ground speed" value={flight.groundSpeedKt != null ? `${fmtInt(flight.groundSpeedKt)} kt` : '—'} />
          <DataRow label="Heading" value={flight.headingDeg != null ? `${String(Math.round(flight.headingDeg)).padStart(3, '0')}°` : '—'} />
          {flight.verticalRateFpm != null ? (
            <DataRow
              label="Vertical speed"
              value={`${flight.verticalRateFpm > 0 ? '+' : ''}${fmtInt(flight.verticalRateFpm)} fpm`}
            />
          ) : null}
          {flight.squawk ? <DataRow label="Squawk" value={flight.squawk} /> : null}
          <Text style={styles.updatedNote}>{updatedLabel(flight.fetchedAt)}</Text>
          <View style={styles.mapBtn}>
            <GhostButton title="View on map" onPress={() => void Linking.openURL(mapUrl(flight.latitude, flight.longitude))} />
          </View>
          <View style={styles.mapBtn}>
            <GhostButton
              title="Flight details"
              onPress={() => router.push({ pathname: '/flight', params: { cs: flight.callsign } })}
            />
          </View>
        </Card>
      ) : null}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* VATSIM                                                              */
/* ------------------------------------------------------------------ */

function VatsimTracker() {
  const { briefing } = useApp();
  const [input, setInput] = useState('');
  const [flight, setFlight] = useState<VatsimFlight | null>(null);
  const [status, setStatus] = useState<'idle' | 'loading' | 'found' | 'notfound'>('idle');
  const [error, setError] = useState<string | null>(null);
  const [tracking, setTracking] = useState<string | null>(null);
  const seeded = useRef(false);
  // Auto-log state for the tracked VATSIM flight: an entry is created
  // the first time the flight is seen AIRBORNE (groundspeed ≥ 50 kt —
  // the feed has no on-ground flag) and completed when the flight
  // lands (seen slow again) or disappears from the feed. A flight that
  // never gets airborne is never logged.
  const vatLog = useRef<{ sessionId: string; airborneSince: number; completed: boolean } | null>(null);

  useEffect(() => {
    void (async () => {
      if (seeded.current || !briefing) return;
      seeded.current = true;
      const cs = [briefing.airline, briefing.flightNumber].filter(Boolean).join('') || briefing.flightNumber || '';
      if (cs) setInput(cs);
    })();
  }, [briefing]);

  const doFetch = useCallback(async (cs: string, initial: boolean) => {
    try {
      const f = await fetchVatsimFlight(cs);
      if (f) {
        setFlight(f);
        setStatus('found');
        setError(null);
        const airborne = f.groundSpeedKt >= 50;
        const log = vatLog.current;
        if (airborne && !log) {
          const sessionId = `vatsim-${cs}-${Date.now()}`;
          vatLog.current = { sessionId, airborneSince: Date.now(), completed: false };
          await startTrackedEntry({
            sessionId,
            source: 'vatsim',
            origin: f.departure ?? '????',
            destination: f.arrival ?? '????',
            aircraft: f.aircraft ?? '—',
            startedAtMs: Date.now(),
          });
        } else if (airborne && log && !log.completed) {
          // Route/type sometimes arrive a poll after the flight appears.
          await updateTrackedEntry(log.sessionId, {
            origin: f.departure ?? '????',
            destination: f.arrival ?? '????',
            aircraft: f.aircraft ?? '—',
          });
        } else if (!airborne && log && !log.completed && f.groundSpeedKt < 10) {
          // Back on the ground after being airborne — flight's done.
          log.completed = true;
          await completeTrackedEntry(
            log.sessionId,
            Math.max(1, Math.round((Date.now() - log.airborneSince) / 60000)),
          );
        }
      } else {
        if (initial) setFlight(null);
        setStatus('notfound');
        const log = vatLog.current;
        if (!initial && log && !log.completed) {
          // Disappeared from the feed after being airborne (landed and
          // disconnected, or closed the sim) — complete the entry with
          // the tracked duration.
          log.completed = true;
          await completeTrackedEntry(
            log.sessionId,
            Math.max(1, Math.round((Date.now() - log.airborneSince) / 60000)),
          );
        }
      }
    } catch (e) {
      if (initial) setError(e instanceof Error ? e.message : 'VATSIM lookup failed.');
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      if (!tracking) return;
      const iv = setInterval(() => void doFetch(tracking, false), 30_000);
      return () => clearInterval(iv);
    }, [tracking, doFetch]),
  );

  const onTrack = async () => {
    const cs = normalizeCallsign(input);
    if (!cs) {
      setError('Enter your VATSIM callsign.');
      return;
    }
    // Switching callsigns: close out any uncompleted auto-log entry
    // from the previous flight first.
    const prev = vatLog.current;
    if (prev && !prev.completed) {
      prev.completed = true;
      await completeTrackedEntry(
        prev.sessionId,
        Math.max(1, Math.round((Date.now() - prev.airborneSince) / 60000)),
      );
    }
    vatLog.current = null;
    setStatus('loading');
    setError(null);
    setTracking(null);
    await doFetch(cs, true);
    setTracking(cs);
  };

  return (
    <>
      <Card>
        <CardTitle>VATSIM — live network</CardTitle>
        <Field
          label="Your VATSIM callsign"
          value={input}
          onChangeText={setInput}
          placeholder="ASA1247"
          autoCapitalize="characters"
        />
        <PrimaryButton title="Find me on VATSIM" onPress={() => void onTrack()} loading={status === 'loading'} />
        <Text style={styles.sourceNote}>
          Connect to VATSIM in your sim first, then enter the callsign you filed. Auto-refreshes
          every 30 seconds while you stay here.
        </Text>
      </Card>

      {error ? <ErrorBox message={error} /> : null}

      {status === 'notfound' ? (
        <EmptyState
          title="Not connected to VATSIM right now"
          body="That callsign isn't on the VATSIM network at the moment. Connect in your sim with the same callsign and try again — if you're not online, there's nothing to show, and the app won't pretend otherwise."
        />
      ) : null}

      {flight ? (
        <Card>
          <View style={styles.flightHeader}>
            <Text style={styles.flightCallsign}>{flight.callsign}</Text>
            <Text style={styles.liveChip}>● LIVE</Text>
          </View>
          {flight.departure || flight.arrival ? (
            <Text style={styles.routeLine}>
              {flight.departure ?? '????'} → {flight.arrival ?? '????'}
              {flight.aircraft ? ` · ${flight.aircraft}` : ''}
            </Text>
          ) : null}
          <DataRow label="Position" value={posText(flight.latitude, flight.longitude)} />
          <DataRow label="Altitude" value={fmtAltitude(flight.altitudeFt)} accent />
          <DataRow label="Ground speed" value={`${fmtInt(flight.groundSpeedKt)} kt`} />
          <DataRow label="Heading" value={`${String(Math.round(flight.headingDeg)).padStart(3, '0')}°`} />
          {flight.cruiseAltitude ? <DataRow label="Filed cruise" value={flight.cruiseAltitude} /> : null}
          {flight.progress != null ? (
            <View style={styles.progressWrap}>
              <View style={styles.progressHead}>
                <Text style={styles.progressLabel}>Progress (filed time)</Text>
                <Text style={styles.progressPct}>{Math.round(flight.progress * 100)}%</Text>
              </View>
              <ProgressBar ratio={flight.progress} />
            </View>
          ) : null}
          <Text style={styles.updatedNote}>{updatedLabel(flight.fetchedAt)}</Text>
          <Text style={styles.updatedNote}>
            Once you&apos;re airborne, this flight auto-logs to your Flight Log (In progress) and
            completes when you land or disconnect.
          </Text>
          <View style={styles.mapBtn}>
            <GhostButton title="View on map" onPress={() => void Linking.openURL(mapUrl(flight.latitude, flight.longitude))} />
          </View>
        </Card>
      ) : null}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Offline session                                                     */
/* ------------------------------------------------------------------ */

const PHASES: { id: SimPhase; label: string }[] = [
  { id: 'preflight', label: 'Preflight' },
  { id: 'departed', label: 'Departed' },
  { id: 'cruise', label: 'Cruise' },
  { id: 'descending', label: 'Descending' },
  { id: 'landed', label: 'Landed' },
];

function SessionTracker() {
  const { briefing } = useApp();
  const [session, setSession] = useState<SimSession | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  const [mOrigin, setMOrigin] = useState('');
  const [mDest, setMDest] = useState('');
  const [mAircraft, setMAircraft] = useState('');
  const [mPlanned, setMPlanned] = useState('');
  const [showSave, setShowSave] = useState(false);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const s = await loadSession();
      if (s) {
        // Make sure the auto-log entry exists (it is created at start;
        // this also adopts sessions persisted before auto-log existed).
        const logSessionId = s.logSessionId ?? `session-${s.startedAt}`;
        if (!s.logSessionId) {
          const adopted = { ...s, logSessionId };
          setSession(adopted);
          await saveSession(adopted);
        } else {
          setSession(s);
        }
        await startTrackedEntry({
          sessionId: logSessionId,
          source: 'session',
          origin: s.origin,
          destination: s.destination,
          aircraft: s.aircraft,
          startedAtMs: s.startedAt,
        });
      }
      setLoaded(true);
    })();
  }, []);

  useFocusEffect(
    useCallback(() => {
      const iv = setInterval(() => setNow(Date.now()), 1000);
      return () => clearInterval(iv);
    }, []),
  );

  const startSession = async (s: SimSession) => {
    // Auto-log: the flight appears in the Log as In progress the
    // moment the session starts, and completes in place at End Flight.
    const withLog: SimSession = { ...s, logSessionId: `session-${s.startedAt}` };
    setSession(withLog);
    setShowSave(false);
    setSavedMsg(null);
    await saveSession(withLog);
    await startTrackedEntry({
      sessionId: withLog.logSessionId!,
      source: 'session',
      origin: withLog.origin,
      destination: withLog.destination,
      aircraft: withLog.aircraft,
      startedAtMs: withLog.startedAt,
    });
  };

  const startFromBriefing = () => {
    if (!briefing) return;
    void startSession({
      origin: briefing.origin,
      destination: briefing.destination,
      aircraft: briefing.aircraftType,
      originLat: briefing.originLat,
      originLon: briefing.originLon,
      destLat: briefing.destinationLat,
      destLon: briefing.destinationLon,
      plannedBlockSec: briefing.blockSec,
      startedAt: Date.now(),
      phase: 'preflight',
    });
  };

  const startManual = () => {
    const o = mOrigin.trim().toUpperCase();
    const d = mDest.trim().toUpperCase();
    if (o.length < 3 || d.length < 3) {
      setError('Enter departure and arrival airport codes.');
      return;
    }
    setError(null);
    const oc = coordsFor(o);
    const dc = coordsFor(d);
    const plannedMin = parseInt(mPlanned || '0', 10) || 0;
    void startSession({
      origin: o,
      destination: d,
      aircraft: mAircraft.trim().toUpperCase() || '—',
      originLat: oc?.lat,
      originLon: oc?.lon,
      destLat: dc?.lat,
      destLon: dc?.lon,
      plannedBlockSec: plannedMin > 0 ? plannedMin * 60 : undefined,
      startedAt: Date.now(),
      phase: 'preflight',
    });
  };

  const setPhase = (phase: SimPhase) => {
    if (!session) return;
    const next = { ...session, phase };
    setSession(next);
    void saveSession(next);
  };

  const endAndSave = async () => {
    if (!session) return;
    const blockMinutes = Math.max(1, Math.round((Date.now() - session.startedAt) / 60000));
    // Completes the SAME in-progress entry created at start — no
    // duplicate. If the user deleted that entry in the Log, the
    // tombstone keeps it gone.
    if (session.logSessionId) {
      await completeTrackedEntry(session.logSessionId, blockMinutes);
    }
    setSession(null);
    setShowSave(false);
    setSavedMsg(`Flight completed in your Flight Log — ${session.origin} → ${session.destination}, block ${Math.floor(blockMinutes / 60)}:${String(blockMinutes % 60).padStart(2, '0')}.`);
    await saveSession(null);
  };

  const discard = async () => {
    if (session?.logSessionId) {
      await discardTrackedEntry(session.logSessionId);
    }
    setSession(null);
    setShowSave(false);
    await saveSession(null);
  };

  if (!loaded) return null;

  if (!session) {
    return (
      <>
        {savedMsg ? (
          <Card>
            <Text style={styles.savedText}>{savedMsg}</Text>
          </Card>
        ) : null}
        {briefing ? (
          <Card>
            <CardTitle>Start from your briefing</CardTitle>
            <Text style={styles.bodyText}>
              {briefing.origin} → {briefing.destination} · {briefing.aircraftType}
              {briefing.blockSec ? ` · planned block ${fmtClock(briefing.blockSec * 1000)}` : ''}
            </Text>
            <View style={styles.btnGap}>
              <PrimaryButton title="Start flight" onPress={startFromBriefing} />
            </View>
          </Card>
        ) : null}
        <Card>
          <CardTitle>Start manually</CardTitle>
          <View style={styles.twoCol}>
            <View style={styles.col}>
              <Field label="Departure" value={mOrigin} onChangeText={setMOrigin} placeholder="KJFK" />
            </View>
            <View style={styles.col}>
              <Field label="Arrival" value={mDest} onChangeText={setMDest} placeholder="KFLL" />
            </View>
          </View>
          <Field label="Aircraft" value={mAircraft} onChangeText={setMAircraft} placeholder="B738" />
          <Field
            label="Planned block (minutes, optional)"
            value={mPlanned}
            onChangeText={(t) => setMPlanned(t.replace(/[^\d]/g, '').slice(0, 4))}
            placeholder="155"
            keyboardType="number-pad"
            autoCapitalize="none"
          />
          <PrimaryButton title="Start flight" onPress={startManual} />
        </Card>
        {error ? <ErrorBox message={error} /> : null}
        <EmptyState
          title="How the session tracker works"
          body="Start a flight here, then fly it in your sim. The timer runs against the planned block time, you tap off each phase as you reach it, and the position shown is an ESTIMATE along the route — this path has no live telemetry. Your session is saved on the device, so leaving the tab doesn't lose it. Starting a flight also adds it to your Flight Log as In progress; ending the flight completes the entry automatically."
        />
      </>
    );
  }

  const elapsedMs = Math.max(0, now - session.startedAt);
  const plannedMs = session.plannedBlockSec ? session.plannedBlockSec * 1000 : undefined;
  const ratio = plannedMs ? Math.min(1, elapsedMs / plannedMs) : undefined;
  const estPos =
    ratio != null &&
    session.originLat != null &&
    session.originLon != null &&
    session.destLat != null &&
    session.destLon != null
      ? interpolate(session.originLat, session.originLon, session.destLat, session.destLon, ratio)
      : null;

  return (
    <>
      <Card>
        <View style={styles.flightHeader}>
          <Text style={styles.flightCallsign}>
            {session.origin} → {session.destination}
          </Text>
          <Text style={styles.liveChip}>SESSION</Text>
        </View>
        <Text style={styles.routeLine}>{session.aircraft}</Text>
        <DataRow label="Elapsed" value={fmtClock(elapsedMs)} accent />
        {plannedMs ? <DataRow label="Planned block" value={fmtClock(plannedMs)} /> : null}
        {ratio != null ? (
          <View style={styles.progressWrap}>
            <View style={styles.progressHead}>
              <Text style={styles.progressLabel}>Progress (time)</Text>
              <Text style={styles.progressPct}>{Math.round(ratio * 100)}%</Text>
            </View>
            <ProgressBar ratio={ratio} />
          </View>
        ) : null}
        {estPos ? (
          <>
            <DataRow label="Est. position" value={posText(estPos.lat, estPos.lon)} />
            <Text style={styles.estNote}>
              ESTIMATED position — interpolated along the great-circle route from elapsed time.
              Not live telemetry.
            </Text>
          </>
        ) : (
          <Text style={styles.estNote}>
            No position estimate for this session (needs a planned block time and known airport
            coordinates).
          </Text>
        )}
      </Card>

      <Card>
        <CardTitle>Flight phase — tap as you fly</CardTitle>
        <View style={styles.phaseRow}>
          {PHASES.map((p) => {
            const active = session.phase === p.id;
            return (
              <Pressable
                key={p.id}
                onPress={() => setPhase(p.id)}
                style={[styles.phaseChip, active && styles.phaseChipActive]}>
                <Text style={[styles.phaseText, active && styles.phaseTextActive]}>{p.label}</Text>
              </Pressable>
            );
          })}
        </View>
        <Text style={[styles.bodyText, styles.btnGap]}>
          This flight is auto-logging — it already shows in your Flight Log as In progress and
          completes there when you end the flight.
        </Text>
        {!showSave ? (
          <View style={styles.btnGap}>
            <GhostButton title="End flight" danger onPress={() => setShowSave(true)} />
          </View>
        ) : (
          <View style={styles.btnGap}>
            <Text style={styles.bodyText}>
              End this flight? Its log entry completes with the elapsed session time (
              {fmtClock(elapsedMs)}) as block time.
            </Text>
            <View style={styles.btnGap}>
              <PrimaryButton title="End flight & complete log" onPress={() => void endAndSave()} />
            </View>
            <View style={styles.btnGap}>
              <GhostButton title="Discard session" danger onPress={() => void discard()} />
            </View>
          </View>
        )}
      </Card>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Sim Link (PC bridge)                                                */
/* ------------------------------------------------------------------ */

interface LinkSession {
  startedAt: number;
  takeoffAt?: number;
  landedAt?: number;
  /** Auto-log entry key — created at takeoff, completed at landing. */
  logSessionId?: string;
}

function SimLinkTracker() {
  const { settings, briefing } = useApp();
  const address = normalizeBridgeAddress(settings.simBridgeAddress);
  const isWebHttps =
    Platform.OS === 'web' &&
    typeof window !== 'undefined' &&
    window.location?.protocol === 'https:';

  const [telemetry, setTelemetry] = useState<SimLinkState | null>(null);
  const [reachable, setReachable] = useState<boolean | null>(null);
  const [link, setLink] = useState<LinkSession | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const [savedMsg, setSavedMsg] = useState<string | null>(null);
  const linkRef = useRef<LinkSession | null>(null);
  useEffect(() => {
    linkRef.current = link;
  }, [link]);
  const briefingRef = useRef(briefing);
  useEffect(() => {
    briefingRef.current = briefing;
  }, [briefing]);

  useFocusEffect(
    useCallback(() => {
      const iv = setInterval(() => setNow(Date.now()), 1000);
      return () => clearInterval(iv);
    }, []),
  );

  useFocusEffect(
    useCallback(() => {
      if (isWebHttps || !address) return;
      let cancelled = false;
      let inFlight = false;
      const tick = async () => {
        if (inFlight) return;
        inFlight = true;
        try {
          const s = await fetchSimLinkState(address);
          if (cancelled) return;
          setReachable(true);
          setTelemetry(s);
          if (s.connected) {
            const cur = linkRef.current;
            if (!cur) {
              setLink({ startedAt: Date.now() });
            } else if (s.onGround === false && cur.takeoffAt == null) {
              // TAKEOFF — the auto-log entry is born here. Block time
              // will be the whole link session (connect → end); the
              // takeoff→landing span is stored separately as air time,
              // which is the distinction the telemetry supports
              // (on_ground transitions only — no off/on-block events).
              const takeoffAt = Date.now();
              const logSessionId = `simlink-${cur.startedAt}`;
              const b = briefingRef.current;
              setLink({ ...cur, takeoffAt, logSessionId });
              await startTrackedEntry({
                sessionId: logSessionId,
                source: 'simlink',
                origin: b?.origin ?? '----',
                destination: b?.destination ?? '----',
                aircraft: s.aircraft ?? b?.aircraftType ?? 'SIM',
                startedAtMs: cur.startedAt,
              });
            } else if (s.onGround === true && cur.takeoffAt != null && cur.landedAt == null) {
              // LANDING — complete the same entry in place.
              const landedAt = Date.now();
              setLink({ ...cur, landedAt });
              if (cur.logSessionId) {
                await completeTrackedEntry(
                  cur.logSessionId,
                  (landedAt - cur.startedAt) / 60000,
                  (landedAt - cur.takeoffAt) / 60000,
                );
              }
            }
          }
        } catch {
          if (!cancelled) setReachable(false);
        } finally {
          inFlight = false;
        }
      };
      void tick();
      const iv = setInterval(() => void tick(), 1500);
      return () => {
        cancelled = true;
        clearInterval(iv);
      };
    }, [address, isWebHttps]),
  );

  const phase = !telemetry?.connected
    ? 'Not connected'
    : link?.landedAt
      ? 'Landed — flight complete'
      : link?.takeoffAt
        ? 'Airborne'
        : 'On ground';

  /** Manual end: completes the auto-log entry if the flight took off;
      a session that never left the ground was never logged. */
  const endFlight = async () => {
    if (link?.logSessionId && link.takeoffAt != null && link.landedAt == null) {
      const end = Date.now();
      await completeTrackedEntry(
        link.logSessionId,
        (end - link.startedAt) / 60000,
        (end - link.takeoffAt) / 60000,
      );
      setSavedMsg('Flight completed in your Flight Log.');
    } else if (link?.landedAt) {
      setSavedMsg('Flight already completed in your Flight Log.');
    }
    setLink(null);
  };

  if (isWebHttps) {
    return (
      <Card>
        <CardTitle>Sim Link — native app</CardTitle>
        <Text style={styles.bodyText}>
          Sim Link talks to the bridge on your PC over your local network at{' '}
          {settings.simBridgeAddress || 'the address set in Settings'}. This web version is
          served over HTTPS, and browsers block calls from a secure page to a plain local-network
          address — so Sim Link can&apos;t connect from here.
        </Text>
        <Text style={[styles.bodyText, styles.btnGap]}>
          Use Sim Link in the SimDeck app on your phone (same Wi-Fi as the sim PC). Setup: run the
          bridge on your PC with the sim open, then enter the address it shows in Settings → Sim
          Link.
        </Text>
      </Card>
    );
  }

  return (
    <>
      {!address ? (
        <EmptyState
          title="No bridge address set"
          body="Run the SimDeck bridge on your sim PC (see the bridge folder in the project), then enter the address it shows — like 192.168.1.50:8950 — in Settings → Sim Link. Your phone and the PC must be on the same Wi-Fi."
        />
      ) : (
        <>
          <Card>
            <View style={styles.flightHeader}>
              <Text style={styles.flightCallsign}>Sim Link</Text>
              <Text style={styles.liveChip}>
                {telemetry?.connected ? '● CONNECTED' : reachable ? 'BRIDGE — NO SIM' : 'SEARCHING…'}
              </Text>
            </View>
            <DataRow label="Bridge" value={address} />
            <DataRow label="Phase" value={phase} accent />
            {link ? (
              <DataRow
                label="Session elapsed"
                value={fmtClock(Math.max(0, (link.landedAt ?? now) - link.startedAt))}
              />
            ) : null}
            {telemetry?.connected ? (
              <>
                <DataRow label="Aircraft" value={telemetry.aircraft ?? '—'} />
                {telemetry.latitude != null && telemetry.longitude != null ? (
                  <DataRow label="Position" value={posText(telemetry.latitude, telemetry.longitude)} />
                ) : null}
                <DataRow
                  label="Altitude"
                  value={telemetry.onGround ? 'On ground' : fmtAltitude(telemetry.altitudeFt)}
                  accent
                />
                <DataRow
                  label="Ground speed"
                  value={telemetry.groundSpeedKt != null ? `${fmtInt(telemetry.groundSpeedKt)} kt` : '—'}
                />
                <DataRow
                  label="Heading"
                  value={telemetry.headingDeg != null ? `${String(Math.round(telemetry.headingDeg)).padStart(3, '0')}°` : '—'}
                />
                <DataRow
                  label="Vertical speed"
                  value={
                    telemetry.verticalSpeedFpm != null
                      ? `${telemetry.verticalSpeedFpm > 0 ? '+' : ''}${fmtInt(telemetry.verticalSpeedFpm)} fpm`
                      : '—'
                  }
                />
                {telemetry.simTimeUtc ? <DataRow label="Sim time (UTC)" value={telemetry.simTimeUtc} /> : null}
                {telemetry.latitude != null && telemetry.longitude != null ? (
                  <View style={styles.mapBtn}>
                    <GhostButton
                      title="View on map"
                      onPress={() => void Linking.openURL(mapUrl(telemetry.latitude!, telemetry.longitude!))}
                    />
                  </View>
                ) : null}
              </>
            ) : null}
          </Card>

          {reachable === false || (reachable && !telemetry?.connected) ? (
            <Card>
              <CardTitle>{reachable === false ? 'Bridge not found' : 'Bridge found — waiting for the sim'}</CardTitle>
              <Text style={styles.bodyText}>
                1. On your sim PC, start Microsoft Flight Simulator (2020 or 2024) and load into a
                flight.{'\n'}
                2. Run the SimDeck bridge: python bridge.py — it prints the address to use.{'\n'}
                3. Allow the Windows firewall prompt the first time.{'\n'}
                4. Put your phone on the same Wi-Fi as the PC and check the address in Settings →
                Sim Link matches.{'\n'}
                This screen keeps retrying on its own — no need to tap anything.
              </Text>
            </Card>
          ) : null}

          {savedMsg ? (
            <Card>
              <Text style={styles.savedText}>{savedMsg}</Text>
            </Card>
          ) : null}

          {link && telemetry?.connected ? (
            <Card>
              <CardTitle>Flight</CardTitle>
              <Text style={styles.bodyText}>
                {link.landedAt
                  ? 'Landed — this flight was completed in your Flight Log automatically.'
                  : link.takeoffAt
                    ? 'Airborne — this flight is in your Flight Log as In progress. It completes automatically when you land, or end it here.'
                    : 'On the ground. Your flight enters the Flight Log automatically at takeoff and completes at landing — route comes from your loaded briefing.'}
              </Text>
              <View style={styles.btnGap}>
                <GhostButton
                  title={link.landedAt ? 'Clear session' : 'End flight'}
                  danger={!link.landedAt}
                  onPress={() => void endFlight()}
                />
              </View>
            </Card>
          ) : null}
        </>
      )}
    </>
  );
}

/* ------------------------------------------------------------------ */

type SimMode = 'vatsim' | 'session' | 'link';

export default function TrackerScreen() {
  const [mode, setMode] = useState<'real' | 'sim'>('real');
  const [simMode, setSimMode] = useState<SimMode>('vatsim');

  return (
    <Screen>
      <ScreenTitle title="Tracker" subtitle="Live flights — real world and your sim" />
      <View style={styles.modeSwitch}>
        <Segmented
          options={[
            { value: 'real' as const, label: 'Real Flight' },
            { value: 'sim' as const, label: 'My Sim Flight' },
          ]}
          value={mode}
          onChange={setMode}
        />
      </View>

      {mode === 'real' ? (
        <RealTracker />
      ) : (
        <>
          <View style={styles.modeSwitch}>
            <Segmented
              options={[
                { value: 'vatsim' as const, label: 'VATSIM' },
                { value: 'session' as const, label: 'Session' },
                { value: 'link' as const, label: 'Sim Link' },
              ]}
              value={simMode}
              onChange={setSimMode}
            />
          </View>
          {simMode === 'vatsim' ? (
            <VatsimTracker />
          ) : simMode === 'session' ? (
            <SessionTracker />
          ) : (
            <SimLinkTracker />
          )}
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  modeSwitch: { marginBottom: spacing.lg },
  sourceNote: { color: colors.textFaint, fontSize: fontSize.caption, lineHeight: 17, marginTop: spacing.md },
  flightHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.sm },
  flightCallsign: { color: colors.text, fontSize: fontSize.large, fontWeight: '800' },
  liveChip: { color: colors.green, fontSize: fontSize.caption, fontWeight: '800', letterSpacing: 1 },
  routeLine: { color: colors.textDim, fontSize: fontSize.small, marginBottom: spacing.sm },
  updatedNote: { color: colors.textFaint, fontSize: fontSize.caption, marginTop: spacing.md },
  mapBtn: { marginTop: spacing.md, alignItems: 'flex-start' },
  progressWrap: { marginTop: spacing.md },
  progressHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6 },
  progressLabel: { color: colors.textDim, fontSize: fontSize.small },
  progressPct: { color: colors.amber, fontSize: fontSize.small, fontWeight: '700' },
  progressTrack: {
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.bgRaised,
    borderColor: colors.cardBorder,
    borderWidth: 1,
    overflow: 'hidden',
  },
  progressFill: { height: '100%', backgroundColor: colors.amber },
  bodyText: { color: colors.textDim, fontSize: fontSize.small, lineHeight: 21 },
  btnGap: { marginTop: spacing.md },
  twoCol: { flexDirection: 'row', gap: spacing.md },
  col: { flex: 1 },
  estNote: { color: colors.textFaint, fontSize: fontSize.caption, lineHeight: 17, marginTop: spacing.sm },
  phaseRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  phaseChip: {
    backgroundColor: colors.inset,
    borderColor: colors.cardBorder,
    borderWidth: 1,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
  },
  phaseChipActive: { borderColor: colors.amber, backgroundColor: colors.bgRaised },
  phaseText: { color: colors.textDim, fontSize: fontSize.small, fontWeight: '600' },
  phaseTextActive: { color: colors.amber, fontWeight: '700' },
  savedText: { color: colors.green, fontSize: fontSize.small, fontWeight: '600', lineHeight: 20 },
});
