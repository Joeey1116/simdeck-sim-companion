import { Ionicons } from '@expo/vector-icons';
import { Slot, usePathname, useRouter } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../../src/theme';

/**
 * macOS variant of the (tabs) layout — Metro resolves this file instead
 * of _layout.tsx for platform === 'macos'; iOS/Android/web are
 * untouched.
 *
 * NativeTabs (Liquid Glass) is iOS-only and has no macOS renderer, so
 * the desktop window gets a plain left SIDEBAR instead: the same five
 * tabs (Home / Brief / Track / Tools / Settings — the hard five-tab
 * cap from _layout.tsx applies here too), same labels/icons, rendered
 * as a vertical nav next to the matched screen (<Slot />). Navigation
 * goes through the router with the same group hrefs the rest of the
 * app already uses. Plainer than the phone UI by design — a functional
 * desktop window over the same screens and the same on-device data.
 */

interface TabDef {
  href: string;
  match: (pathname: string) => boolean;
  label: string;
  ion: { focused: keyof typeof Ionicons.glyphMap; outline: keyof typeof Ionicons.glyphMap };
}

const TABS: TabDef[] = [
  {
    href: '/(tabs)',
    match: (p) => p === '/' || p === '/index',
    label: 'Home',
    ion: { focused: 'home', outline: 'home-outline' },
  },
  {
    href: '/(tabs)/brief',
    match: (p) => p.startsWith('/brief'),
    label: 'Brief',
    ion: { focused: 'document-text', outline: 'document-text-outline' },
  },
  {
    href: '/(tabs)/tracker',
    match: (p) => p.startsWith('/tracker'),
    label: 'Track',
    ion: { focused: 'locate', outline: 'locate-outline' },
  },
  {
    href: '/(tabs)/tools',
    match: (p) => p.startsWith('/tools'),
    label: 'Tools',
    ion: { focused: 'grid', outline: 'grid-outline' },
  },
  {
    href: '/(tabs)/settings',
    match: (p) => p.startsWith('/settings'),
    label: 'Settings',
    ion: { focused: 'settings', outline: 'settings-outline' },
  },
];

export default function TabsLayoutMacOS() {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <View style={styles.root}>
      <View style={styles.sidebar}>
        <Text style={styles.brand}>SimDeck</Text>
        {TABS.map((tab) => {
          const focused = tab.match(pathname);
          return (
            <Pressable
              key={tab.href}
              onPress={() => router.navigate(tab.href as never)}
              style={[styles.item, focused && styles.itemActive]}
            >
              <Ionicons
                name={focused ? tab.ion.focused : tab.ion.outline}
                size={19}
                color={focused ? colors.amber : colors.textDim}
              />
              <Text style={[styles.label, focused && styles.labelActive]}>{tab.label}</Text>
            </Pressable>
          );
        })}
      </View>
      <View style={styles.content}>
        <Slot />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, flexDirection: 'row', backgroundColor: colors.bg },
  sidebar: {
    width: 216,
    backgroundColor: colors.bgRaised,
    borderRightColor: colors.cardBorder,
    borderRightWidth: 1,
    paddingTop: 28,
    paddingHorizontal: 12,
    gap: 4,
  },
  brand: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '700',
    paddingHorizontal: 10,
    paddingBottom: 18,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 9,
    paddingHorizontal: 10,
    borderRadius: 9,
  },
  itemActive: { backgroundColor: colors.card },
  label: { color: colors.textDim, fontSize: 14, fontWeight: '500' },
  labelActive: { color: colors.amber, fontWeight: '700' },
  content: { flex: 1, backgroundColor: colors.bg },
});
