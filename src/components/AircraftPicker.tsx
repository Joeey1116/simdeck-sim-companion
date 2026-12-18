import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { aircraftByCode, searchAircraft, type AircraftType } from '../data/aircraft';
import { colors, fontSize, radius, spacing } from '../theme';
import { Field } from './ui';

/**
 * Full searchable aircraft picker (266 ICAO types) — Joey Dec 18, 2026:
 * "why only 3 when thousands of aircraft exist". Quick picks stay one
 * tap away; everything else is searchable by code or name.
 */
const QUICK = ['B738', 'A20N', 'C172'];

export function AircraftPicker({
  label = 'Aircraft',
  value,
  onPick,
}: {
  label?: string;
  value: string; // ICAO code
  onPick: (a: AircraftType) => void;
}) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const current = aircraftByCode(value);
  const results = useMemo(() => searchAircraft(query, 30), [query]);

  return (
    <View>
      <View style={styles.quickRow}>
        {QUICK.map((code) => (
          <Pressable
            key={code}
            style={[styles.quick, value === code && styles.quickActive]}
            onPress={() => {
              const a = aircraftByCode(code);
              if (a) onPick(a);
              setOpen(false);
            }}>
            <Text style={[styles.quickText, value === code && styles.quickTextActive]}>{code}</Text>
          </Pressable>
        ))}
        <Text style={styles.count}>266 types — search any</Text>
      </View>
      <Field
        label={label}
        value={open ? query : current ? `${current.code} · ${current.name}` : value}
        onChangeText={(t) => {
          setQuery(t);
          setOpen(true);
        }}
        onFocus={() => {
          setQuery('');
          setOpen(true);
        }}
        placeholder="Search code or name — e.g. B77W, Gulfstream, R44"
        autoCapitalize="characters"
      />
      {open ? (
        <View style={styles.results}>
          {results.map((a) => (
            <Pressable
              key={a.code}
              style={({ pressed }) => [styles.row, pressed && styles.pressed]}
              onPress={() => {
                onPick(a);
                setOpen(false);
              }}>
              <Text style={styles.code}>{a.code}</Text>
              <Text style={styles.name} numberOfLines={1}>
                {a.name}
              </Text>
              <Text style={styles.cat}>{a.category}</Text>
            </Pressable>
          ))}
          {results.length === 0 ? <Text style={styles.none}>No aircraft matches that search.</Text> : null}
        </View>
      ) : null}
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
  results: {
    backgroundColor: colors.inset,
    borderColor: colors.cardBorder,
    borderWidth: 1,
    borderRadius: radius.lg,
    marginBottom: spacing.md,
    overflow: 'hidden',
    maxHeight: 380,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingHorizontal: spacing.md, paddingVertical: 10 },
  code: { color: colors.cyan, fontWeight: '800', fontSize: fontSize.small, minWidth: 56 },
  name: { color: colors.text, fontSize: fontSize.small, flexShrink: 1, flex: 1 },
  cat: { color: colors.textFaint, fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.6 },
  none: { color: colors.textFaint, fontSize: fontSize.small, padding: spacing.md },
  pressed: { opacity: 0.65 },
});
