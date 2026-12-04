// Copyright 2026-present Joseph Gabay. All rights reserved.

#import "BeaTrackFamMacReactNativeFactory.h"

#import <ExpoModulesCore/EXHostWrapper.h>

// When using xcframeworks, the generated Swift
// header is inside ExpoModulesCore module. Otherwise, it's available only
// locally with double-quoted imports.
#if __has_include(<ExpoModulesCore/ExpoModulesCore-Swift.h>)
#import <ExpoModulesCore/ExpoModulesCore-Swift.h>
#else
#import "ExpoModulesCore-Swift.h"
#endif

// NOTE: do NOT `#import <ReactCommon/RCTHost.h>` here. Its include
// graph reaches `<folly/dynamic.h>`, whose fmt definitions land in
// this TU as strong symbols — recording run #14 failed the x86_64
// link with 21 duplicate `fmt::v12` symbols between this .o and
// libfmt.a (format.o). The `RCTHost` type, its `runtimeDelegate`
// property and the `RCTHostRuntimeDelegate` protocol are already
// visible through `@import React_RCTAppDelegate;` below (the module's
// umbrella imports RCTHost.h), and a module import does not emit those
// definitions into this TU — so the textual import is both
// unnecessary and the thing that breaks the link. Do NOT re-add it.
#import <react/renderer/runtimescheduler/RuntimeSchedulerBinding.h>

// Do NOT `#import <ExpoModulesCore/EXReactSchedulerDispatch.h>`: its
// declarations are not visible from this target. The header lives in
// the ExpoModulesCore module (pulled in via EXHostWrapper.h) but the
// module's umbrella does not export it — recording run #12 failed with
// "'createReactSchedulerHandle' must be declared before it is used"
// plus the note "declaration here is not visible" pointing at the
// header itself. Declare the two functions directly, with the exact
// signatures from that header (expo-modules-core 58.2.0,
// ios/JS/EXReactSchedulerDispatch.h); the definitions link from the
// ExpoModulesCore pod.
namespace expo {
void *createReactSchedulerHandle(const std::shared_ptr<facebook::react::RuntimeScheduler> &scheduler);
void dispatchOnReactScheduler(void *schedulerHandle, int priority, void (^callback)()) noexcept;
} // namespace expo

// The class declaration lives here, in the .mm — NOT in the .h. The .h
// is imported by the bridging header, and a header-path import does not
// resolve in the SwiftDriver bridging-header scan (recording runs
// #4/#6). The module is the only working access path: this .mm uses
// `@import React_RCTAppDelegate;`, which needs C++ modules enabled —
// the macOS target sets `-fcxx-modules` in OTHER_CPLUSPLUSFLAGS
// (Debug + Release). Do NOT switch this back to a header-path import:
// `React_RCTAppDelegate/RCTReactNativeFactory.h` is not reachable by
// any header search path in this build (recording run #9 proved it
// fails in plain clang CompileC too).
@import React_RCTAppDelegate;

@interface BeaTrackFamMacReactNativeFactory : RCTReactNativeFactory
@end

@interface BeaTrackFamMacReactNativeFactory () <RCTHostRuntimeDelegate>
@end

@implementation BeaTrackFamMacReactNativeFactory {
  EXAppContext *_appContext;
}

#pragma mark - RCTHostDelegate

- (void)hostDidStart:(nonnull RCTHost *)host
{
  // `RCTHost` calls `hostDidStart:` synchronously right after creating
  // its `RCTInstance`, before the instance loads the bundle and
  // initializes the JS runtime — so assigning the runtime delegate
  // here is early enough for `host:didInitializeRuntime:` to fire.
  // (Expo's own `EXReactNativeFactory` does exactly this under
  // TARGET_OS_OSX — and it does NOT call super: the base
  // `hostDidStart:` only forwards to the factory delegate, and the
  // selector isn't even visible on `RCTReactNativeFactory`'s public
  // interface, so a super call doesn't compile.) The factory is
  // retained by the app delegate for the app's lifetime, which keeps
  // the host's weak `runtimeDelegate` reference alive.
  host.runtimeDelegate = self;
}

#pragma mark - RCTHostRuntimeDelegate

// [JS thread]
- (void)host:(nonnull RCTHost *)host didInitializeRuntime:(facebook::jsi::Runtime &)runtime
{
  // Mirrors `ExpoReactNativeFactory` (EXReactNativeFactory) on iOS.
  // Bind this callback to the context it creates: the factory outlives
  // any single `RCTHost`, so a reload can run this callback for the
  // incoming host while the outgoing host's callback is still in
  // flight on its own JS thread.
  EXAppContext *appContext = [[EXAppContext alloc] init];
  _appContext = appContext;

  // Resolve the React runtime scheduler so ExpoModulesJSI can dispatch
  // work onto the JS thread. Doing it here (rather than inside the
  // xcframework) keeps React-runtimescheduler symbols out of the
  // prebuilt ExpoModulesJSI.framework.
  //
  // The handle references the scheduler weakly, so dispatching after
  // the React instance tore it down (e.g. on reload) drops the task
  // instead of calling into freed memory. The two scheduler functions
  // are forward-declared above (see the note there) — their signatures
  // match `EXReactSchedulerDispatch.h` in expo-modules-core.
  // If RN didn't install a RuntimeSchedulerBinding for some reason,
  // pass nullptr for both. AppContext.setRuntime falls back to a
  // synchronous no-op scheduler so the app still launches; modules
  // that require async dispatch can gate on
  // `JavaScriptRuntime.supportsAsyncScheduling`.
  auto binding = facebook::react::RuntimeSchedulerBinding::getBinding(runtime);
  auto scheduler = binding ? binding->getRuntimeScheduler() : nullptr;
  void *schedulerHandle = expo::createReactSchedulerHandle(scheduler);

  // `setRuntime` triggers `AppContext.prepareRuntime()`, which
  // installs `globalThis.expo` (including `globalThis.expo.EventEmitter`)
  // before the bundle is evaluated.
  [appContext setRuntime:&runtime
               scheduler:schedulerHandle
                dispatch:schedulerHandle ? reinterpret_cast<const void *>(&expo::dispatchOnReactScheduler) : nullptr];
  [appContext setHostWrapper:[[EXHostWrapper alloc] initWithHost:host]];

  [appContext registerNativeModules];
}

@end

RCTReactNativeFactory *BeaTrackFamCreateMacReactNativeFactory(id<RCTReactNativeFactoryDelegate> delegate)
{
  return [[BeaTrackFamMacReactNativeFactory alloc] initWithDelegate:delegate];
}
