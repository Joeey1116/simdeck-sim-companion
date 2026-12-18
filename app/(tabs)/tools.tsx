import { Ionicons } from '@expo/vector-icons';
import { useRouter, type Href } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Screen, ScreenTitle } from '../../src/components/ui';
import { colors, fontSize, radius, spacing } from '../../src/theme';

/**
 * Tools hub — home for the seven utility screens that used to crowd the
 * tab bar (Joey: "too many tabs on the bottom"). The tab bar is capped
 * at five (Home, Brief, Track, Tools, Settings); everything else lives
 * here as big tappable cards and keeps its own route.
 */
const TOOLS: {
  title: string;
  sub: string;
  href: string;
  icon: keyof typeof Ionicons.glyphMap;
}[] = [
  { title: 'Weather', sub: 'Live METAR & TAF from NOAA', href: '/weather', icon: 'cloud-outline' },
  { title: 'Route Finder', sub: 'Real flights airborne now — re-fly one in the sim', href: '/routefinder', icon: 'airplane-outline' },
  { title: 'Charts', sub: 'Free FAA charts — official PDFs', href: '/charts', icon: 'map-outline' },
  { title: 'Flight Planner', sub: 'Distance, time & fuel — saved plans, favorites', href: '/planner', icon: 'compass-outline' },
  { title: 'Checklists', sub: 'Normal checklists for 16 aircraft', href: '/checklists', icon: 'list-outline' },
  { title: 'Performance', sub: 'Takeoff & landing V-speeds', href: '/performance', icon: 'speedometer-outline' },
  { title: 'Scratchpad', sub: 'Draw, copy a clearance, run a timer', href: '/scratchpad', icon: 'create-outline' },
  { title: 'Flight Log', sub: 'Your sim flights — auto-synced from the Tracker', href: '/log', icon: 'book-outline' },
];

export default function ToolsScreen() {
  const router = useRouter();
  return (
    <Screen>
      <ScreenTitle title="Tools" subtitle="Everything that doesn't need its own tab" />
      {TOOLS.map((tool) => (
        <Pressable
          key={tool.href}
          onPress={() => router.push(tool.href as Href)}
          style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
          <View style={styles.iconWrap}>
            <Ionicons name={tool.icon} size={26} color={colors.amber} />
          </View>
          <View style={styles.textWrap}>
            <Text style={styles.cardTitle}>{tool.title}</Text>
            <Text style={styles.cardSub}>{tool.sub}</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={colors.textFaint} />
        </Pressable>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.card,
    borderColor: colors.cardBorder,
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  pressed: { opacity: 0.7 },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: colors.inset,
    borderColor: colors.cardBorder,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textWrap: { flex: 1, minWidth: 0 },
  cardTitle: { color: colors.text, fontSize: fontSize.large, fontWeight: '700' },
  cardSub: { color: colors.textDim, fontSize: fontSize.small, marginTop: 2 },
});
