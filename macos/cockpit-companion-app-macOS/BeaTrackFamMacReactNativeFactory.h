// Copyright 2026-present Joseph Gabay. All rights reserved.

#import <Foundation/Foundation.h>

// The factory lives in the React_RCTAppDelegate module (Swift already
// imports it as `React_RCTAppDelegate`). Import it as a module, NOT via
// a header path: `#import <React_RCTAppDelegate/RCTReactNativeFactory.h>`
// does not resolve in this build — the header is not symlinked under
// Pods/Headers/Public/React-RCTAppDelegate/ (proven: recording runs #4
// and #6 both died in the SwiftDriver bridging-header scan on the
// fallback `#import <React/RCTReactNativeFactory.h>`, even with
// -I Headers/Public/React-RCTAppDelegate and the module map passed in),
// while the module itself loads fine (the modulemap is passed via
// -fmodule-map-file). Do NOT reintroduce a __has_include header-path
// fallback.
@import React_RCTAppDelegate;

NS_ASSUME_NONNULL_BEGIN

/**
 A `RCTReactNativeFactory` that also installs the Expo runtime on macOS.

 The vanilla factory never assigns `RCTHost.runtimeDelegate`, so the
 callback that binds Expo's `EXAppContext` to the JS runtime never
 fires, `globalThis.expo` is never installed, and the JS bundle dies
 while it is being evaluated:

   Unhandled JS Exception: [runtime not ready]:
   TypeError: Cannot read property 'EventEmitter' of undefined

 (from `expo-modules-core`'s `EventEmitter.js`, which reads
 `globalThis.expo.EventEmitter` at module scope). The app then sits on
 a blank white window. On iOS this wiring is done by
 `ExpoReactNativeFactory`; this subclass performs the macOS half of
 the same job (see the .mm file). It is the ONLY reason this subclass
 exists — everything else is the stock factory behavior.
 */
@interface BeaTrackFamMacReactNativeFactory : RCTReactNativeFactory
@end

NS_ASSUME_NONNULL_END
