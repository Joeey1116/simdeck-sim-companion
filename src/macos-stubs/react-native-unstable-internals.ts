/**
 * 'react-native/unstable-internals-do-not-use' stub for macOS bundles
 * ONLY (wired up in metro.config.js; iOS/Android resolve the real
 * RN 0.88 module).
 *
 * That subpath export only exists in react-native 0.88. Its only
 * consumer in this app's module graph is expo-asset, which imports
 * AssetSourceResolver from it. react-native-macos 0.83 ships the same
 * class at Libraries/Image/AssetSourceResolver (default export), so
 * this stub re-exports it under the 0.88 name. Any other internal a
 * future library tries to pull from this entry point will be
 * undefined here rather than silently wrong — add it explicitly,
 * backed by the 0.83 fork's equivalent, if a bundle ever needs it.
 */
// eslint-disable-next-line @typescript-eslint/no-require-imports
const AssetSourceResolverModule = require('react-native-macos/Libraries/Image/AssetSourceResolver');

export const AssetSourceResolver =
  AssetSourceResolverModule.default ?? AssetSourceResolverModule;
