import * as WebBrowser from 'expo-web-browser';
import React, { useEffect, useRef, useState } from 'react';
import { Linking, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import {
  Card,
  CardTitle,
  EmptyState,
  ErrorBox,
  Field,
  GhostButton,
  PrimaryButton,
  Screen,
  ScreenTitle,
  BackHeader,
} from '../../src/components/ui';
import { useApp } from '../../src/context/AppContext';
import { Ionicons } from '@expo/vector-icons';
import { searchAirports } from '../../src/data/airports';
import { chartPdfUrl, fetchCharts, groupCharts } from '../../src/lib/charts';
import { getJSON, Keys, setJSON } from '../../src/lib/storage';
import type { AirportCharts } from '../../src/lib/types';
import { colors, fontSize, radius, spacing } from '../../src/theme';

interface ChartsCache {
  query: string;
  charts: AirportCharts;
}

async function openPdf(url: string) {
  if (Platform.OS === 'web') {
    await Linking.openURL(url);
  } else {
    await WebBrowser.openBrowserAsync(url);
  }
}

export default function ChartsScreen() {
  const { settings, briefing } = useApp();
  const [query, setQuery] = useState('');
  const [charts, setCharts] = useState<AirportCharts | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const seeded = useRef(false);

  useEffect(() => {
    (async () => {
      const saved = await getJSON<ChartsCache | null>(Keys.chartsCache, null);
      if (saved) {
        setCharts(saved.charts);
        setQuery(saved.query);
      } else if (!seeded.current) {
        setQuery(briefing?.origin ?? settings.homeAirport);
      }
      setFavorites(await getJSON<string[]>(Keys.favoriteAirports, []));
      seeded.current = true;
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const chips = Array.from(
    new Set(
      [briefing?.origin, briefing?.destination, settings.homeAirport, ...favorites].filter(
        (x): x is string => !!x,
      ),
    ),
  );

  const onFetch = async (aptArg?: string) => {
    const apt = (aptArg ?? query).trim().toUpperCase();
    if (aptArg) setQuery(aptArg);
    if (!apt) {
      setError('Enter a US airport ICAO code, e.g. KJFK.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const result = await fetchCharts(apt);
      setCharts(result);
      await setJSON(Keys.chartsCache, { query: apt, charts: result } satisfies ChartsCache);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong fetching charts.');
    } finally {
      setLoading(false);
    }
  };

  const suggestions = query.trim().length >= 2 ? searchAirports(query, 6) : [];
  const toggleFavorite = (icao: string) => {
    const next = favorites.includes(icao)
      ? favorites.filter((f) => f !== icao)
      : [...favorites, icao];
    setFavorites(next);
    void setJSON(Keys.favoriteAirports, next);
  };

  return (
    <Screen bottomPad={40}>
      <BackHeader />
      <ScreenTitle title="Charts" subtitle="Free FAA charts (d-TPP) — official PDFs" />

      <Card>
        <Field
          label="Airport — search city, name or code"
          value={query}
          onChangeText={setQuery}
          placeholder="KJFK"
          autoCapitalize="characters"
        />
        {suggestions.length > 0 ? (
          <View style={styles.suggestBox}>
            {suggestions.map((a) => (
              <Pressable
                key={a.icao}
                style={({ pressed }) => [styles.suggestRow, pressed && styles.chartRowPressed]}
                onPress={() => void onFetch(a.icao)}>
                <Text style={styles.suggestCode}>{a.icao}</Text>
                <Text style={styles.suggestName} numberOfLines={1}>
                  {a.name} · {a.city}
                </Text>
              </Pressable>
            ))}
          </View>
        ) : null}
        {chips.length > 0 ? (
          <View style={styles.chipRow}>
            {chips.map((c) => (
              <Pressable
                key={c}
                style={({ pressed }) => [styles.chip, pressed && styles.chipPressed]}
                onPress={() => void onFetch(c)}>
                <Text style={styles.chipText}>{c}</Text>
              </Pressable>
            ))}
          </View>
        ) : null}
        <PrimaryButton title="Fetch charts" onPress={() => void onFetch()} loading={loading} />
      </Card>

      {error ? <ErrorBox message={error} /> : null}

      {charts ? (
        <>
          <Card>
            <View style={styles.airportHead}>
              <Text style={styles.airportName}>
                {charts.airport.icao} — {charts.airport.name}
              </Text>
              <Pressable
                onPress={() => toggleFavorite(charts.airport.icao)}
                accessibilityLabel="Toggle favorite airport"
                style={styles.starBtn}>
                <Ionicons
                  name={favorites.includes(charts.airport.icao) ? 'star' : 'star-outline'}
                  size={24}
                  color={colors.amber}
                />
              </Pressable>
            </View>
            <Text style={styles.cycleNote}>
              FAA d-TPP cycle {charts.cycle} · {charts.charts.length} charts · Tap a chart to open
              the official FAA PDF.
            </Text>
          </Card>

          {groupCharts(charts).map((group) => (
            <Card key={group.code}>
              <CardTitle>
                {group.title} ({group.items.length})
              </CardTitle>
              {group.items.map((item) => (
                <Pressable
                  key={item.pdf + item.name}
                  style={({ pressed }) => [styles.chartRow, pressed && styles.chartRowPressed]}
                  onPress={() => void openPdf(chartPdfUrl(charts, item))}>
                  <Text style={styles.chartName}>{item.name}</Text>
                  <Text style={styles.chartOpen}>PDF ›</Text>
                </Pressable>
              ))}
            </Card>
          ))}
        </>
      ) : !error ? (
        <EmptyState
          title="No charts loaded"
          body="Enter a US airport code to get its airport diagram, instrument approaches, SIDs and STARs — the official FAA publications, free. Charts cover US FAA airports only; non-US airports won't be found."
        />
      ) : null}

      {charts ? (
        <GhostButton title="Clear" danger onPress={() => setCharts(null)} />
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginBottom: spacing.md },
  chip: {
    backgroundColor: colors.inset,
    borderColor: colors.cardBorder,
    borderWidth: 1,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
  },
  chipPressed: { opacity: 0.7 },
  chipText: { color: colors.cyan, fontSize: fontSize.small, fontWeight: '700' },
  airportName: { color: colors.text, fontSize: fontSize.large, fontWeight: '800' },
  cycleNote: { color: colors.textFaint, fontSize: fontSize.caption, marginTop: 4, lineHeight: 17 },
  chartRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomColor: colors.cardBorder,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: spacing.md,
  },
  chartRowPressed: { opacity: 0.65 },
  chartName: { color: colors.text, fontSize: fontSize.small, fontWeight: '600', flexShrink: 1 },
  chartOpen: { color: colors.amber, fontSize: fontSize.small, fontWeight: '700' },
  suggestBox: { backgroundColor: colors.inset, borderColor: colors.cardBorder, borderWidth: 1, borderRadius: radius.md, marginBottom: spacing.md, overflow: 'hidden' },
  suggestRow: { flexDirection: 'row', gap: spacing.md, padding: spacing.md, alignItems: 'center' },
  suggestCode: { color: colors.cyan, fontWeight: '800', fontSize: fontSize.small, minWidth: 52 },
  suggestName: { color: colors.text, fontSize: fontSize.small, flexShrink: 1 },
  airportHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.md },
  starBtn: { padding: spacing.xs },
});
