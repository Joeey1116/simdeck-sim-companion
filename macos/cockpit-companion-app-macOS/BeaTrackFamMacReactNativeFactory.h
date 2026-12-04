// Copyright 2026-present Joseph Gabay. All rights reserved.

#import <Foundation/Foundation.h>

@class RCTReactNativeFactory;
@protocol RCTReactNativeFactoryDelegate;

NS_ASSUME_NONNULL_BEGIN

/**
 Creates the macOS React Native factory (see the .mm file).

 The factory subclass installs the Expo runtime at startup: the vanilla
 `RCTReactNativeFactory` never assigns `RCTHost.runtimeDelegate`, so the
 callback that binds Expo's `EXAppContext` to the JS runtime never
 fires, `globalThis.expo` is never installed, and the JS bundle dies
 while it is being evaluated (`Unhandled JS Exception: [runtime not
 ready]: TypeError: Cannot read property 'EventEmitter' of undefined`).
 The app then sits on a blank white window. On iOS this wiring is done
 by `ExpoReactNativeFactory`; this factory performs the macOS half of
 the same job.

 The class itself lives ONLY in the .mm file, and Swift only ever sees
 this function. That split is deliberate: the class header must import
 `RCTReactNativeFactory`, and that import does not resolve in the
 SwiftDriver bridging-header scan — a header-path import fails there
 (recording runs #4 and #6) and is not reachable by any header search
 path in this build at all (recording run #9: plain clang CompileC of
 the .mm fails on it too). The .mm reaches the class through the module
 (`@import React_RCTAppDelegate;`, with `-fcxx-modules` enabled on the
 macOS target). This header imports nothing but Foundation, so the
 bridging-header scan cannot fail on it. Do NOT move the class
 declaration back here.
 */
RCTReactNativeFactory *BeaTrackFamCreateMacReactNativeFactory(id<RCTReactNativeFactoryDelegate> delegate);

NS_ASSUME_NONNULL_END
