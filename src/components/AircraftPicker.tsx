import { Ionicons } from '@expo/vector-icons';
import React, { useMemo, useState } from 'react';
import { FlatList, Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import {
  AIRCRAFT_COUNT,
  aircraftByCode,
  allAircraft,
  searchAircraft,
  type AircraftType,
} from '../data/aircraft';
import { colors, fontSize, radius, spacing } from '../theme';

/**
 * Every-aircraft picker (Joey Dec 18, 2026: "what if a user doesn't
 * remember their aircraft code — show every single aircraft like
 * SimBrief"). Browsable virtualized dropdown of all 10,000+ Doc 8643
 * variants; search is optional. Quick picks stay one tap away.
 */
const QUICK = ['B738', 'A20N', 'C172'];

export function AircraftPicker({
  label = 'Aircraft',
  value,
  onPick,
}: {
  label?: string;
  value: string;
  onPick: (a: AircraftType) => void;
}) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const current = aircraftByCode(value);
  const results = useMemo(
    () => (query.trim() ? searchAircraft(query, 500) : allAircraft()),
    [query],
  );

  const pick = (a: AircraftType) => {
    onPick(a);
    setOpen(false);
    setQuery('');
  };

  return (
    <View>
      <View style={styles.quickRow}>
        {QUICK.map((code) => (
          <Pressable
            key={code}
            style={[styles.quick, value === code && styles.quickActive]}
            onPress={() => {
              const a = aircraftByCode(code);
              if (a) pick(a);
            }}>
            <Text style={[styles.quickText, value === code && styles.quickTextActive]}>{code}</Text>
          </Pressable>
        ))}
        <Text style={styles.count}>{AIRCRAFT_COUNT.toLocaleString()} aircraft</Text>
      </View>
      <Text style={styles.label}>{label}</Text>
      <Pressable style={styles.field} onPress={() => setOpen(true)} accessibilityRole="button">
        <Text style={styles.fieldText} numberOfLines={1}>
          {current ? `${current.code} · ${current.name}` : value}
        </Text>
        <Ionicons name="chevron-down" size={18} color={colors.amber} />
      </Pressable>

      <Modal visible={open} animationType="slide" onRequestClose={() => setOpen(false)}>
        <View style={styles.modal}>
          <View style={styles.modalHead}>
            <Text style={styles.modalTitle}>Choose aircraft</Text>
            <Pressable onPress={() => setOpen(false)} hitSlop={12}>
              <Ionicons name="close" size={26} color={colors.text} />
            </Pressable>
          </View>
          <Text style={styles.modalSub}>
            Every aircraft — scroll the full list, or search by name or code.
          </Text>
          <TextInput
            style={styles.search}
            value={query}
            onChangeText={setQuery}
            placeholder="Search — e.g. Gulfstream, 737, B77W"
            placeholderTextColor={colors.textFaint}
            autoCapitalize="characters"
            autoCorrect={false}
          />
          <FlatList
            data={results}
            keyExtractor={(a, i) => `${a.code}-${a.name}-${i}`}
            initialNumToRender={30}
            windowSize={11}
            keyboardShouldPersistTaps="handled"
            ListEmptyComponent={<Text style={styles.none}>No aircraft matches that search.</Text>}
            renderItem={({ item: a }) => (
              <Pressable
                style={({ pressed }) => [styles.row, pressed && styles.pressed]}
                onPress={() => pick(a)}>
                <Text style={styles.code}>{a.code}</Text>
                <Text style={styles.name} numberOfLines={1}>
                  {a.name}
                </Text>
                <Text style={styles.cat}>{a.category}</Text>
              </Pressable>
            )}
          />
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  quickRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.md },
  quick: {
    backgroundColor: colors.inset,
    borderColor: colors.cardBorder,
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
  },
  quickActive: { borderColor: colors.amber },
  quickText: { color: colors.textDim, fontSize: fontSize.small, fontWeight: '800' },
  quickTextActive: { color: colors.amber },
  count: { color: colors.textFaint, fontSize: fontSize.caption, marginLeft: 'auto' },
  label: {
    color: colors.textDim,
    fontSize: fontSize.caption,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 6,
  },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
    backgroundColor: colors.inset,
    borderColor: colors.cardBorder,
    borderWidth: 1,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: 14,
    marginBottom: spacing.md,
  },
  fieldText: { color: colors.text, fontSize: fontSize.body, fontWeight: '700', flex: 1 },
  modal: { flex: 1, backgroundColor: colors.bg, padding: spacing.lg, paddingTop: 56 },
  modalHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  modalTitle: { color: colors.text, fontSize: fontSize.title, fontWeight: '800' },
  modalSub: { color: colors.textDim, fontSize: fontSize.small, marginTop: 4, marginBottom: spacing.md },
  search: {
    backgroundColor: colors.inset,
    borderColor: colors.cardBorder,
    borderWidth: 1,
    borderRadius: radius.lg,
    color: colors.text,
    fontSize: fontSize.body,
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
    marginBottom: spacing.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.sm,
    paddingVertical: 11,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.cardBorder,
  },
  code: { color: colors.cyan, fontWeight: '800', fontSize: fontSize.small, minWidth: 56 },
  name: { color: colors.text, fontSize: fontSize.small, flex: 1 },
  cat: { color: colors.textFaint, fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.6 },
  none: { color: colors.textFaint, fontSize: fontSize.small, padding: spacing.md },
  pressed: { opacity: 0.65 },
});
