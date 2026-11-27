// Metro config — Expo defaults, plus a macOS-only resolver shim for the
// react-native-macos target (see macos/ and .github/workflows/macos-build.yml).
//
// WHY THIS FILE EXISTS: until now the project had no metro.config.js and
// Expo used its built-in defaults. This file calls getDefaultConfig(),
// which IS those defaults (SDK 58's default resolver platforms already
// include 'macos', so .macos.ts/.macos.tsx variants resolve with no
// further config). The only addition is a resolveRequest wrapper that
// activates EXCLUSIVELY for platform === 'macos' bundles:
//
//   - 'react-native' (and its subpaths) resolve to 'react-native-macos',
//     the standard react-native-macos metro mapping. react-native-macos
//     is a fork of RN 0.83 while the app runs RN 0.88 on ios/android —
//     see the version-mismatch note in the macOS workflow header.
//   - Modules with no macOS build (see MACOS_MODULE_STUBS, populated
//     from actual macos bundle failures) resolve to local inert stubs
//     under src/macos-stubs/.
//   - react-native-screens' macOS-less native components resolve to an
//     inert stub via the fallback below (same pattern as Flight
//     Journal's pilot).
//
// iOS / Android / web bundles pass through to Expo's resolver untouched.
const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const config = getDefaultConfig(__dirname);

const MACOS_MODULE_STUBS = {
  // RN 0.88-only subpath; react-native-macos 0.83 sets the environment
  // up via Libraries/Core/InitializeCore instead (see the stub file).
  'react-native/setup-env': path.resolve(
    __dirname,
    'src/macos-stubs/react-native-setup-env.ts',
  ),
  // RN 0.88-only subpath; in the 0.83 fork the registry lives at
  // Libraries/Image/AssetRegistry (see the stub file).
  'react-native/asset-registry': path.resolve(
    __dirname,
    'src/macos-stubs/react-native-asset-registry.ts',
  ),
  // RN 0.88-only subpath; expo-asset pulls AssetSourceResolver from
  // it, which the 0.83 fork ships at Libraries/Image (see stub).
  'react-native/unstable-internals-do-not-use': path.resolve(
    __dirname,
    'src/macos-stubs/react-native-unstable-internals.ts',
  ),
};

const upstreamResolveRequest =
  typeof config.resolver.resolveRequest === 'function'
    ? config.resolver.resolveRequest
    : null;

const resolveDefault = (context, moduleName, platform) =>
  upstreamResolveRequest
    ? upstreamResolveRequest(context, moduleName, platform)
    : context.resolveRequest(context, moduleName, platform);

const RNSCREENS_MACOS_STUB = path.resolve(
  __dirname,
  'src/macos-stubs/rnscreens-tabs.tsx',
);

config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (platform === 'macos') {
    if (Object.prototype.hasOwnProperty.call(MACOS_MODULE_STUBS, moduleName)) {
      return { type: 'sourceFile', filePath: MACOS_MODULE_STUBS[moduleName] };
    }
    if (moduleName === 'react-native') {
      return context.resolveRequest(context, 'react-native-macos', platform);
    }
    if (moduleName.startsWith('react-native/')) {
      return context.resolveRequest(
        context,
        `react-native-macos/${moduleName.slice('react-native/'.length)}`,
        platform,
      );
    }
    if (Object.prototype.hasOwnProperty.call(MACOS_MODULE_STUBS, moduleName)) {
      return { type: 'sourceFile', filePath: MACOS_MODULE_STUBS[moduleName] };
    }
    try {
      return resolveDefault(context, moduleName, platform);
    } catch (e) {
      // react-native-screens ships a tail of native components
      // (native-tabs host/screen, the experimental "gamma" stack
      // header, …) for ios/android/web only — no .macos or .native
      // file exists, so resolution can NEVER succeed for them on
      // macOS. They are all native view components the macOS build
      // never renders (the macOS layout is a sidebar + <Slot />), so
      // an inert component stub is the correct resolution.
      if (context.originModulePath.includes('react-native-screens/')) {
        return { type: 'sourceFile', filePath: RNSCREENS_MACOS_STUB };
      }
      throw e;
    }
  }
  return resolveDefault(context, moduleName, platform);
};

module.exports = config;
