import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useMemo, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import {
  Card,
  GhostButton,
  Screen,
  ScreenTitle,
  BackHeader,
} from '../../src/components/ui';
import { useApp } from '../../src/context/AppContext';
import {
  CHECKLIST_GROUPS,
  CHECKLISTS,
  checklistIdForIcao,
  checklistsById,
} from '../../src/data/checklists';
import { getJSON, Keys, setJSON } from '../../src/lib/storage';
import { colors, fontSize, radius, spacing } from '../../src/theme';

/** checked[aircraftId][phaseName] = array of checked flags per item. */
type ChecklistState = Record<string, Record<string, boolean[]>>;

export default function ChecklistsScreen() {
  const { settings, briefing } = useApp();
  const [aircraftId, setAircraftId] = useState(settings.defaultAircraftId);
  const [state, setState] = useState<ChecklistState>({});
  const [loaded, setLoaded] = useState(false);
  const [openPhase, setOpenPhase] = useState<string | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [lastBriefingFetch, setLastBriefingFetch] = useState(0);

  // SimBrief tie-in: when a NEW briefing is fetched, preselect the
  // checklist for its aircraft type (React's adjust-state-on-render
  // pattern — runs once per fetch). The user can always override with
  // the picker; a manual pick is never overridden by the same fetch.
  if (briefing && briefing.fetchedAt !== lastBriefingFetch) {
    setLastBriefingFetch(briefing.fetchedAt);
    const match = checklistIdForIcao(briefing.aircraftType);
    if (match && match !== aircraftId) {
      setAircraftId(match);
      setOpenPhase(null);
    }
  }

  useEffect(() => {
    (async () => {
      const saved = await getJSON<ChecklistState>(Keys.checklists, {});
      setState(saved);
      setLoaded(true);
    })();
  }, []);

  useEffect(() => {
    if (loaded) void setJSON(Keys.checklists, state);
  }, [state, loaded]);

  const aircraft = useMemo(() => checklistsById(aircraftId), [aircraftId]);
  const checkedFor = (phaseName: string, count: number): boolean[] => {
    const arr = state[aircraftId]?.[phaseName];
    if (arr && arr.length === count) return arr;
    return new Array<boolean>(count).fill(false);
  };

  const toggle = (phaseName: string, index: number, count: number) => {
    const current = checkedFor(phaseName, count);
    const next = [...current];
    next[index] = !next[index];
    setState((prev) => ({
      ...prev,
      [aircraftId]: { ...(prev[aircraftId] ?? {}), [phaseName]: next },
    }));
  };

  const resetPhase = (phaseName: string) => {
    setState((prev) => ({
      ...prev,
      [aircraftId]: { ...(prev[aircraftId] ?? {}), [phaseName]: undefined as unknown as boolean[] },
    }));
  };

  const resetAll = () => {
    setState((prev) => ({ ...prev, [aircraftId]: {} }));
  };

  const totalItems = aircraft.phases.reduce((n, p) => n + p.items.length, 0);
  const totalDone = aircraft.phases.reduce(
    (n, p) => n + checkedFor(p.name, p.items.length).filter(Boolean).length,
    0,
  );

  return (
    <Screen bottomPad={40}>
      <BackHeader />
      <ScreenTitle title="Checklists" subtitle="Normal checklists for sim use — progress is saved" />

      <Pressable
        style={({ pressed }) => [styles.pickerBtn, pressed && styles.pickerPressed]}
        onPress={() => setPickerOpen(true)}>
        <View style={styles.pickerTextWrap}>
          <Text style={styles.pickerLabel}>AIRCRAFT</Text>
          <Text style={styles.pickerValue}>
            {aircraft.name} · {aircraft.shortName}
          </Text>
        </View>
        <Ionicons name="chevron-down" size={20} color={colors.amber} />
      </Pressable>

      <Modal
        visible={pickerOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setPickerOpen(false)}>
        <Pressable style={styles.modalBackdrop} onPress={() => setPickerOpen(false)}>
          <Pressable style={styles.modalCard} onPress={() => {}}>
            <Text style={styles.modalTitle}>Choose aircraft</Text>
            <ScrollView style={styles.modalScroll}>
              {CHECKLIST_GROUPS.map((group) => (
                <View key={group}>
                  <Text style={styles.groupLabel}>{group}</Text>
                  {CHECKLISTS.filter((a) => a.group === group).map((a) => {
                    const active = a.id === aircraftId;
                    return (
                      <Pressable
                        key={a.id}
                        style={[styles.acRow, active && styles.acRowActive]}
                        onPress={() => {
                          setAircraftId(a.id);
                          setOpenPhase(null);
                          setPickerOpen(false);
                        }}>
                        <Text style={[styles.acName, active && styles.acNameActive]}>{a.name}</Text>
                        <Text style={[styles.acCode, active && styles.acCodeActive]}>{a.shortName}</Text>
                      </Pressable>
                    );
                  })}
                </View>
              ))}
            </ScrollView>
            <View style={styles.modalClose}>
              <GhostButton title="Close" onPress={() => setPickerOpen(false)} />
            </View>
          </Pressable>
        </Pressable>
      </Modal>

      <Card>
        <View style={styles.overallRow}>
          <Text style={styles.overallText}>
            {aircraft.name} — {totalDone}/{totalItems} items
          </Text>
          <Text style={styles.overallPct}>
            {totalItems > 0 ? Math.round((totalDone / totalItems) * 100) : 0}%
          </Text>
        </View>
        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressFill,
              { width: `${totalItems > 0 ? (totalDone / totalItems) * 100 : 0}%` },
            ]}
          />
        </View>
        <View style={styles.resetAllWrap}>
          <GhostButton title="Reset all phases" danger onPress={resetAll} />
        </View>
      </Card>

      {aircraft.phases.map((phase) => {
        const checked = checkedFor(phase.name, phase.items.length);
        const done = checked.filter(Boolean).length;
        const open = openPhase === phase.name;
        return (
          <Card key={phase.name}>
            <Pressable
              style={styles.phaseHeader}
              onPress={() => setOpenPhase(open ? null : phase.name)}>
              <View>
                <Text style={styles.phaseName}>{phase.name}</Text>
                <Text style={styles.phaseProgress}>
                  {done}/{phase.items.length} done
                </Text>
              </View>
              <Ionicons
                name={open ? 'chevron-up' : 'chevron-down'}
                size={20}
                color={colors.textDim}
              />
            </Pressable>
            <View style={styles.progressTrack}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${(done / phase.items.length) * 100}%` },
                ]}
              />
            </View>
            {open ? (
              <View style={styles.itemsWrap}>
                {phase.items.map((item, i) => {
                  const isChecked = checked[i];
                  return (
                    <Pressable
                      key={i}
                      style={styles.itemRow}
                      onPress={() => toggle(phase.name, i, phase.items.length)}>
                      <View style={[styles.checkbox, isChecked && styles.checkboxOn]}>
                        {isChecked ? (
                          <Ionicons name="checkmark" size={15} color="#1A1206" />
                        ) : null}
                      </View>
                      <Text style={[styles.itemText, isChecked && styles.itemTextDone]}>
                        {item}
                      </Text>
                    </Pressable>
                  );
                })}
                <View style={styles.resetWrap}>
                  <GhostButton title={`Reset ${phase.name}`} onPress={() => resetPhase(phase.name)} />
                </View>
              </View>
            ) : null}
          </Card>
        );
      })}

      <Text style={styles.footnote}>
        Checklists are written for flight simulation. They are not a substitute for an
        operator&apos;s approved real-world checklists.
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  pickerBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.card,
    borderColor: colors.cardBorder,
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  pickerPressed: { opacity: 0.7 },
  pickerTextWrap: { flex: 1, minWidth: 0 },
  pickerLabel: {
    color: colors.textDim,
    fontSize: fontSize.caption,
    fontWeight: '600',
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  pickerValue: { color: colors.text, fontSize: fontSize.large, fontWeight: '700' },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(4, 8, 14, 0.72)',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  modalCard: {
    backgroundColor: colors.card,
    borderColor: colors.cardBorder,
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.lg,
    maxHeight: '82%',
  },
  modalTitle: { color: colors.text, fontSize: fontSize.large, fontWeight: '700', marginBottom: spacing.sm },
  modalScroll: { flexGrow: 0 },
  groupLabel: {
    color: colors.amber,
    fontSize: fontSize.caption,
    fontWeight: '700',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  acRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 11,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  acRowActive: { backgroundColor: colors.inset, borderColor: colors.amberDim },
  acName: { color: colors.text, fontSize: fontSize.body, fontWeight: '600' },
  acNameActive: { color: colors.amber },
  acCode: { color: colors.textDim, fontSize: fontSize.small, fontWeight: '700' },
  acCodeActive: { color: colors.amber },
  modalClose: { marginTop: spacing.md },
  overallRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  overallText: { color: colors.text, fontSize: fontSize.body, fontWeight: '700', flexShrink: 1 },
  overallPct: { color: colors.amber, fontSize: fontSize.large, fontWeight: '800' },
  progressTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.bgRaised,
    marginTop: spacing.sm,
    overflow: 'hidden',
  },
  progressFill: { height: '100%', backgroundColor: colors.amber },
  resetAllWrap: { marginTop: spacing.md },
  phaseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  phaseName: { color: colors.text, fontSize: fontSize.body, fontWeight: '700' },
  phaseProgress: { color: colors.textDim, fontSize: fontSize.caption, marginTop: 1 },
  itemsWrap: { marginTop: spacing.md },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    paddingVertical: 9,
    borderTopWidth: 1,
    borderTopColor: colors.inset,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: colors.textFaint,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  checkboxOn: { backgroundColor: colors.amber, borderColor: colors.amber },
  itemText: { color: colors.text, fontSize: fontSize.small, lineHeight: 20, flex: 1 },
  itemTextDone: { color: colors.textFaint, textDecorationLine: 'line-through' },
  resetWrap: { marginTop: spacing.md },
  footnote: { color: colors.textFaint, fontSize: fontSize.caption, lineHeight: 17 },
  radiusRef: { borderRadius: radius.md },
});
