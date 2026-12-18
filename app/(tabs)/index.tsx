import { useRouter, type Href } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  Card,
  CardTitle,
  CategoryBadge,
  DataRow,
  EmptyState,
  Screen,
  ScreenTitle,
} from '../../src/components/ui';
import { useApp } from '../../src/context/AppContext';
import { fmtAltitude, fmtDuration, fmtWeight, fmtZulu, timeAgo } from '../../src/lib/format';
import type { StationWeather } from '../../src/lib/types';
import { ceilingOf, fetchWeather, visText, windText } from '../../src/lib/weather';
import { colors, fontSize, radius, spacing } from '../../src/theme';

function MetarSnapshot({ label, wx }: { label: string; wx?: StationWeather }) {
  const m = wx?.metar;
  return (
    <View style={styles.snapshot}>
      <View style={styles.snapshotHeader}>
        <Text style={styles.snapshotLabel}>{label}</Text>
        <CategoryBadge category={m?.fltCat} />
      </View>
      {m ? (
        <>
          <Text style={styles.snapshotLine}>
            {windText(m.wdir, m.wspd, m.wgst)} · vis {visText(m.visib)}
            {ceilingOf(m.clouds, m.vertVis) != null
              ? ` · ceiling ${ceilingOf(m.clouds, m.vertVis)?.toLocaleString()} ft`
              : ' · no ceiling'}
          </Text>
          <Text style={styles.snapshotRaw} numberOfLines={2}>
            {m.rawOb}
          </Text>
        </>
      ) : (
        <Text style={styles.snapshotLine}>No live report right now.</Text>
      )}
    </View>
  );
}

const QUICK_LINKS: { title: string; sub: string; href: string; icon: string }[] = [
  { title: 'Brief', sub: 'SimBrief plan', href: '/brief', icon: 'document-text-outline' },
  { title: 'Weather', sub: 'METAR & TAF', href: '/weather', icon: 'cloud-outline' },
  { title: 'Charts', sub: 'Worldwide charts', href: '/charts', icon: 'map-outline' },
  { title: 'Planner', sub: 'Time & fuel', href: '/planner', icon: 'compass-outline' },
  { title: 'Tracker', sub: 'Real + sim flights', href: '/tracker', icon: 'navigate-outline' },
  { title: 'Checklists', sub: 'Full checklists', href: '/checklists', icon: 'list-outline' },
  { title: 'Performance', sub: 'V-speeds', href: '/performance', icon: 'speedometer-outline' },
  { title: 'Scratchpad', sub: 'Notes & timers', href: '/scratchpad', icon: 'create-outline' },
  { title: 'Flight Log', sub: 'Your sim flights', href: '/log', icon: 'book-outline' },
  { title: 'Settings', sub: 'ID & defaults', href: '/settings', icon: 'settings-outline' },
];

export default function HomeScreen() {
  const { briefing } = useApp();
  const router = useRouter();
  const [wx, setWx] = useState<Record<string, StationWeather>>({});
  const [wxNote, setWxNote] = useState<string | null>(null);
  const fetchedFor = useRef<string>('');

  useEffect(() => {
    if (!briefing) return;
    const key = `${briefing.origin}-${briefing.destination}`;
    if (fetchedFor.current === key) return;
    fetchedFor.current = key;
    let cancelled = false;
    (async () => {
      try {
        const results = await fetchWeather([briefing.origin, briefing.destination]);
        if (cancelled) return;
        const map: Record<string, StationWeather> = {};
        for (const r of results) map[r.icaoId] = r;
        setWx(map);
        setWxNote(null);
      } catch {
        if (!cancelled) setWxNote('Live weather unavailable — check your connection.');
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [briefing]);

  const flightLabel = briefing
    ? [briefing.airline, briefing.flightNumber].filter(Boolean).join(' ') || 'Flight'
    : '';

  return (
    <Screen>
      <View style={styles.hero}>
        <View style={styles.heroTop}>
          <Ionicons name="airplane" size={22} color={colors.amber} />
          <Text style={styles.heroBrand}>SIMDECK</Text>
        </View>
        <Text style={styles.heroTitle}>Plan. Brief. Fly.</Text>
        <Text style={styles.heroSub}>Your flight-sim second screen — charts, weather, planning and tracking, free.</Text>
        <View style={styles.runway}>
          {[0,1,2,3,4,5,6,7].map((i) => (<View key={i} style={styles.runwayDash} />))}
        </View>
      </View>

      {briefing ? (
        <>
          <Card>
            <View style={styles.routeHeader}>
              <Text style={styles.flightLabel}>
                {flightLabel} · {briefing.aircraftType}
              </Text>
              {briefing.source === 'sample' ? (
                <View style={styles.sampleChip}>
                  <Text style={styles.sampleChipText}>SAMPLE</Text>
                </View>
              ) : null}
            </View>
            <View style={styles.routeRow}>
              <View style={styles.routeHalf}>
                <Text style={styles.routeCode} numberOfLines={1}>
                  {briefing.origin}
                </Text>
                <Text style={styles.routeName} numberOfLines={1} ellipsizeMode="tail">
                  {briefing.originName ?? ''}
                </Text>
              </View>
              <Text style={styles.routeArrow}>→</Text>
              <View style={[styles.routeHalf, styles.routeDest]}>
                <Text style={styles.routeCode} numberOfLines={1}>
                  {briefing.destination}
                </Text>
                <Text style={styles.routeName} numberOfLines={1} ellipsizeMode="tail">
                  {briefing.destinationName ?? ''}
                </Text>
              </View>
            </View>
            <DataRow label="Departure (ETD)" value={fmtZulu(briefing.estOut ?? briefing.schedOut)} />
            <DataRow label="Arrival (ETA)" value={fmtZulu(briefing.estIn ?? briefing.schedIn)} />
            <DataRow label="Block time" value={fmtDuration(briefing.blockSec)} />
            <DataRow label="Cruise" value={fmtAltitude(briefing.cruiseAltitudeFt)} accent />
            <DataRow label="Block fuel" value={fmtWeight(briefing.blockFuel, briefing.units)} />
            <Text style={styles.fetchedNote}>
              {briefing.source === 'sample'
                ? 'Sample briefing — load yours in the Brief tab.'
                : `Briefing fetched ${timeAgo(briefing.fetchedAt)}`}
            </Text>
          </Card>

          <Card>
            <CardTitle>Weather snapshot</CardTitle>
            <MetarSnapshot label={`${briefing.origin} — departure`} wx={wx[briefing.origin]} />
            <View style={styles.divider} />
            <MetarSnapshot label={`${briefing.destination} — arrival`} wx={wx[briefing.destination]} />
            {wxNote ? <Text style={styles.wxNote}>{wxNote}</Text> : null}
          </Card>
        </>
      ) : (
        <EmptyState
          title="No briefing loaded"
          body="Head to the Brief tab to pull your latest SimBrief flight plan, or load the bundled sample briefing (KSEA → KPDX, Boeing 737-800) to see everything working."
        />
      )}

      <Card>
        <CardTitle>Jump to</CardTitle>
        <View style={styles.linkGrid}>
          {QUICK_LINKS.map((link) => (
            <Pressable
              key={link.href}
              style={({ pressed }) => [styles.linkTile, pressed && styles.linkPressed]}
              onPress={() => router.push(link.href as Href)}>
              <Ionicons name={link.icon as never} size={24} color={colors.cyan} />
              <Text style={styles.linkTitle} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75}>{link.title}</Text>
              <Text style={styles.linkSub} numberOfLines={2}>{link.sub}</Text>
            </Pressable>
          ))}
        </View>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  routeHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.md },
  flightLabel: { color: colors.text, fontSize: fontSize.large, fontWeight: '700' },
  sampleChip: {
    backgroundColor: colors.amber,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  sampleChipText: { color: '#1A1206', fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  routeRow: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.md },
  // Each half flexes and may shrink (minWidth 0) so long airport names
  // truncate INSIDE their half instead of pushing the destination off
  // the card — the old unconstrained row overflowed a 393pt phone.
  routeHalf: { flex: 1, minWidth: 0 },
  routeCode: { color: colors.text, fontSize: 30, fontWeight: '800' },
  routeName: { color: colors.textDim, fontSize: fontSize.caption, marginTop: 2 },
  routeArrow: { color: colors.amber, fontSize: 24, fontWeight: '700', marginHorizontal: spacing.md },
  routeDest: { alignItems: 'flex-end' },
  fetchedNote: { color: colors.textFaint, fontSize: fontSize.caption, marginTop: spacing.sm },
  snapshot: { paddingVertical: spacing.xs },
  snapshotHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  snapshotLabel: { color: colors.text, fontSize: fontSize.small, fontWeight: '700' },
  snapshotLine: { color: colors.textDim, fontSize: fontSize.small, lineHeight: 20 },
  snapshotRaw: { color: colors.cyan, fontFamily: 'monospace', fontSize: 12, marginTop: 4 },
  divider: { height: 1, backgroundColor: colors.cardBorder, marginVertical: spacing.md },
  wxNote: { color: colors.textFaint, fontSize: fontSize.caption, marginTop: spacing.sm },
  hero: {
    backgroundColor: colors.bgRaised,
    borderColor: colors.cardBorder,
    borderWidth: 1,
    borderRadius: radius.xl,
    padding: spacing.xl,
    marginBottom: spacing.lg,
    overflow: 'hidden',
  },
  heroTop: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  heroBrand: { color: colors.amber, fontSize: fontSize.small, fontWeight: '800', letterSpacing: 3 },
  heroTitle: { color: colors.text, fontSize: 34, fontWeight: '800', letterSpacing: -0.5, marginTop: spacing.md },
  heroSub: { color: colors.textDim, fontSize: fontSize.small, lineHeight: 20, marginTop: 6 },
  runway: { flexDirection: 'row', gap: 10, marginTop: spacing.lg },
  runwayDash: { flex: 1, height: 4, borderRadius: 2, backgroundColor: colors.amber, opacity: 0.85 },
  linkGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  linkTile: {
    width: '30.5%',
    aspectRatio: 0.94,
    backgroundColor: colors.inset,
    borderColor: colors.cardBorder,
    borderWidth: 1,
    borderRadius: radius.xl,
    padding: spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  linkPressed: { opacity: 0.7 },
  linkTitle: { color: colors.text, fontSize: 13, fontWeight: '800', textAlign: 'center' },
  linkSub: { color: colors.textFaint, fontSize: 10.5, lineHeight: 13, textAlign: 'center' },
});
