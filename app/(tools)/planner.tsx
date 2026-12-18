import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useMemo, useState } from 'react';
import { Platform, Pressable, Share, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Line, Polyline, Text as SvgText } from 'react-native-svg';
import {
  BackHeader,
  Card,
  CardTitle,
  DataRow,
  EmptyState,
  Field,
  GhostButton,
  PrimaryButton,
  Screen,
  ScreenTitle,
} from '../../src/components/ui';
import { AIRPORTS, airportByIcao, searchAirports, type Airport } from '../../src/data/airports';
import { fmtInt } from '../../src/lib/format';
import { AircraftPicker } from '../../src/components/AircraftPicker';
import { aircraftByCode, type AircraftType } from '../../src/data/aircraft';
import { planFlight, planText, profileForAircraft, type SavedPlan } from '../../src/lib/planner';
import { getJSON, Keys, setJSON } from '../../src/lib/storage';
import { colors, fontSize, radius, spacing } from '../../src/theme';
import { SimBriefButtons } from '../../src/components/SimBriefButtons';

/**
 * Flight Planner — ported from the FamCharts v1 web platform (Dec 18,
 * 2026). Quick distance / block time / fuel planning with airport
 * search, a route map, saved plans and favorite airports. SimBrief
 * (Brief tab) remains the full OFP path; estimates here are labeled.
 */

function AirportPicker({
  label,
  value,
  onPick,
  favorites,
  onToggleFavorite,
}: {
  label: string;
  value: Airport;
  onPick: (a: Airport) => void;
  favorites: string[];
  onToggleFavorite: (icao: string) => void;
}) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const results = useMemo(() => searchAirports(query, 6), [query]);
  const fav = favorites.includes(value.icao);
  return (
    <View style={styles.picker}>
      <Field
        label={label}
        value={open ? query : `${value.icao} · ${value.city}`}
        onChangeText={(t) => {
          setQuery(t);
          setOpen(true);
        }}
        onFocus={() => {
          setQuery('');
          setOpen(true);
        }}
        placeholder="Search city, name or code"
        autoCapitalize="characters"
      />
      <Pressable
        style={styles.starBtn}
        onPress={() => onToggleFavorite(value.icao)}
        accessibilityLabel={fav ? `Remove ${value.icao} from favorites` : `Save ${value.icao} as favorite`}>
        <Ionicons name={fav ? 'star' : 'star-outline'} size={22} color={colors.amber} />
      </Pressable>
      {open ? (
        <View style={styles.results}>
          {results.map((a) => (
            <Pressable
              key={a.icao}
              style={({ pressed }) => [styles.resultRow, pressed && styles.pressed]}
              onPress={() => {
                onPick(a);
                setOpen(false);
              }}>
              <Text style={styles.resultCode}>{a.icao}</Text>
              <Text style={styles.resultName} numberOfLines={1}>
                {a.name} · {a.city}
              </Text>
            </Pressable>
          ))}
          {results.length === 0 ? (
            <Text style={styles.noResults}>No match in the built-in US airport list.</Text>
          ) : null}
        </View>
      ) : null}
    </View>
  );
}

/** Simple equirectangular route map (SVG) — no map SDK / native deps. */
function RouteMap({ from, to, gps }: { from: Airport; to: Airport; gps: { lat: number; lon: number } | null }) {
  const W = 640;
  const H = 300;
  const pts = [from, to, ...(gps ? [{ lat: gps.lat, lon: gps.lon }] : [])];
  const lats = pts.map((p) => p.lat);
  const lons = pts.map((p) => p.lon);
  const pad = 4;
  const minLat = Math.min(...lats) - pad;
  const maxLat = Math.max(...lats) + pad;
  const minLon = Math.min(...lons) - pad;
  const maxLon = Math.max(...lons) + pad;
  const x = (lon: number) => ((lon - minLon) / (maxLon - minLon || 1)) * W;
  const y = (lat: number) => H - ((lat - minLat) / (maxLat - minLat || 1)) * H;
  // Great-circle-ish arc: sample interpolated points with a latitude bulge.
  const arc: string[] = [];
  for (let i = 0; i <= 40; i++) {
    const t = i / 40;
    const lat = from.lat + (to.lat - from.lat) * t + Math.sin(t * Math.PI) * 2.2;
    const lon = from.lon + (to.lon - from.lon) * t;
    arc.push(`${x(lon)},${y(lat)}`);
  }
  const gridLons = Array.from({ length: 7 }, (_, i) => minLon + ((maxLon - minLon) * i) / 6);
  const gridLats = Array.from({ length: 5 }, (_, i) => minLat + ((maxLat - minLat) * i) / 4);
  return (
    <Svg width="100%" height={190} viewBox={`0 0 ${W} ${H}`}>
      {gridLons.map((lon) => (
        <Line key={`lon${lon}`} x1={x(lon)} y1={0} x2={x(lon)} y2={H} stroke={colors.cardBorder} strokeWidth={1} />
      ))}
      {gridLats.map((lat) => (
        <Line key={`lat${lat}`} x1={0} y1={y(lat)} x2={W} y2={y(lat)} stroke={colors.cardBorder} strokeWidth={1} />
      ))}
      {AIRPORTS.map((a) => (
        <Circle key={a.icao} cx={x(a.lon)} cy={y(a.lat)} r={2.4} fill={colors.textFaint} opacity={0.55} />
      ))}
      <Polyline points={arc.join(' ')} fill="none" stroke={colors.cyan} strokeWidth={3} strokeLinejoin="round" />
      <Circle cx={x(from.lon)} cy={y(from.lat)} r={7} fill={colors.amber} />
      <Circle cx={x(to.lon)} cy={y(to.lat)} r={7} fill={colors.green} />
      <SvgText x={x(from.lon) + 12} y={y(from.lat) - 10} fill={colors.text} fontSize={20} fontWeight="700">
        {from.iata}
      </SvgText>
      <SvgText x={x(to.lon) + 12} y={y(to.lat) - 10} fill={colors.text} fontSize={20} fontWeight="700">
        {to.iata}
      </SvgText>
      {gps ? <Circle cx={x(gps.lon)} cy={y(gps.lat)} r={6} fill={colors.magenta} /> : null}
    </Svg>
  );
}

export default function PlannerScreen() {
  const [from, setFrom] = useState<Airport>(AIRPORTS[0]);
  const [to, setTo] = useState<Airport>(airportByIcao('KLAX') ?? AIRPORTS[1]);
  const [aircraft, setAircraft] = useState<AircraftType>(aircraftByCode('B738')!);
  const [plans, setPlans] = useState<SavedPlan[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [gps, setGps] = useState<{ lat: number; lon: number } | null>(null);
  const [note, setNote] = useState<string | null>(null);

  useEffect(() => {
    void (async () => {
      setPlans(await getJSON<SavedPlan[]>(Keys.plannerPlans, []));
      setFavorites(await getJSON<string[]>(Keys.favoriteAirports, []));
    })();
  }, []);

  const profile = profileForAircraft(aircraft);
  const result = useMemo(() => planFlight(from, to, profile), [from, to, profile]);
  const block = `${Math.floor(result.blockMinutes / 60)}h ${String(result.blockMinutes % 60).padStart(2, '0')}m`;

  const toggleFavorite = (icao: string) => {
    const next = favorites.includes(icao)
      ? favorites.filter((f) => f !== icao)
      : [...favorites, icao];
    setFavorites(next);
    void setJSON(Keys.favoriteAirports, next);
  };

  const savePlan = () => {
    const plan: SavedPlan = {
      id: `${Date.now()}`,
      from: from.icao,
      to: to.icao,
      aircraftId: profile.id,
      distanceNm: Math.round(result.distanceNm),
      blockMinutes: result.blockMinutes,
      fuelKg: result.fuelKg,
      savedAt: Date.now(),
    };
    const next = [plan, ...plans].slice(0, 30);
    setPlans(next);
    void setJSON(Keys.plannerPlans, next);
    setNote(`Saved ${from.icao} → ${to.icao} on this device.`);
  };

  const sharePlan = async () => {
    const text = planText(from, to, profile, result);
    if (Platform.OS === 'web') {
      try {
        await navigator.clipboard.writeText(text);
        setNote('Flight plan copied — paste it anywhere.');
        return;
      } catch {
        /* fall through to share sheet */
      }
    }
    await Share.share({ message: text });
  };

  const locate = () => {
    if (Platform.OS !== 'web' || !navigator.geolocation) {
      setNote('Live GPS position is web-only for now; the route map still works everywhere.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => setGps({ lat: pos.coords.latitude, lon: pos.coords.longitude }),
      () => setNote('Could not get your location — check browser permission.'),
    );
  };

  return (
    <Screen bottomPad={40}>
      <BackHeader />
      <ScreenTitle title="Flight Planner" subtitle="Quick distance, time & fuel — free, no account" />
      <SimBriefButtons onSync={(b) => { const f = airportByIcao(b.origin); const t = airportByIcao(b.destination); if (f) setFrom(f); if (t) setTo(t); const ac = aircraftByCode(b.aircraftType); if (ac) setAircraft(ac); }} send={{ orig: from.icao, dest: to.icao, type: aircraft.code }} />

      <Card>
        <AirportPicker label="From" value={from} onPick={setFrom} favorites={favorites} onToggleFavorite={toggleFavorite} />
        <Pressable
          style={({ pressed }) => [styles.swapBtn, pressed && styles.pressed]}
          onPress={() => {
            setFrom(to);
            setTo(from);
          }}
          accessibilityLabel="Swap origin and destination">
          <Ionicons name="swap-vertical" size={20} color={colors.cyan} />
          <Text style={styles.swapText}>Swap</Text>
        </Pressable>
        <AirportPicker label="To" value={to} onPick={setTo} favorites={favorites} onToggleFavorite={toggleFavorite} />
        <AircraftPicker value={aircraft.code} onPick={setAircraft} />
      </Card>

      <Card>
        <CardTitle>
          {from.iata} → {to.iata} route
        </CardTitle>
        <RouteMap from={from} to={to} gps={gps} />
        <DataRow label="Distance" value={`${fmtInt(Math.round(result.distanceNm))} nm`} accent />
        <DataRow label="Est. block time" value={block} />
        <DataRow label="Est. fuel (incl. 45 min reserve)" value={`${fmtInt(result.fuelKg)} kg`} />
        <Text style={styles.finePrint}>
          Estimates only — always check your SimBrief OFP in the Brief tab before you fly.
        </Text>
        <PrimaryButton title="Save plan" onPress={savePlan} />
        <GhostButton title={Platform.OS === 'web' ? 'Copy flight plan' : 'Share flight plan'} onPress={() => void sharePlan()} />
        <GhostButton title="Show my GPS position" onPress={locate} />
        {note ? <Text style={styles.note}>{note}</Text> : null}
      </Card>

      {favorites.length > 0 ? (
        <Card>
          <CardTitle>Favorite airports</CardTitle>
          <View style={styles.chipRow}>
            {favorites.map((icao) => {
              const a = airportByIcao(icao);
              return (
                <Pressable
                  key={icao}
                  style={styles.chip}
                  onPress={() => a && setFrom(a)}>
                  <Text style={styles.chipText}>★ {icao}</Text>
                </Pressable>
              );
            })}
          </View>
          <Text style={styles.finePrint}>Tap a favorite to set it as your departure. Star airports in Charts too.</Text>
        </Card>
      ) : null}

      <Card>
        <CardTitle>Saved plans</CardTitle>
        {plans.length === 0 ? (
          <EmptyState title="No saved plans yet" body="Plan a flight above and tap Save plan — it stays on this device, no account needed." />
        ) : (
          plans.map((p) => (
            <Pressable
              key={p.id}
              style={({ pressed }) => [styles.planRow, pressed && styles.pressed]}
              onPress={() => {
                const f = airportByIcao(p.from);
                const t = airportByIcao(p.to);
                if (f) setFrom(f);
                if (t) setTo(t);
                const ac = aircraftByCode(p.aircraftId);
                if (ac) setAircraft(ac);
              }}>
              <Text style={styles.planRoute}>
                {p.from} → {p.to}
              </Text>
              <Text style={styles.planMeta}>
                {fmtInt(p.distanceNm)} nm · {Math.floor(p.blockMinutes / 60)}h{' '}
                {String(p.blockMinutes % 60).padStart(2, '0')}m · {fmtInt(p.fuelKg)} kg
              </Text>
            </Pressable>
          ))
        )}
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  picker: { position: 'relative', marginBottom: spacing.sm },
  starBtn: { position: 'absolute', right: spacing.sm, top: 26, padding: spacing.xs },
  results: {
    backgroundColor: colors.inset,
    borderColor: colors.cardBorder,
    borderWidth: 1,
    borderRadius: radius.md,
    marginBottom: spacing.md,
    overflow: 'hidden',
  },
  resultRow: { flexDirection: 'row', gap: spacing.md, padding: spacing.md, alignItems: 'center' },
  resultCode: { color: colors.cyan, fontWeight: '800', fontSize: fontSize.small, minWidth: 52 },
  resultName: { color: colors.text, fontSize: fontSize.small, flexShrink: 1 },
  noResults: { color: colors.textFaint, fontSize: fontSize.small, padding: spacing.md },
  swapBtn: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, alignSelf: 'center', paddingVertical: spacing.xs },
  swapText: { color: colors.cyan, fontSize: fontSize.small, fontWeight: '700' },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginBottom: spacing.md },
  chip: {
    backgroundColor: colors.inset,
    borderColor: colors.cardBorder,
    borderWidth: 1,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
  },
  chipActive: { borderColor: colors.amber, backgroundColor: colors.bgRaised },
  chipText: { color: colors.textDim, fontSize: fontSize.small, fontWeight: '700' },
  chipTextActive: { color: colors.amber },
  finePrint: { color: colors.textFaint, fontSize: fontSize.caption, lineHeight: 17, marginVertical: spacing.sm },
  note: { color: colors.green, fontSize: fontSize.small, fontWeight: '600', marginTop: spacing.sm },
  planRow: {
    paddingVertical: 10,
    borderBottomColor: colors.cardBorder,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  planRoute: { color: colors.text, fontSize: fontSize.body, fontWeight: '800' },
  planMeta: { color: colors.textDim, fontSize: fontSize.small, marginTop: 2 },
  pressed: { opacity: 0.65 },
});
