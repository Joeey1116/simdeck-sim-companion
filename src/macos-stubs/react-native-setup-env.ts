/**
 * 'react-native/setup-env' stub for macOS bundles ONLY (wired up in
 * metro.config.js; iOS/Android resolve the real RN 0.88 module).
 *
 * Expo SDK 58's @expo/metro-runtime imports 'react-native/setup-env'
 * (a side-effectful module that sets up timers, console and error
 * hooks) before the app entry. That subpath export only exists in
 * react-native 0.88 — react-native-macos 0.83 has no setup-env at
 * all, so the macos bundle cannot resolve it. In the 0.83 fork the
 * same environment setup lives in Libraries/Core/InitializeCore,
 * which is what this stub loads instead. Side effects only; no
 * exports.
 */
// eslint-disable-next-line @typescript-eslint/no-require-imports
require('react-native-macos/Libraries/Core/InitializeCore');

export {};
