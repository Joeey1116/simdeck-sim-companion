import { Ionicons } from '@expo/vector-icons';
import { useRouter, type Href } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Screen, ScreenTitle } from '../../src/components/ui';
import { colors, fontSize, radius, spacing } from '../../src/theme';

/**
 * Tools hub — square tile grid (Joey Dec 18, 2026: "smaller and cleaner
 * like their own square tiles"). Tab bar stays exactly five; every
 * utility lives here as a compact square tile.
 */
const TOOLS: {
  title: string;
  sub: string;
  href: string;
  icon: keyof typeof Ionicons.glyphMap;
  tint: string;
}[] = [
  { title: 'Weather', sub: 'METAR & TAF', href: '/weather', icon: 'cloud-outline', tint: colors.cyan },
  { title: 'Charts', sub: 'Worldwide', href: '/charts', icon: 'map-outline', tint: colors.amber },
  { title: 'Planner', sub: 'Time & fuel', href: '/planner', icon: 'compass-outline', tint: colors.green },
  { title: 'Routes', sub: 'Re-fly live flights', href: '/routefinder', icon: 'airplane-outline', tint: colors.blue },
  { title: 'Checklists', sub: 'Full checklists', href: '/checklists', icon: 'list-outline', tint: colors.amber },
  { title: 'V-Speeds', sub: 'Performance', href: '/performance', icon: 'speedometer-outline', tint: colors.cyan },
  { title: 'Scratchpad', sub: 'Notes & timers', href: '/scratchpad', icon: 'create-outline', tint: colors.magenta },
  { title: 'Flight Log', sub: 'Your sim flights', href: '/log', icon: 'book-outline', tint: colors.green },
];

export default function ToolsScreen() {
  const router = useRouter();
  return (
    <Screen>
      <ScreenTitle title="Tools" subtitle="Your cockpit utilities — tap a tile" />
      <View style={styles.grid}>
        {TOOLS.map((tool) => (
          <Pressable
            key={tool.href}
            onPress={() => router.push(tool.href as Href)}
            style={({ pressed }) => [styles.tile, pressed && styles.pressed]}
            accessibilityRole="button"
            accessibilityLabel={`${tool.title} — ${tool.sub}`}>
            <View style={[styles.iconWrap, { borderColor: tool.tint }]}>
              <Ionicons name={tool.icon} size={26} color={tool.tint} />
            </View>
            <Text style={styles.tileTitle} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75}>
              {tool.title}
            </Text>
            <Text style={styles.tileSub} numberOfLines={2}>
              {tool.sub}
            </Text>
          </Pressable>
        ))}
      </View>
      <Text style={styles.footer}>Plan. Brief. Fly.</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  tile: {
    width: '30.5%',
    aspectRatio: 0.94,
    backgroundColor: colors.card,
    borderColor: colors.cardBorder,
    borderWidth: 1,
    borderRadius: radius.xl,
    padding: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  pressed: { opacity: 0.7, transform: [{ scale: 0.97 }] },
  iconWrap: {
    width: 52,
    height: 52,
    borderRadius: 999,
    backgroundColor: colors.inset,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  tileTitle: { color: colors.text, fontSize: 13, fontWeight: '800', textAlign: 'center' },
  tileSub: { color: colors.textFaint, fontSize: 10.5, lineHeight: 13, textAlign: 'center' },
  footer: {
    color: colors.textFaint,
    fontSize: fontSize.caption,
    fontWeight: '700',
    letterSpacing: 2,
    textAlign: 'center',
    marginTop: spacing.xl,
    textTransform: 'uppercase',
  },
});
