import { Stack } from 'expo-router';
import React from 'react';
import { colors } from '../../src/theme';

/**
 * Tools group — the seven utility screens (Weather, Route Finder,
 * Charts, Checklists,
 * Performance, Scratchpad, Log) that used to be tabs of their own.
 * They live OUTSIDE the (tabs) navigator so the tab bar stays at
 * exactly five items; route groups add no URL segment, so their paths
 * (/weather, /charts, …) are unchanged. A plain Stack: no header (each
 * screen renders its own title + BackHeader back to the Tools hub) and
 * no tab bar — the grouped screens get their full height back.
 */
export default function ToolsLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.bg },
      }}
    />
  );
}
