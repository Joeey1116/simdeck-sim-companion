/**
 * 'react-native/asset-registry' stub for macOS bundles ONLY (wired up
 * in metro.config.js; iOS/Android resolve the real RN 0.88 module).
 *
 * Metro's asset transformer references 'react-native/asset-registry'
 * (Expo SDK 58 / RN 0.88 set transformer.assetRegistryPath to that
 * subpath export). react-native-macos 0.83 has no such export — in
 * the 0.83 fork the registry lives at
 * Libraries/Image/AssetRegistry.js with the same registerAsset /
 * getAssetByID surface — so this stub simply re-exports it. (Loaded
 * via require: the fork ships no type declarations for that deep
 * path.)
 */
// eslint-disable-next-line @typescript-eslint/no-require-imports
const registry = require('react-native-macos/Libraries/Image/AssetRegistry');

export const registerAsset = registry.registerAsset;
export const getAssetByID = registry.getAssetByID;
