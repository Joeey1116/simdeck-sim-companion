import * as WebBrowser from 'expo-web-browser';
import React, { useState } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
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
} from '../../src/components/ui';
import { useApp } from '../../src/context/AppContext';
import { fmtAltitude, fmtDuration, fmtWeight, fmtZulu, timeAgo } from '../../src/lib/format';
import { SAMPLE_BRIEFING } from '../../src/lib/sample';
import { fetchLatestBriefing } from '../../src/lib/simbrief';
import { SimBriefButtons } from '../../src/components/SimBriefButtons';
import { colors, fontSize, spacing } from '../../src/theme';

export default function BriefScreen() {
  const { settings, updateSettings, briefing, setBriefing } = useApp();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onFetch = async () => {
    setLoading(true);
    setError(null);
    try {
      const b = await fetchLatestBriefing(settings.simbriefId);
      setBriefing(b);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong fetching the briefing.');
    } finally {
      setLoading(false);
    }
  };

  const onLoadSample = () => {
    setError(null);
    setBriefing({ ...SAMPLE_BRIEFING, fetchedAt: Date.now() });
  };

  const openOfp = async () => {
    if (!briefing?.ofpPdfUrl) return;
    if (Platform.OS === 'web') {
      window.open(briefing.ofpPdfUrl, '_blank');
    } else {
      await WebBrowser.openBrowserAsync(briefing.ofpPdfUrl);
    }
  };

  /** "sched / est" pair for a time row; undefined when neither exists. */
  const pair = (sched?: number, est?: number): string | undefined => {
    if (sched == null && est == null) return undefined;
    if (sched != null && est != null && sched !== est) return `${fmtZulu(sched)} / ${fmtZulu(est)}`;
    return fmtZulu(est ?? sched);
  };
  const wRow = (v?: number): string | undefined =>
    v != null ? fmtWeight(v, briefing?.units ?? 'kgs') : undefined;
  const wLim = (v?: number, max?: number): string | undefined => {
    if (v == null) return undefined;
    return max != null ? `${fmtWeight(v, briefing!.units)} · max ${fmtWeight(max, briefing!.units)}` : fmtWeight(v, briefing!.units);
  };

  return (
    <Screen>
      <ScreenTitle title="Brief" subtitle="Your latest SimBrief flight plan (OFP)" />
      <SimBriefButtons send={briefing ? { orig: briefing.origin, dest: briefing.destination, type: briefing.aircraftType } : {}} />

      <Card>
        <CardTitle>SimBrief</CardTitle>
        <Field
          label="SimBrief Pilot ID"
          value={settings.simbriefId}
          onChangeText={(t) => updateSettings({ simbriefId: t.replace(/[^\d]/g, '').slice(0, 7) })}
          placeholder="e.g. 372985"
          keyboardType="number-pad"
          autoCapitalize="none"
        />
        <Text style={styles.hint}>
          Your numeric Pilot ID is on the SimBrief Account Settings page. Fetching pulls your most
          recently generated flight plan.
        </Text>
        <View style={styles.btnGap}>
          <PrimaryButton title="Fetch latest briefing" onPress={onFetch} loading={loading} />
        </View>
        <View style={styles.btnGap}>
          <GhostButton title="Load sample briefing (KSEA → KPDX)" onPress={onLoadSample} />
        </View>
        {briefing ? (
          <GhostButton title="Clear briefing" danger onPress={() => setBriefing(null)} />
        ) : null}
      </Card>

      {error ? <ErrorBox message={error} /> : null}

      {briefing ? (
        <>
          <Card>
            <View style={styles.headerRow}>
              <Text style={styles.headerFlight}>
                {[briefing.airline, briefing.flightNumber].filter(Boolean).join(' ') || 'Flight'}
              </Text>
              {briefing.source === 'sample' ? (
                <View style={styles.sampleChip}>
                  <Text style={styles.sampleChipText}>SAMPLE DATA</Text>
                </View>
              ) : (
                <Text style={styles.fetchedNote}>Fetched {timeAgo(briefing.fetchedAt)}</Text>
              )}
            </View>
            <Text style={styles.headerRoute}>
              {briefing.origin} → {briefing.destination}
            </Text>
            <Text style={styles.headerSub}>
              {briefing.aircraftName ?? briefing.aircraftType}
              {briefing.registration ? ` · ${briefing.registration}` : ''}
              {briefing.alternate ? ` · Alternate ${briefing.alternate}` : ''}
            </Text>
            {briefing.ofpPdfUrl ? (
              <View style={styles.btnGap2}>
                <PrimaryButton title="View OFP (PDF)" onPress={() => void openOfp()} />
              </View>
            ) : null}
          </Card>

          <Card>
            <CardTitle>Flight</CardTitle>
            <Text style={styles.routeText} selectable>
              {briefing.route}
            </Text>
            <DataRow label="Cruise altitude" value={fmtAltitude(briefing.cruiseAltitudeFt)} accent />
            {briefing.cruiseMach ? <DataRow label="Cruise Mach" value={briefing.cruiseMach} /> : null}
            {briefing.costIndex ? <DataRow label="Cost index" value={briefing.costIndex} /> : null}
            {briefing.stepClimbs ? <DataRow label="Step climbs" value={briefing.stepClimbs} /> : null}
            {briefing.alternate ? (
              <DataRow
                label="Alternate"
                value={briefing.alternateName ? `${briefing.alternate} — ${briefing.alternateName}` : briefing.alternate}
              />
            ) : null}
          </Card>

          <Card>
            <CardTitle>Times (UTC)</CardTitle>
            {pair(briefing.schedOut, briefing.estOut) ? (
              <DataRow label="Off blocks (sched / est)" value={pair(briefing.schedOut, briefing.estOut)!} />
            ) : null}
            {pair(briefing.schedOff, briefing.estOff) ? (
              <DataRow label="Takeoff (sched / est)" value={pair(briefing.schedOff, briefing.estOff)!} />
            ) : null}
            {pair(briefing.schedOn, briefing.estOn) ? (
              <DataRow label="Landing (sched / est)" value={pair(briefing.schedOn, briefing.estOn)!} />
            ) : null}
            {pair(briefing.schedIn, briefing.estIn) ? (
              <DataRow label="On blocks (sched / est)" value={pair(briefing.schedIn, briefing.estIn)!} />
            ) : null}
            {briefing.taxiOutSec != null ? (
              <DataRow label="Taxi out" value={fmtDuration(briefing.taxiOutSec)} />
            ) : null}
            {briefing.taxiInSec != null ? (
              <DataRow label="Taxi in" value={fmtDuration(briefing.taxiInSec)} />
            ) : null}
            {briefing.enrouteSec != null ? (
              <DataRow label="Air time (est)" value={fmtDuration(briefing.enrouteSec)} />
            ) : null}
            {briefing.blockSec != null ? (
              <DataRow label="Block time (est)" value={fmtDuration(briefing.blockSec)} accent />
            ) : null}
            {briefing.schedBlockSec != null ? (
              <DataRow label="Block time (sched)" value={fmtDuration(briefing.schedBlockSec)} />
            ) : null}
          </Card>

          <Card>
            <CardTitle>Fuel ladder ({briefing.units === 'kgs' ? 'kg' : 'lb'})</CardTitle>
            {wRow(briefing.fuelTaxi) ? <DataRow label="Taxi" value={wRow(briefing.fuelTaxi)!} /> : null}
            {wRow(briefing.tripFuel) ? <DataRow label="Trip" value={wRow(briefing.tripFuel)!} /> : null}
            {wRow(briefing.fuelContingency) ? (
              <DataRow label="Contingency" value={wRow(briefing.fuelContingency)!} />
            ) : null}
            {wRow(briefing.fuelAlternate) ? (
              <DataRow label="Alternate" value={wRow(briefing.fuelAlternate)!} />
            ) : null}
            {wRow(briefing.fuelReserve) ? (
              <DataRow label="Final reserve" value={wRow(briefing.fuelReserve)!} />
            ) : null}
            {briefing.fuelEtops ? <DataRow label="ETOPS" value={wRow(briefing.fuelEtops)!} /> : null}
            {briefing.fuelExtra ? <DataRow label="Extra" value={wRow(briefing.fuelExtra)!} /> : null}
            {wRow(briefing.fuelMinTakeoff) ? (
              <DataRow label="Min takeoff fuel" value={wRow(briefing.fuelMinTakeoff)!} />
            ) : null}
            {wRow(briefing.fuelTakeoff) ? (
              <DataRow label="Takeoff fuel" value={wRow(briefing.fuelTakeoff)!} />
            ) : null}
            {wRow(briefing.blockFuel) ? (
              <DataRow label="Block fuel" value={wRow(briefing.blockFuel)!} accent />
            ) : null}
            {wRow(briefing.fuelLanding) ? (
              <DataRow label="Fuel at landing" value={wRow(briefing.fuelLanding)!} />
            ) : null}
          </Card>

          <Card>
            <CardTitle>Weights ({briefing.units === 'kgs' ? 'kg' : 'lb'})</CardTitle>
            {wRow(briefing.oew) ? <DataRow label="Operating empty" value={wRow(briefing.oew)!} /> : null}
            {wRow(briefing.payload) ? <DataRow label="Payload" value={wRow(briefing.payload)!} /> : null}
            {wRow(briefing.cargo) ? <DataRow label="Cargo" value={wRow(briefing.cargo)!} /> : null}
            {wLim(briefing.zfw, briefing.maxZfw) ? (
              <DataRow label="Zero fuel weight" value={wLim(briefing.zfw, briefing.maxZfw)!} />
            ) : null}
            {wLim(briefing.tow, briefing.maxTow) ? (
              <DataRow label="Takeoff weight" value={wLim(briefing.tow, briefing.maxTow)!} accent />
            ) : null}
            {wLim(briefing.lw, briefing.maxLw) ? (
              <DataRow label="Landing weight" value={wLim(briefing.lw, briefing.maxLw)!} />
            ) : null}
            {briefing.paxCount != null ? (
              <DataRow label="Passengers" value={String(briefing.paxCount)} />
            ) : null}
          </Card>
        </>
      ) : (
        <EmptyState
          title="Nothing loaded yet"
          body="Enter your SimBrief Pilot ID and fetch, or load the sample briefing to explore the app offline."
        />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  hint: { color: colors.textFaint, fontSize: fontSize.caption, lineHeight: 17, marginBottom: spacing.md },
  btnGap: { marginBottom: spacing.sm },
  btnGap2: { marginTop: spacing.md },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerFlight: { color: colors.text, fontSize: fontSize.large, fontWeight: '700' },
  headerRoute: { color: colors.text, fontSize: fontSize.title, fontWeight: '800', marginTop: spacing.xs },
  headerSub: { color: colors.textDim, fontSize: fontSize.small, marginTop: 2 },
  sampleChip: { backgroundColor: colors.amber, borderRadius: 6, paddingHorizontal: 8, paddingVertical: 2 },
  sampleChipText: { color: '#1A1206', fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  fetchedNote: { color: colors.textFaint, fontSize: fontSize.caption },
  routeText: { color: colors.cyan, fontFamily: 'monospace', fontSize: 15, lineHeight: 22, marginBottom: spacing.sm },
});
