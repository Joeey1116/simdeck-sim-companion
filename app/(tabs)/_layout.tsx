import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { NativeTabs, type MaterialIcon, type SFSymbolIcon } from 'expo-router/unstable-native-tabs';
import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../../src/theme';

/**
 * Tab bar — Apple's real Liquid Glass on native, a glass approximation on web.
 *
 * NATIVE: the OS's own tab bar via NativeTabs (UITabBar on iOS — drawn as
 * the floating Liquid Glass capsule on iOS 26 — and the Material bar on
 * Android), mirroring the Motivation app's (tabs) layout 1:1, including
 * its Nov 24, 2026 fix: `backgroundColor="transparent"` on the navigator,
 * no `disableTransparentOnScrollEdge` on any trigger, and
 * `blurEffect="none"` + `shadowColor="transparent"` on the navigator so a
 * scrolled tab's STANDARD appearance draws no frosted panel or shadow
 * line behind the glass capsule. The capsule keeps its own system glass;
 * only the panel behind it goes.
 *
 * WEB: NativeTabs has no web renderer, so the web build uses JS Tabs with
 * a custom glass bar. Two hard rules for the web bar (both were bugs in
 * the first shipped build):
 *  - NO navigator header on web (`headerShown: false` below): the React
 *    Navigation header leaked a stray "Home" title at the top of the
 *    installed PWA, behind the clock. Every screen renders its own
 *    ScreenTitle instead.
 *  - The bar is anchored flush to the bottom edge and its glass
 *    background extends all the way down: the safe-area inset is
 *    INTERNAL padding (paddingBottom), never a margin that lifts the
 *    bar off the edge and leaves a black strip under it.
 */

const TAB_ACTIVE = colors.amber;
const TAB_INACTIVE = '#7C8DA3';

interface TabDef {
  name: string;
  label: string;
  title: string;
  sf: SFSymbolIcon['sf'];
  md: MaterialIcon['md'];
  ion: { focused: keyof typeof Ionicons.glyphMap; outline: keyof typeof Ionicons.glyphMap };
}

/**
 * HARD CAP — five tabs, maximum (Joey's call, Nov 27 2026: "too many
 * tabs on the bottom"). The six utility screens (Weather, Charts,
 * Checklists, Performance, Scratchpad, Log) live in the (tools) route
 * group behind the Tools hub — do NOT add triggers back here.
 */
const TABS: TabDef[] = [
  { name: 'index', label: 'Home', title: 'Home', sf: { default: 'house', selected: 'house.fill' }, md: 'home', ion: { focused: 'home', outline: 'home-outline' } },
  { name: 'brief', label: 'Brief', title: 'Brief', sf: { default: 'doc.text', selected: 'doc.text.fill' }, md: 'description', ion: { focused: 'document-text', outline: 'document-text-outline' } },
  { name: 'tracker', label: 'Track', title: 'Tracker', sf: { default: 'location', selected: 'location.fill' }, md: 'gps_fixed', ion: { focused: 'locate', outline: 'locate-outline' } },
  { name: 'tools', label: 'Tools', title: 'Tools', sf: { default: 'square.grid.2x2', selected: 'square.grid.2x2.fill' }, md: 'apps', ion: { focused: 'grid', outline: 'grid-outline' } },
  { name: 'settings', label: 'Settings', title: 'Settings', sf: { default: 'gearshape', selected: 'gearshape.fill' }, md: 'settings', ion: { focused: 'settings', outline: 'settings-outline' } },
];

function NativeTabsLayout() {
  return (
    <NativeTabs
      backgroundColor="transparent"
      blurEffect="none"
      shadowColor="transparent"
      tintColor={TAB_ACTIVE}
      iconColor={{ default: TAB_INACTIVE, selected: TAB_ACTIVE }}
      labelStyle={{
        default: { color: TAB_INACTIVE, fontWeight: '500' },
        selected: { color: TAB_ACTIVE, fontWeight: '700' },
      }}>
      {TABS.map((tab) => (
        <NativeTabs.Trigger
          key={tab.name}
          name={tab.name}
          contentStyle={{ backgroundColor: colors.bg }}>
          <NativeTabs.Trigger.Label>{tab.label}</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon sf={tab.sf} md={tab.md} />
        </NativeTabs.Trigger>
      ))}
    </NativeTabs>
  );
}

/* ------------------------------------------------------------------ */
/* Web glass bar                                                       */
/* ------------------------------------------------------------------ */

interface GlassBarProps {
  state: { index: number; routes: { key: string; name: string }[] };
  // SDK 58's expo-router Tabs passes { state, descriptors, emitter,
  // navigateToTab, insets } to a custom tab bar — NOT React Navigation's
  // classic `navigation` prop. Press handling below mirrors the SDK's own
  // default BottomTabBar 1:1 (emitter.emit tabPress, then navigateToTab
  // with the route KEY).
  emitter: {
    emit: (e: { type: string; target: string; canPreventDefault: boolean }) => { defaultPrevented: boolean };
  };
  navigateToTab: (routeKey: string) => void;
}

function GlassTabBar({ state, emitter, navigateToTab }: GlassBarProps) {
  const insets = useSafeAreaInsets();
  const barStyle: ViewStyle = {
    // Safe-area inset as INTERNAL padding: the glass background runs to
    // the very bottom edge of the screen (home-indicator area included)
    // while the icons stay clear of the indicator. On web the value
    // comes from CSS max()/env() — correct at first paint, unlike the
    // JS inset probe (see Screen in components/ui.tsx). Native never
    // renders this component.
    paddingBottom:
      Platform.OS === 'web'
        ? ('max(8px, env(safe-area-inset-bottom, 0px))' as unknown as number)
        : Math.max(insets.bottom, 8),
    // Web-only CSS: real backdrop blur for the glass effect. React Native
    // Web passes it through; native never renders this component.
    ...(Platform.OS === 'web' ? ({ backdropFilter: 'blur(18px) saturate(160%)' } as ViewStyle) : null),
  };
  return (
    <View style={[styles.glassBar, barStyle]}>
      {state.routes.map((route, i) => {
        const def = TABS.find((t) => t.name === route.name) ?? TABS[0];
        const focused = state.index === i;
        const onPress = () => {
          const event = emitter.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!focused && !event.defaultPrevented) {
            navigateToTab(route.key);
          }
        };
        return (
          <Pressable key={route.key} onPress={onPress} style={styles.glassTab}>
            <Ionicons
              name={focused ? def.ion.focused : def.ion.outline}
              size={20}
              color={focused ? TAB_ACTIVE : TAB_INACTIVE}
            />
            <Text style={[styles.glassLabel, focused && styles.glassLabelActive]}>{def.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function WebTabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <GlassTabBar {...(props as unknown as GlassBarProps)} />}
      screenOptions={{
        // No header on web — it leaked a stray route title ("Home") at
        // the top of the PWA. Screens render their own titles.
        headerShown: false,
        sceneStyle: { backgroundColor: colors.bg },
      }}>
      {TABS.map((tab) => (
        <Tabs.Screen key={tab.name} name={tab.name} options={{ title: tab.title }} />
      ))}
    </Tabs>
  );
}

export default function TabsLayout() {
  if (Platform.OS === 'web') {
    return <WebTabsLayout />;
  }
  // tvOS rollout (Nov 27, 2026, replicating the Flight Journal pilot):
  // NativeTabs (Liquid Glass UITabBar) is not the tvOS navigation model
  // — Apple TV needs a focus-driven bar the Siri Remote can move
  // through. The JS Tabs bar above is built from Pressables, which the
  // react-native-tvos fork makes focusable with native focus events, so
  // the same five tabs (Home/Brief/Track/Tools/Settings) render and are
  // reachable by remote. iOS/Android never take this branch
  // (Platform.isTV is false there); the .macos layout variant is a
  // separate file and is untouched.
  if ((Platform as unknown as { isTV?: boolean }).isTV) {
    return <WebTabsLayout />;
  }
  return <NativeTabsLayout />;
}

const styles = StyleSheet.create({
  glassBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    backgroundColor: 'rgba(15, 23, 36, 0.82)',
    borderTopColor: 'rgba(255, 255, 255, 0.14)',
    borderTopWidth: 1,
    paddingTop: 8,
    paddingHorizontal: 2,
  },
  glassTab: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 2, paddingVertical: 2 },
  glassLabel: { color: TAB_INACTIVE, fontSize: 9, fontWeight: '500' },
  glassLabelActive: { color: TAB_ACTIVE, fontWeight: '700' },
});
