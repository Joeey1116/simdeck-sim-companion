import { useFocusEffect } from 'expo-router';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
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
import {
  addLogEntry,
  completedCount,
  deleteLogEntry,
  loadLogEntries,
  totalBlockMinutes,
} from '../../src/lib/flightlog';
import type { LogEntry } from '../../src/lib/types';
import { colors, fontSize, spacing } from '../../src/theme';

function todayIso(): string {
  const d = new Date();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${mm}-${dd}`;
}

export function fmtBlock(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h}:${String(m).padStart(2, '0')}`;
}

export default function LogScreen() {
  const { briefing } = useApp();
  const [entries, setEntries] = useState<LogEntry[]>([]);
  const [date, setDate] = useState(todayIso());
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [aircraft, setAircraft] = useState('');
  const [hours, setHours] = useState('');
  const [minutes, setMinutes] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [savedNote, setSavedNote] = useState<string | null>(null);
  const seeded = useRef(false);

  const refresh = useCallback(async () => {
    setEntries(await loadLogEntries());
  }, []);

  useFocusEffect(
    useCallback(() => {
      void refresh();
    }, [refresh]),
  );

  // Prefill the form from the loaded briefing once (the "Log this
  // flight" quick action) — the fields stay editable.
  useEffect(() => {
    void (async () => {
      if (seeded.current || !briefing) return;
      seeded.current = true;
      setOrigin(briefing.origin);
      setDestination(briefing.destination);
      setAircraft(briefing.aircraftType);
      if (briefing.blockSec) {
        const totalMin = Math.round(briefing.blockSec / 60);
        setHours(String(Math.floor(totalMin / 60)));
        setMinutes(String(totalMin % 60));
      }
    })();
  }, [briefing]);

  const onAdd = async () => {
    const blockMinutes = (parseInt(hours || '0', 10) || 0) * 60 + (parseInt(minutes || '0', 10) || 0);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      setError('Date must be YYYY-MM-DD.');
      return;
    }
    if (origin.trim().length < 3 || destination.trim().length < 3) {
      setError('Enter departure and arrival airport codes.');
      return;
    }
    if (blockMinutes <= 0) {
      setError('Enter the block time (hours and minutes).');
      return;
    }
    setError(null);
    await addLogEntry({
      date,
      origin: origin.trim().toUpperCase(),
      destination: destination.trim().toUpperCase(),
      aircraft: aircraft.trim().toUpperCase() || '—',
      blockMinutes,
      note: note.trim() || undefined,
    });
    setNote('');
    setSavedNote('Flight added to your log.');
    await refresh();
  };

  const onDelete = async (id: string) => {
    setEntries(await deleteLogEntry(id));
  };

  const totalMin = totalBlockMinutes(entries);
  const inProgress = entries.filter((e) => e.status === 'inprogress');

  return (
    <Screen bottomPad={40}>
      <BackHeader />
      <ScreenTitle title="Flight Log" subtitle="Your sim flights, on this device only" />

      <Card>
        <View style={styles.totalsRow}>
          <View style={styles.totalBox}>
            <Text style={styles.totalValue}>{completedCount(entries)}</Text>
            <Text style={styles.totalLabel}>Flights</Text>
          </View>
          <View style={styles.totalBox}>
            <Text style={styles.totalValue}>{fmtBlock(totalMin)}</Text>
            <Text style={styles.totalLabel}>Total block time</Text>
          </View>
        </View>
        {inProgress.length > 0 ? (
          <Text style={styles.inProgressNote}>
            {inProgress.length} flight{inProgress.length > 1 ? 's' : ''} in progress — not counted
            in totals until {inProgress.length > 1 ? 'they land' : 'it lands'}.
          </Text>
        ) : null}
      </Card>

      <Card>
        <CardTitle>{briefing ? 'Log this flight' : 'Log a flight'}</CardTitle>
        {briefing ? (
          <Text style={styles.prefillNote}>
            Pre-filled from your loaded briefing ({briefing.origin} → {briefing.destination}) —
            adjust anything before saving.
          </Text>
        ) : null}
        <Field label="Date" value={date} onChangeText={setDate} placeholder="2026-11-27" autoCapitalize="none" />
        <View style={styles.twoCol}>
          <View style={styles.col}>
            <Field label="Departure" value={origin} onChangeText={setOrigin} placeholder="KJFK" />
          </View>
          <View style={styles.col}>
            <Field label="Arrival" value={destination} onChangeText={setDestination} placeholder="KFLL" />
          </View>
        </View>
        <Field label="Aircraft" value={aircraft} onChangeText={setAircraft} placeholder="B738" />
        <View style={styles.twoCol}>
          <View style={styles.col}>
            <Field label="Block hours" value={hours} onChangeText={(t) => setHours(t.replace(/[^\d]/g, '').slice(0, 3))} placeholder="2" keyboardType="number-pad" autoCapitalize="none" />
          </View>
          <View style={styles.col}>
            <Field label="Block minutes" value={minutes} onChangeText={(t) => setMinutes(t.replace(/[^\d]/g, '').slice(0, 2))} placeholder="35" keyboardType="number-pad" autoCapitalize="none" />
          </View>
        </View>
        <Field
          label="Landing note (optional)"
          value={note}
          onChangeText={setNote}
          placeholder="e.g. -142 fpm, greased it"
          autoCapitalize="sentences"
        />
        <PrimaryButton title="Add to log" onPress={() => void onAdd()} />
        {savedNote ? <Text style={styles.savedNote}>{savedNote}</Text> : null}
      </Card>

      {error ? <ErrorBox message={error} /> : null}

      {entries.length > 0 ? (
        entries.map((e) => {
          const live = e.status === 'inprogress';
          const sourceLabel =
            e.source === 'session'
              ? 'Tracker session'
              : e.source === 'simlink'
                ? 'Sim Link'
                : e.source === 'vatsim'
                  ? 'VATSIM'
                  : 'Manual';
          return (
            <Card key={e.id} style={styles.entryCard}>
              <View style={styles.entryHeader}>
                <Text style={styles.entryRoute}>
                  {e.origin} → {e.destination}
                </Text>
                {live ? (
                  <View style={styles.liveBadge}>
                    <Text style={styles.liveBadgeText}>● IN PROGRESS</Text>
                  </View>
                ) : (
                  <Text style={styles.entryBlock}>{fmtBlock(e.blockMinutes)}</Text>
                )}
              </View>
              <Text style={styles.entryMeta}>
                {e.date} · {e.aircraft} · {sourceLabel}
                {!live && e.airMinutes != null ? ` · air ${fmtBlock(e.airMinutes)}` : ''}
                {live && e.startedAtMs
                  ? ` · started ${new Date(e.startedAtMs).toISOString().slice(11, 16)}Z`
                  : ''}
              </Text>
              {e.note ? <Text style={styles.entryNote}>{e.note}</Text> : null}
              <View style={styles.deleteRow}>
                <GhostButton title="Delete" danger onPress={() => void onDelete(e.id)} />
              </View>
            </Card>
          );
        })
      ) : (
        <EmptyState
          title="No flights logged yet"
          body="Flights you track in the Tracker (session, Sim Link or VATSIM) land here automatically — in progress while you fly, completed when you land. You can also log a flight by hand above. Entries are stored only on this device. For a full pilot logbook, that's the Flight Journal app — this one is a lightweight companion log."
        />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  totalsRow: { flexDirection: 'row', gap: spacing.md },
  totalBox: { flex: 1, alignItems: 'center', paddingVertical: spacing.sm },
  totalValue: { color: colors.amber, fontSize: fontSize.hero, fontWeight: '800' },
  totalLabel: { color: colors.textDim, fontSize: fontSize.caption, marginTop: 2, textTransform: 'uppercase', letterSpacing: 1 },
  prefillNote: { color: colors.textFaint, fontSize: fontSize.caption, lineHeight: 17, marginBottom: spacing.md },
  twoCol: { flexDirection: 'row', gap: spacing.md },
  col: { flex: 1 },
  savedNote: { color: colors.green, fontSize: fontSize.small, fontWeight: '600', marginTop: spacing.md },
  inProgressNote: { color: colors.cyan, fontSize: fontSize.caption, textAlign: 'center', marginTop: spacing.sm },
  liveBadge: {
    borderColor: colors.green,
    borderWidth: 1.5,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  liveBadgeText: { color: colors.green, fontSize: fontSize.caption, fontWeight: '800', letterSpacing: 1 },
  entryCard: { marginBottom: spacing.md },
  entryHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  entryRoute: { color: colors.text, fontSize: fontSize.large, fontWeight: '800' },
  entryBlock: { color: colors.amber, fontSize: fontSize.large, fontWeight: '800' },
  entryMeta: { color: colors.textDim, fontSize: fontSize.small, marginTop: 2 },
  entryNote: { color: colors.text, fontSize: fontSize.small, marginTop: spacing.sm, lineHeight: 20 },
  deleteRow: { marginTop: spacing.md, alignItems: 'flex-start' },
});
