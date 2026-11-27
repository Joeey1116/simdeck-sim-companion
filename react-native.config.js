// React Native CLI / codegen config.
//
// Default (every normal invocation — iOS, Android, web, Metro, Expo
// autolinking): EMPTY. Nothing below changes any existing build.
// Verified: `react-native config` output in default mode is identical
// to the output with this file absent.
//
// The single exception is the macOS target's `pod install`. macos/
// Podfile sets SIMDECK_MACOS_POD_INSTALL=1 before any tooling runs, and
// that environment variable is inherited by every process CocoaPods
// spawns (the `react-native config` autolinking call and the codegen
// script). Only then does this file return the override below. The iOS
// Podfile never sets the variable, so iOS codegen and autolinking see
// exactly the empty config — every library below stays fully linked
// and code-generated on iOS/Android.
//
// WHY THE OVERRIDE EXISTS (macOS rollout, Nov 27, 2026):
// The Mac target builds with react-native-macos 0.83, whose codegen
// parser predates syntax that newer libraries' Fabric specs use.
// Codegen runs during `pod install` and aborts on an unparseable spec,
// killing the whole install. For the Mac build — and only the Mac
// build — each entry in MACOS_CODEGEN_EXCLUSIONS is excluded from
// Apple-platform codegen by setting its `ios` platform config to null
// (the RN CLI's documented disable mechanism; the macOS codegen run is
// invoked with the ios target platform because react-native-macos
// reuses the iOS codegen path, and its executor drops any library
// whose platforms.ios is null). The list is verified by the faithful
// local codegen simulation (react-native-macos 0.83's
// scripts/generate-codegen-artifacts.js, target platform ios, with
// SIMDECK_MACOS_POD_INSTALL=1): with these exclusions it exits 0, and
// every library NOT listed (async-storage, gesture-handler,
// reanimated, safe-area-context, svg, worklets) passes the 0.83
// parser. The two exclusions:
//
//  - 'react-native-screens': its podspec declares only
//    ios/tvos/visionos — it can never link into a macOS target — and
//    its 4.30 specs fail the 0.83 parser ("The first argument of
//    method showColumn must be of type React.ElementRef<>", the
//    ComponentRef-vs-ElementRef gap). The Mac UI never renders
//    screens' native components (sidebar + <Slot /> layout; the Metro
//    config stubs its JS-side native components for macos bundles).
//
//  - 'FBReactNativeSpec': keyed by its codegen library name (the
//    executor filters on that name for react-native's
//    codegenConfig.libraries entries). This is react-native's OWN
//    core spec library: the app runs RN 0.88, whose core specs use
//    function-type interface properties the 0.83 parser rejects
//    (src/private/components/debuggingoverlay/specs/
//    DebuggingOverlayNativeComponent.js:39, "':' or '?' expected in
//    property type annotation"). Excluding it loses nothing on macOS:
//    native generation for FBReactNativeSpec is skipped whenever the
//    pre-generated copy exists, and react-native-macos ships exactly
//    that copy (node_modules/react-native-macos/React/
//    FBReactNativeSpec) generated from its own 0.83 core specs —
//    which is the core the Mac target actually links. The RN CLI
//    ignores this key in autolinking (verified: `react-native config`
//    under the flag exits 0 with an unchanged dependency list).
const MACOS_CODEGEN_EXCLUSIONS = [
  'react-native-screens',
  'FBReactNativeSpec',
];

const isMacosPodInstall = process.env.SIMDECK_MACOS_POD_INSTALL === '1';

module.exports = isMacosPodInstall
  ? {
      dependencies: Object.fromEntries(
        MACOS_CODEGEN_EXCLUSIONS.map((name) => [
          name,
          { platforms: { ios: null } },
        ]),
      ),
    }
  : {};
