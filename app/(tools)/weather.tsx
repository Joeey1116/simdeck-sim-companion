import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  Card,
  CardTitle,
  CategoryBadge,
  EmptyState,
  ErrorBox,
  Field,
  PrimaryButton,
  RawText,
  Screen,
  ScreenTitle,
  BackHeader,
} from '../../src/components/ui';
import { SimBriefButtons } from '../../src/components/SimBriefButtons';
import { useApp } from '../../src/context/AppContext';
import { fmtZulu, timeAgo } from '../../src/lib/format';
import { getJSON, Keys, setJSON } from '../../src/lib/storage';
import type { WeatherCache } from '../../src/lib/types';
import {
  fetchWeather,
  metarSummaryLines,
  normalizeIds,
  tafGroupSummary,
} from '../../src/lib/weather';
import { colors, fontSize, spacing } from '../../src/theme';

export default function WeatherScreen() {
  const { settings, briefing } = useApp();
  const [query, setQuery] = useState('');
  const [cache, setCache] = useState<WeatherCache | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const seeded = useRef(false);

  useEffect(() => {
    (async () => {
      const saved = await getJSON<WeatherCache | null>(Keys.weatherCache, null);
      if (saved) {
        setCache(saved);
        setQuery(saved.query);
      } else if (!seeded.current) {
        const defaults = briefing
          ? `${briefing.origin}, ${briefing.destination}`
          : settings.homeAirport;
        setQuery(defaults);
      }
      seeded.current = true;
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onFetch = async () => {
    const ids = normalizeIds(query);
    if (ids.length === 0) {
      setError('Enter at least one ICAO code, e.g. KJFK or KJFK, KBOS.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const results = await fetchWeather(ids);
      const next: WeatherCache = { query: ids.join(', '), fetchedAt: Date.now(), results };
      setCache(next);
      await setJSON(Keys.weatherCache, next);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong fetching weather.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen bottomPad={40}>
      <BackHeader />
      <ScreenTitle title="Weather" subtitle="Live METAR & TAF — NOAA Aviation Weather Center" />
      <SimBriefButtons onSync={(b) => setQuery(`${b.origin}, ${b.destination}`)} send={{ orig: query.split(",")[0]?.trim() || undefined, type: briefing?.aircraftType }} />

      <Card>
        <Field
          label="Airport ICAO codes (comma separated)"
          value={query}
          onChangeText={setQuery}
          placeholder="KJFK, KBOS"
          autoCapitalize="characters"
        />
        <PrimaryButton title="Fetch weather" onPress={onFetch} loading={loading} />
      </Card>

      {error ? <ErrorBox message={error} /> : null}

      {cache ? (
        <Text style={styles.fetchedNote}>Last fetched {timeAgo(cache.fetchedAt)}</Text>
      ) : null}

      {cache?.results.map((station) => (
        <Card key={station.icaoId}>
          <View style={styles.stationHeader}>
            <View>
              <Text style={styles.stationCode}>{station.icaoId}</Text>
              {station.metar?.name || station.taf?.name ? (
                <Text style={styles.stationName}>{station.metar?.name ?? station.taf?.name}</Text>
              ) : null}
            </View>
            <CategoryBadge category={station.metar?.fltCat} />
          </View>

          {station.error ? <Text style={styles.stationError}>{station.error}</Text> : null}

          {station.metar ? (
            <View style={styles.section}>
              <CardTitle>METAR — observed {fmtZulu(station.metar.obsTime)}</CardTitle>
              {metarSummaryLines(station.metar).map((line) => (
                <Text key={line} style={styles.summaryLine}>
                  {line}
                </Text>
              ))}
              <View style={styles.rawGap}>
                <RawText text={station.metar.rawOb} />
              </View>
            </View>
          ) : null}

          {station.taf ? (
            <View style={styles.section}>
              <CardTitle>
                TAF — valid {fmtZulu(station.taf.validFrom)} to {fmtZulu(station.taf.validTo)}
              </CardTitle>
              {station.taf.groups.slice(0, 6).map((g, i) => (
                <Text key={i} style={styles.summaryLine}>
                  <Text style={styles.groupWhen}>
                    {g.change ? `${g.change} ` : ''}
                    {fmtZulu(g.timeFrom)}–{fmtZulu(g.timeTo)}:{' '}
                  </Text>
                  {tafGroupSummary(g)}
                </Text>
              ))}
              <View style={styles.rawGap}>
                <RawText text={station.taf.rawTAF} />
              </View>
            </View>
          ) : null}
        </Card>
      ))}

      {!cache && !error ? (
        <EmptyState
          title="No weather loaded"
          body="Enter one or more ICAO codes and fetch. Reports come from the free NOAA Aviation Weather Center — no account or key needed. Results are cached on this device."
        />
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  fetchedNote: { color: colors.textFaint, fontSize: fontSize.caption, marginBottom: spacing.md },
  stationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  stationCode: { color: colors.text, fontSize: fontSize.large, fontWeight: '800' },
  stationName: { color: colors.textDim, fontSize: fontSize.caption, marginTop: 1 },
  stationError: { color: '#FFB4AB', fontSize: fontSize.small, lineHeight: 20 },
  section: { marginTop: spacing.md },
  summaryLine: { color: colors.text, fontSize: fontSize.small, lineHeight: 21, marginBottom: 2 },
  groupWhen: { color: colors.amber, fontWeight: '700' },
  rawGap: { marginTop: spacing.sm },
});
