import React, { useState } from 'react';
import { Linking, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { fetchLatestBriefing, simbriefDispatchUrl } from '../lib/simbrief';
import type { Briefing } from '../lib/types';
import { colors, fontSize, spacing } from '../theme';
import { GhostButton } from './ui';

/**
 * Sync from / Send to SimBrief (Joey Dec 18, 2026: buttons throughout
 * the app where they belong). Sync pulls the latest plan via the saved
 * Pilot ID and hands it to the screen to prefill; Send opens SimBrief
 * dispatch in the browser pre-filled (documented redirect params).
 */
export function SimBriefButtons({
  onSync,
  send,
}: {
  onSync?: (b: Briefing) => void;
  send?: { orig?: string; dest?: string; type?: string };
}) {
  const { settings, setBriefing } = useApp();
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<string | null>(null);

  const sync = async () => {
    setBusy(true);
    setNote(null);
    try {
      const b = await fetchLatestBriefing(settings.simbriefId);
      setBriefing(b);
      onSync?.(b);
      setNote(`Synced ${b.origin} → ${b.destination} · ${b.aircraftType} from SimBrief.`);
    } catch (e) {
      setNote(e instanceof Error ? e.message : 'Could not sync from SimBrief.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        <View style={styles.flex}>
          <GhostButton title={busy ? 'Syncing…' : 'Sync from SimBrief'} onPress={() => void sync()} />
        </View>
        {send ? (
          <View style={styles.flex}>
            <GhostButton
              title="Send to SimBrief ↗"
              onPress={() => void Linking.openURL(simbriefDispatchUrl(send))}
            />
          </View>
        ) : null}
      </View>
      {note ? <Text style={styles.note}>{note}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: spacing.md },
  row: { flexDirection: 'row', gap: spacing.sm },
  flex: { flex: 1 },
  note: { color: colors.textDim, fontSize: fontSize.caption, marginTop: 6 },
});
