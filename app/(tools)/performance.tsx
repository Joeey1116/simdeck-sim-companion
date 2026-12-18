import React, { useEffect, useMemo, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import {
  Card,
  CardTitle,
  Screen,
  ScreenTitle,
  Segmented,
  SliderRow,
  BackHeader,
} from '../../src/components/ui';
import { AircraftPicker } from '../../src/components/AircraftPicker';
import { SimBriefButtons } from '../../src/components/SimBriefButtons';
import { useApp } from '../../src/context/AppContext';
import {
  perfIdForIcao,
  landingVref,
  perfById,
  takeoffSpeeds,
} from '../../src/data/performance';
import { getJSON, Keys, setJSON } from '../../src/lib/storage';
import { colors, fontSize, radius, spacing } from '../../src/theme';

interface PerfPrefs {
  aircraftId: string;
  mode: 'takeoff' | 'landing';
  weightByAircraft: Record<string, number>;
  takeoffFlap: string;
  landingFlap: string;
}

const DEFAULT_PREFS: PerfPrefs = {
  aircraftId: 'b738',
  mode: 'takeoff',
  weightByAircraft: { b738: 65000, a320neo: 65000, c172: 2300 },
  takeoffFlap: '',
  landingFlap: '',
};

export default function PerformanceScreen() {
  const { settings } = useApp();
  const [prefs, setPrefs] = useState<PerfPrefs>({
    ...DEFAULT_PREFS,
    aircraftId: settings.defaultAircraftId,
  });
  const [loaded, setLoaded] = useState(false);
  const [weightText, setWeightText] = useState('');

  useEffect(() => {
    (async () => {
      const saved = await getJSON<PerfPrefs>(Keys.perfPrefs, DEFAULT_PREFS);
      setPrefs({ ...DEFAULT_PREFS, ...saved, weightByAircraft: { ...DEFAULT_PREFS.weightByAircraft, ...saved.weightByAircraft } });
      setLoaded(true);
    })();
  }, []);

  useEffect(() => {
    if (loaded) void setJSON(Keys.perfPrefs, prefs);
  }, [prefs, loaded]);

  const ac = perfById(perfIdForIcao(prefs.aircraftId));
  const weight = Math.min(
    ac.maxWeight,
    Math.max(ac.minWeight, prefs.weightByAircraft[ac.id] ?? ac.minWeight),
  );
  const takeoffFlap = ac.takeoff[prefs.takeoffFlap] ? prefs.takeoffFlap : ac.takeoffFlaps[0].key;
  const landingFlap = ac.landing[prefs.landingFlap] ? prefs.landingFlap : ac.landingFlaps[0].key;

  const speeds = useMemo(
    () => takeoffSpeeds(ac, takeoffFlap, weight),
    [ac, takeoffFlap, weight],
  );
  const vref = useMemo(() => landingVref(ac, landingFlap, weight), [ac, landingFlap, weight]);

  const setWeight = (w: number) => {
    setPrefs((p) => ({ ...p, weightByAircraft: { ...p.weightByAircraft, [ac.id]: w } }));
    setWeightText('');
  };

  const commitWeightText = () => {
    const n = Number(weightText.replace(/[^0-9]/g, ''));
    if (Number.isFinite(n) && n > 0) setWeight(n);
    setWeightText('');
  };

  const overLanding = prefs.mode === 'landing' && weight > ac.maxLandingWeight;

  return (
    <Screen bottomPad={40}>
      <BackHeader />
      <ScreenTitle title="Performance" subtitle="Takeoff & landing reference speeds" />
      <SimBriefButtons onSync={(b) => setPrefs((p) => ({ ...p, aircraftId: b.aircraftType }))} send={{ type: prefs.aircraftId }} />

      <View style={styles.disclaimer}>
        <Text style={styles.disclaimerText}>
          Reference values for flight simulation only — not for real-world flight.
        </Text>
      </View>

      <Card>
        <CardTitle>Aircraft</CardTitle>
        <AircraftPicker
          value={prefs.aircraftId}
          onPick={(a) => setPrefs((p) => ({ ...p, aircraftId: a.code }))}
        />
        <Text style={styles.perfNote}>
          V-speed datasets: B738, A20N and C172 exact. Other types use the closest dataset ({ac.shortName}) — reference only.
        </Text>
        <View style={styles.modeWrap}>
          <Segmented
            options={[
              { value: 'takeoff' as const, label: 'Takeoff' },
              { value: 'landing' as const, label: 'Landing' },
            ]}
            value={prefs.mode}
            onChange={(v) => setPrefs((p) => ({ ...p, mode: v }))}
          />
        </View>

        <SliderRow
          label={prefs.mode === 'takeoff' ? 'Gross weight at takeoff' : 'Gross weight at landing'}
          value={weight}
          min={ac.minWeight}
          max={ac.maxWeight}
          step={ac.weightUnit === 'kg' ? 250 : 10}
          unit={ac.weightUnit}
          onChange={setWeight}
        />
        <View style={styles.weightInputRow}>
          <TextInput
            style={styles.weightInput}
            value={weightText}
            onChangeText={setWeightText}
            onBlur={commitWeightText}
            onSubmitEditing={commitWeightText}
            placeholder={`Type weight (${ac.weightUnit})`}
            placeholderTextColor={colors.textFaint}
            keyboardType="number-pad"
          />
          <Text style={styles.limitsText}>
            Max T/O {ac.maxWeight.toLocaleString()} · Max landing {ac.maxLandingWeight.toLocaleString()}{' '}
            {ac.weightUnit}
          </Text>
        </View>
        {overLanding ? (
          <Text style={styles.warnText}>
            Above max landing weight ({ac.maxLandingWeight.toLocaleString()} {ac.weightUnit}) — shown
            for reference only.
          </Text>
        ) : null}

        {prefs.mode === 'takeoff' ? (
          <>
            <CardTitle>Flap setting</CardTitle>
            <Segmented
              options={ac.takeoffFlaps.map((f) => ({ value: f.key, label: f.label }))}
              value={takeoffFlap}
              onChange={(v) => setPrefs((p) => ({ ...p, takeoffFlap: v }))}
            />
          </>
        ) : (
          <>
            <CardTitle>Flap setting</CardTitle>
            <Segmented
              options={ac.landingFlaps.map((f) => ({ value: f.key, label: f.label }))}
              value={landingFlap}
              onChange={(v) => setPrefs((p) => ({ ...p, landingFlap: v }))}
            />
          </>
        )}
      </Card>

      {prefs.mode === 'takeoff' ? (
        <Card>
          <CardTitle>Takeoff speeds — {ac.name}</CardTitle>
          <View style={styles.speedGrid}>
            <View style={styles.speedBox}>
              <Text style={styles.speedLabel}>V1</Text>
              <Text style={styles.speedValue}>{speeds.v1 ?? '—'}</Text>
              <Text style={styles.speedUnit}>{speeds.v1 != null ? 'kt' : 'not applicable'}</Text>
            </View>
            <View style={styles.speedBox}>
              <Text style={styles.speedLabel}>VR</Text>
              <Text style={styles.speedValue}>{speeds.vr}</Text>
              <Text style={styles.speedUnit}>kt</Text>
            </View>
            <View style={styles.speedBox}>
              <Text style={styles.speedLabel}>V2</Text>
              <Text style={styles.speedValue}>{speeds.v2 ?? '—'}</Text>
              <Text style={styles.speedUnit}>{speeds.v2 != null ? 'kt' : 'not applicable'}</Text>
            </View>
          </View>
          {speeds.v1 == null ? (
            <Text style={styles.noteText}>
              V1 and V2 don&apos;t apply to a single-engine piston — rotate at VR and climb at Vy.
            </Text>
          ) : null}
          {ac.extras?.(weight).map((x) => (
            <View key={x.label} style={styles.extraRow}>
              <Text style={styles.extraLabel}>{x.label}</Text>
              <Text style={styles.extraValue}>{x.value}</Text>
            </View>
          ))}
        </Card>
      ) : (
        <Card>
          <CardTitle>Landing speeds — {ac.name}</CardTitle>
          <View style={styles.speedGrid}>
            <View style={styles.speedBox}>
              <Text style={styles.speedLabel}>VREF</Text>
              <Text style={styles.speedValue}>{vref}</Text>
              <Text style={styles.speedUnit}>kt</Text>
            </View>
            <View style={styles.speedBox}>
              <Text style={styles.speedLabel}>VAPP</Text>
              <Text style={styles.speedValue}>{vref + 5}</Text>
              <Text style={styles.speedUnit}>kt (VREF + 5)</Text>
            </View>
          </View>
          <Text style={styles.noteText}>
            Add gust additives on top of VAPP as conditions require — in the sim, just like the real
            book says.
          </Text>
          {ac.extras?.(weight).map((x) => (
            <View key={x.label} style={styles.extraRow}>
              <Text style={styles.extraLabel}>{x.label}</Text>
              <Text style={styles.extraValue}>{x.value}</Text>
            </View>
          ))}
        </Card>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  perfNote: { color: colors.textFaint, fontSize: fontSize.caption, lineHeight: 17, marginBottom: spacing.md },
  disclaimer: {
    backgroundColor: colors.dangerBg,
    borderColor: colors.dangerBorder,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  disclaimerText: { color: '#FFB4AB', fontSize: fontSize.small, fontWeight: '600', textAlign: 'center' },
  modeWrap: { marginTop: spacing.md, marginBottom: spacing.lg },
  weightInputRow: { marginBottom: spacing.lg },
  weightInput: {
    backgroundColor: colors.inset,
    borderColor: colors.cardBorder,
    borderWidth: 1,
    borderRadius: radius.md,
    color: colors.text,
    fontSize: fontSize.body,
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    marginBottom: spacing.sm,
  },
  limitsText: { color: colors.textFaint, fontSize: fontSize.caption },
  warnText: { color: colors.amber, fontSize: fontSize.caption, marginBottom: spacing.md },
  speedGrid: { flexDirection: 'row', gap: spacing.md },
  speedBox: {
    flex: 1,
    backgroundColor: colors.inset,
    borderColor: colors.cardBorder,
    borderWidth: 1,
    borderRadius: radius.md,
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  speedLabel: { color: colors.textDim, fontSize: fontSize.caption, fontWeight: '700', letterSpacing: 1.5 },
  speedValue: { color: colors.amber, fontSize: 44, fontWeight: '800', lineHeight: 52 },
  speedUnit: { color: colors.textFaint, fontSize: fontSize.caption },
  noteText: { color: colors.textDim, fontSize: fontSize.small, lineHeight: 20, marginTop: spacing.md },
  extraRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 5,
    marginTop: 2,
  },
  extraLabel: { color: colors.textDim, fontSize: fontSize.small },
  extraValue: { color: colors.text, fontSize: fontSize.small, fontWeight: '600' },
});
