import Constants from 'expo-constants';
import React from 'react';
import { useRouter, type Href } from 'expo-router';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import {
  Card,
  CardTitle,
  DataRow,
  Field,
  Screen,
  ScreenTitle,
} from '../../src/components/ui';
import { useApp } from '../../src/context/AppContext';
import { AircraftPicker } from '../../src/components/AircraftPicker';
import { colors, fontSize, spacing } from '../../src/theme';

// About version: always read the REAL version from the app config —
// never hardcode it. A hardcoded "1.0.0" sat here while the app moved
// to 4.0.0, so Settings lied about the installed version (Joey, Dec 3).
const _cfg = Constants.expoConfig;
const APP_VERSION = _cfg?.version ?? '—';
const _build =
  Platform.OS === 'android'
    ? _cfg?.android?.versionCode
    : Platform.OS === 'ios'
      ? _cfg?.ios?.buildNumber
      : null;
const VERSION_LABEL = _build != null ? `${APP_VERSION} (${_build})` : APP_VERSION;

export default function SettingsScreen() {
  const { settings, updateSettings } = useApp();
  const router = useRouter();

  return (
    <Screen>
      <ScreenTitle title="Settings" subtitle="Everything stays on this device" />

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
          Found on the SimBrief Account Settings page. Used only to fetch your latest flight plan
          from SimBrief&apos;s public fetcher — no password, no account link.
        </Text>
      </Card>

      <Card>
        <CardTitle>Defaults</CardTitle>
        <Field
          label="Home airport (ICAO)"
          value={settings.homeAirport}
          onChangeText={(t) => updateSettings({ homeAirport: t.toUpperCase().slice(0, 4) })}
          placeholder="KJFK"
        />
        <Text style={[styles.hint, styles.gapBelow]}>Used to pre-fill the Weather tab.</Text>
        <AircraftPicker
          label="Default aircraft"
          value={settings.defaultAircraftId}
          onPick={(a) => updateSettings({ defaultAircraftId: a.code })}
        />
        <Text style={[styles.hint, styles.gapAbove]}>
          Default aircraft for Checklists, Performance and the Planner. Full list — search any type.
        </Text>
      </Card>

      <Card>
        <CardTitle>Sim Link</CardTitle>
        <Field
          label="Sim bridge address"
          value={settings.simBridgeAddress}
          onChangeText={(t) => updateSettings({ simBridgeAddress: t.trim() })}
          placeholder="192.168.1.50:8950"
          autoCapitalize="none"
        />
        <Text style={styles.hint}>
          The SimDeck bridge runs on your sim PC and sends live telemetry to the Tracker&apos;s Sim
          Link view. Enter the address the bridge prints when it starts — your phone and PC must be
          on the same Wi-Fi. Works in the app; browsers block local-network calls from the web
          version.
        </Text>
      </Card>

      <Card>
        <CardTitle>About</CardTitle>
        <DataRow label="App" value="SimDeck: Sim Companion" />
        <DataRow label="Version" value={VERSION_LABEL} />
        <DataRow label="Briefings" value="SimBrief public fetcher API" />
        <DataRow label="Weather" value="NOAA Aviation Weather Center" />
        <DataRow label="Charts" value="FAA + ChartFox/AIP worldwide (free)" />
        <DataRow label="Tracking" value="adsb.lol · VATSIM · Sim Link" />
        <DataRow label="Storage" value="On-device only (no account, no cloud)" />
        {[
          { title: 'Privacy Policy', sub: 'Full text — what we collect (almost nothing)', href: '/legal?doc=privacy' },
          { title: 'Terms & Conditions', sub: 'Simulation use only — the full terms', href: '/legal?doc=terms' },
        ].map((row) => (
          <Pressable
            key={row.href}
            style={({ pressed }) => [styles.aboutRow, pressed && styles.aboutPressed]}
            onPress={() => router.push(row.href as Href)}>
            <View style={{ flex: 1 }}>
              <Text style={styles.aboutRowTitle}>{row.title}</Text>
              <Text style={styles.hint}>{row.sub}</Text>
            </View>
            <Text style={styles.aboutChevron}>›</Text>
          </Pressable>
        ))}
        <Text style={styles.aboutText}>
          SimDeck is a flight-simulation companion: your SimBrief briefing, live METAR/TAF weather,
          free FAA charts, real and sim flight tracking, checklists, performance reference speeds, a
          flight log and a scratchpad in one place. Performance figures and checklists are reference
          material for flight simulation only — never for real-world flight. Weather and briefings
          are live data fetched from the sources above each time you ask. SimBrief is a Navigraph
          service; SimDeck is not affiliated with Navigraph, NOAA, the FAA or VATSIM.
        </Text>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  aboutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
    borderBottomColor: colors.cardBorder,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  aboutPressed: { opacity: 0.65 },
  aboutRowTitle: { color: colors.text, fontSize: fontSize.body, fontWeight: '700' },
  aboutChevron: { color: colors.amber, fontSize: 22, fontWeight: '700' },
  hint: { color: colors.textFaint, fontSize: fontSize.caption, lineHeight: 17 },
  gapBelow: { marginBottom: spacing.md },
  gapAbove: { marginTop: spacing.sm },
  aboutText: { color: colors.textDim, fontSize: fontSize.small, lineHeight: 21, marginTop: spacing.md },
});
