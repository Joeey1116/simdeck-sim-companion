import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useRef, useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import {
  Card,
  CardTitle,
  Field,
  GhostButton,
  Screen,
  ScreenTitle,
  BackHeader,
} from '../../src/components/ui';
import { DrawPad } from '../../src/components/DrawPad';
import { fmtClock } from '../../src/lib/format';
import { getJSON, Keys, setJSON } from '../../src/lib/storage';
import type { DrawStroke } from '../../src/lib/types';
import { colors, fontSize, radius, spacing } from '../../src/theme';

type DrawTool = { kind: 'pen'; width: number } | { kind: 'erase' };

interface Clearance {
  clearedTo: string;
  route: string;
  altitude: string;
  squawk: string;
  frequency: string;
  atis: string;
}

const EMPTY_CLEARANCE: Clearance = {
  clearedTo: '',
  route: '',
  altitude: '',
  squawk: '',
  frequency: '',
  atis: '',
};

const COUNTDOWN_PRESETS = [5, 10, 15, 20, 30];

export default function ScratchpadScreen() {
  const [notes, setNotes] = useState('');
  const [clearance, setClearance] = useState<Clearance>(EMPTY_CLEARANCE);
  const loadedRef = useRef(false);

  /* Drawing canvas — strokes persist as normalized point data. */
  const [strokes, setStrokes] = useState<DrawStroke[]>([]);
  const [tool, setTool] = useState<DrawTool>({ kind: 'pen', width: 3 });
  const [padFull, setPadFull] = useState(false);
  const drawLoadedRef = useRef(false);

  useEffect(() => {
    (async () => {
      const saved = await getJSON<DrawStroke[]>(Keys.scratchDrawing, []);
      setStrokes(Array.isArray(saved) ? saved : []);
      drawLoadedRef.current = true;
    })();
  }, []);

  useEffect(() => {
    if (drawLoadedRef.current) void setJSON(Keys.scratchDrawing, strokes);
  }, [strokes]);

  const addStroke = (s: DrawStroke) => setStrokes((prev) => [...prev, s]);
  const undoStroke = () => setStrokes((prev) => prev.slice(0, -1));
  const clearDrawing = () => setStrokes([]);

  const drawToolbar = (
    <View style={styles.toolRow}>
      <Pressable
        style={[styles.toolBtn, tool.kind === 'pen' && tool.width === 3 && styles.toolBtnOn]}
        onPress={() => setTool({ kind: 'pen', width: 3 })}>
        <Ionicons name="pencil" size={15} color={tool.kind === 'pen' && tool.width === 3 ? '#1A1206' : colors.textDim} />
        <Text style={[styles.toolText, tool.kind === 'pen' && tool.width === 3 && styles.toolTextOn]}>Fine</Text>
      </Pressable>
      <Pressable
        style={[styles.toolBtn, tool.kind === 'pen' && tool.width === 7 && styles.toolBtnOn]}
        onPress={() => setTool({ kind: 'pen', width: 7 })}>
        <Ionicons name="brush" size={15} color={tool.kind === 'pen' && tool.width === 7 ? '#1A1206' : colors.textDim} />
        <Text style={[styles.toolText, tool.kind === 'pen' && tool.width === 7 && styles.toolTextOn]}>Bold</Text>
      </Pressable>
      <Pressable
        style={[styles.toolBtn, tool.kind === 'erase' && styles.toolBtnOn]}
        onPress={() => setTool({ kind: 'erase' })}>
        <Ionicons name="bandage-outline" size={15} color={tool.kind === 'erase' ? '#1A1206' : colors.textDim} />
        <Text style={[styles.toolText, tool.kind === 'erase' && styles.toolTextOn]}>Eraser</Text>
      </Pressable>
      <Pressable style={styles.toolBtn} onPress={undoStroke}>
        <Ionicons name="arrow-undo" size={15} color={colors.textDim} />
        <Text style={styles.toolText}>Undo</Text>
      </Pressable>
      <Pressable style={styles.toolBtn} onPress={clearDrawing}>
        <Ionicons name="trash-outline" size={15} color={colors.red} />
        <Text style={[styles.toolText, styles.toolTextDanger]}>Clear</Text>
      </Pressable>
    </View>
  );

  /* Stopwatch */
  const [swElapsed, setSwElapsed] = useState(0);
  const [swRunning, setSwRunning] = useState(false);
  const swStartRef = useRef<number>(0);
  const swBaseRef = useRef<number>(0);

  /* Countdown */
  const [cdMinutes, setCdMinutes] = useState(10);
  const [cdRemaining, setCdRemaining] = useState(10 * 60_000);
  const [cdRunning, setCdRunning] = useState(false);
  const [cdDone, setCdDone] = useState(false);
  const cdEndRef = useRef<number>(0);

  useEffect(() => {
    (async () => {
      const [n, c] = await Promise.all([
        getJSON<string>(Keys.scratchNotes, ''),
        getJSON<Clearance>(Keys.scratchClearance, EMPTY_CLEARANCE),
      ]);
      setNotes(n);
      setClearance({ ...EMPTY_CLEARANCE, ...c });
      loadedRef.current = true;
    })();
  }, []);

  useEffect(() => {
    if (loadedRef.current) void setJSON(Keys.scratchNotes, notes);
  }, [notes]);

  useEffect(() => {
    if (loadedRef.current) void setJSON(Keys.scratchClearance, clearance);
  }, [clearance]);

  /* Stopwatch ticker */
  useEffect(() => {
    if (!swRunning) return;
    const id = setInterval(() => {
      setSwElapsed(swBaseRef.current + (Date.now() - swStartRef.current));
    }, 200);
    return () => clearInterval(id);
  }, [swRunning]);

  /* Countdown ticker */
  useEffect(() => {
    if (!cdRunning) return;
    const id = setInterval(() => {
      const left = cdEndRef.current - Date.now();
      if (left <= 0) {
        setCdRemaining(0);
        setCdRunning(false);
        setCdDone(true);
      } else {
        setCdRemaining(left);
      }
    }, 200);
    return () => clearInterval(id);
  }, [cdRunning]);

  const swToggle = () => {
    if (swRunning) {
      swBaseRef.current = swElapsed;
      setSwRunning(false);
    } else {
      swStartRef.current = Date.now();
      setSwRunning(true);
    }
  };

  const swReset = () => {
    setSwRunning(false);
    swBaseRef.current = 0;
    setSwElapsed(0);
  };

  const cdSetMinutes = (m: number) => {
    setCdMinutes(m);
    setCdRunning(false);
    setCdDone(false);
    setCdRemaining(m * 60_000);
  };

  const cdToggle = () => {
    if (cdRunning) {
      setCdRunning(false);
    } else if (cdRemaining > 0) {
      cdEndRef.current = Date.now() + cdRemaining;
      setCdDone(false);
      setCdRunning(true);
    }
  };

  const cdReset = () => {
    setCdRunning(false);
    setCdDone(false);
    setCdRemaining(cdMinutes * 60_000);
  };

  const setField = (key: keyof Clearance) => (t: string) =>
    setClearance((prev) => ({ ...prev, [key]: t }));

  return (
    <Screen bottomPad={40}>
      <BackHeader />
      <ScreenTitle title="Scratchpad" subtitle="Draw it, copy the clearance, jot the ATIS, run a timer" />

      <Card>
        <View style={styles.drawHeader}>
          <CardTitle>Draw</CardTitle>
          <Pressable style={styles.expandBtn} onPress={() => setPadFull(true)}>
            <Ionicons name="expand" size={15} color={colors.cyan} />
            <Text style={styles.expandText}>Full screen</Text>
          </Pressable>
        </View>
        <DrawPad strokes={strokes} tool={tool} onStrokeEnd={addStroke} height={260} />
        {drawToolbar}
        <Text style={styles.savedNote}>
          Finger, mouse or Apple Pencil — your drawing is saved on this device.
        </Text>
      </Card>

      <Modal visible={padFull} animationType="slide" onRequestClose={() => setPadFull(false)}>
        <View style={styles.fullWrap}>
          <View style={styles.fullHeader}>
            <Text style={styles.fullTitle}>Scratchpad</Text>
            <Pressable style={styles.doneBtn} onPress={() => setPadFull(false)}>
              <Text style={styles.doneText}>Done</Text>
            </Pressable>
          </View>
          <DrawPad strokes={strokes} tool={tool} onStrokeEnd={addStroke} flex />
          {drawToolbar}
        </View>
      </Modal>

      <Card>
        <CardTitle>Clearance</CardTitle>
        <Field label="Cleared to" value={clearance.clearedTo} onChangeText={setField('clearedTo')} placeholder="KPDX via…" autoCapitalize="sentences" />
        <Field label="Route" value={clearance.route} onChangeText={setField('route')} placeholder="SUMMA2 SUMMA J5 HIO HELNS5" />
        <Field label="Altitude" value={clearance.altitude} onChangeText={setField('altitude')} placeholder="FL230" />
        <View style={styles.fieldPair}>
          <View style={styles.fieldHalf}>
            <Field label="Squawk" value={clearance.squawk} onChangeText={setField('squawk')} placeholder="4521" keyboardType="number-pad" />
          </View>
          <View style={styles.fieldHalf}>
            <Field label="Departure freq" value={clearance.frequency} onChangeText={setField('frequency')} placeholder="124.35" keyboardType="decimal-pad" />
          </View>
        </View>
        <Field label="ATIS" value={clearance.atis} onChangeText={setField('atis')} placeholder="Information K — wind 270/12, vis 10, ceiling 4,500 broken, altimeter 29.92" autoCapitalize="sentences" />
        <GhostButton
          title="Clear clearance"
          danger
          onPress={() => setClearance(EMPTY_CLEARANCE)}
        />
      </Card>

      <Card>
        <CardTitle>Timers</CardTitle>
        <Text style={styles.timerLabel}>STOPWATCH</Text>
        <Text style={styles.timerDisplay}>{fmtClock(swElapsed)}</Text>
        <View style={styles.timerBtns}>
          <Pressable style={[styles.timerBtn, swRunning && styles.timerBtnStop]} onPress={swToggle}>
            <Text style={styles.timerBtnText}>{swRunning ? 'Pause' : 'Start'}</Text>
          </Pressable>
          <Pressable style={styles.timerBtnGhost} onPress={swReset}>
            <Text style={styles.timerBtnGhostText}>Reset</Text>
          </Pressable>
        </View>

        <View style={styles.timerDivider} />
        <Text style={styles.timerLabel}>COUNTDOWN</Text>
        <View style={styles.presetRow}>
          {COUNTDOWN_PRESETS.map((m) => (
            <Pressable
              key={m}
              style={[styles.presetChip, cdMinutes === m && styles.presetChipOn]}
              onPress={() => cdSetMinutes(m)}>
              <Text style={[styles.presetText, cdMinutes === m && styles.presetTextOn]}>{m}m</Text>
            </Pressable>
          ))}
        </View>
        <Text style={[styles.timerDisplay, cdDone && styles.timerDisplayDone]}>
          {cdDone ? 'TIME UP' : fmtClock(cdRemaining)}
        </Text>
        <View style={styles.timerBtns}>
          <Pressable style={[styles.timerBtn, cdRunning && styles.timerBtnStop]} onPress={cdToggle}>
            <Text style={styles.timerBtnText}>{cdRunning ? 'Pause' : 'Start'}</Text>
          </Pressable>
          <Pressable style={styles.timerBtnGhost} onPress={cdReset}>
            <Text style={styles.timerBtnGhostText}>Reset</Text>
          </Pressable>
        </View>
      </Card>

      <Card>
        <CardTitle>Notes</CardTitle>
        <TextInput
          style={styles.notesInput}
          value={notes}
          onChangeText={setNotes}
          placeholder="Frequencies, fuel checks, things to remember…"
          placeholderTextColor={colors.textFaint}
          multiline
          textAlignVertical="top"
          autoCapitalize="sentences"
        />
        <Text style={styles.savedNote}>Saved automatically on this device.</Text>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  drawHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  expandBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingVertical: 2 },
  expandText: { color: colors.cyan, fontSize: fontSize.small, fontWeight: '600' },
  toolRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginTop: spacing.md },
  toolBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderColor: colors.cardBorder,
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  toolBtnOn: { backgroundColor: colors.amber, borderColor: colors.amber },
  toolText: { color: colors.textDim, fontSize: fontSize.small, fontWeight: '600' },
  toolTextOn: { color: '#1A1206' },
  toolTextDanger: { color: colors.red },
  fullWrap: {
    flex: 1,
    backgroundColor: colors.bg,
    padding: spacing.lg,
    paddingTop: 56,
    gap: spacing.md,
  },
  fullHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  fullTitle: { color: colors.text, fontSize: fontSize.large, fontWeight: '700' },
  doneBtn: {
    backgroundColor: colors.amber,
    borderRadius: radius.md,
    paddingHorizontal: 18,
    paddingVertical: 9,
  },
  doneText: { color: '#1A1206', fontSize: fontSize.small, fontWeight: '700' },
  fieldPair: { flexDirection: 'row', gap: spacing.md },
  fieldHalf: { flex: 1 },
  timerLabel: { color: colors.textDim, fontSize: fontSize.caption, fontWeight: '700', letterSpacing: 1.2 },
  timerDisplay: {
    color: colors.text,
    fontSize: 46,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
    marginVertical: spacing.sm,
  },
  timerDisplayDone: { color: colors.red },
  timerBtns: { flexDirection: 'row', gap: spacing.md },
  timerBtn: {
    backgroundColor: colors.amber,
    borderRadius: radius.md,
    paddingVertical: 10,
    paddingHorizontal: 22,
  },
  timerBtnStop: { backgroundColor: colors.cyan },
  timerBtnText: { color: '#1A1206', fontSize: fontSize.small, fontWeight: '700' },
  timerBtnGhost: {
    borderColor: colors.cardBorder,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingVertical: 10,
    paddingHorizontal: 22,
  },
  timerBtnGhostText: { color: colors.cyan, fontSize: fontSize.small, fontWeight: '600' },
  timerDivider: { height: 1, backgroundColor: colors.cardBorder, marginVertical: spacing.lg },
  presetRow: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.sm },
  presetChip: {
    borderColor: colors.cardBorder,
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  presetChipOn: { backgroundColor: colors.amber, borderColor: colors.amber },
  presetText: { color: colors.textDim, fontSize: fontSize.small, fontWeight: '600' },
  presetTextOn: { color: '#1A1206' },
  notesInput: {
    backgroundColor: colors.inset,
    borderColor: colors.cardBorder,
    borderWidth: 1,
    borderRadius: radius.md,
    color: colors.text,
    fontSize: fontSize.body,
    lineHeight: 23,
    minHeight: 150,
    padding: spacing.md,
  },
  savedNote: { color: colors.textFaint, fontSize: fontSize.caption, marginTop: spacing.sm },
});
