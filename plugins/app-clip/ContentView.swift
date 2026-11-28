import StoreKit
import SwiftUI

// MARK: - App Store ID
// EMPTY on purpose: no App Store Connect record exists for SimDeck yet,
// so there is no App Store ID to point the overlay at. Fill this in once
// the record is created; while it is empty the "Get the Full App" button
// is hidden (same conditional shape as Flight Journal's clip).
private let appStoreID = ""

// MARK: - View

/// The SimDeck App Clip: a tiny, dependency-free SwiftUI app — it does
/// NOT embed React Native (a React Native clip is ~40 MB thinned, over
/// Apple's 15 MB App Clip limit; ITMS-90865 hit Motivation's RN clip,
/// Nov 10 2026).
///
/// The clip shows a small taste of a sim flight briefing — route, cruise
/// and live weather at a glance — and hands the user off to the full app
/// (App Store overlay / deep link), nothing more.
struct ContentView: View {
  /// The URL that launched this clip, if any (App Clip Code / link).
  let invocationURL: URL?

  @State private var showAppStoreOverlay = false

  var body: some View {
    ZStack {
      Color(red: 0.04, green: 0.05, blue: 0.08).ignoresSafeArea()
      ScrollView {
        VStack(spacing: 28) {
          header
          teaserSection
          actionsSection
          footer
        }
        .padding(.horizontal, 24)
        .padding(.vertical, 32)
      }
    }
    .preferredColorScheme(.dark)
    .appStoreOverlay(isPresented: $showAppStoreOverlay) {
      SKOverlay.AppConfiguration(appIdentifier: appStoreID, position: .bottom)
    }
  }

  private var header: some View {
    VStack(spacing: 10) {
      Text("✈️")
        .font(.system(size: 44))
      Text("SIMDECK")
        .font(.system(size: 22, weight: .black))
        .tracking(3)
        .foregroundColor(.white)
      Text("Your sim cockpit, in your pocket.")
        .font(.system(size: 15, weight: .medium))
        .foregroundColor(Color(white: 0.65))
        .multilineTextAlignment(.center)
    }
  }

  private var teaserSection: some View {
    VStack(spacing: 12) {
      teaserRow(label: "Route", value: "KJFK → KBOS")
      teaserRow(label: "Cruise", value: "FL350")
      teaserRow(label: "METAR KJFK", value: "VFR · 10 SM", good: true)
      teaserRow(label: "Wind", value: "270° at 12 kt")
    }
    .padding(16)
    .background(Color(white: 0.08))
    .cornerRadius(16)
  }

  private func teaserRow(label: String, value: String, good: Bool? = nil) -> some View {
    HStack {
      Text(label)
        .font(.system(size: 15, weight: .medium))
        .foregroundColor(Color(white: 0.65))
      Spacer()
      Text(value)
        .font(.system(size: 15, weight: .bold))
        .foregroundColor(good == true ? Color(red: 0.3, green: 0.85, blue: 0.5) : .white)
    }
  }

  private var actionsSection: some View {
    VStack(spacing: 12) {
      // TODO: wire the deep link (cockpitcompanion://) once the main app's
      // link handling is in place. For now the clip is a teaser only.
      if !appStoreID.isEmpty {
        Button("Get the Full App") {
          showAppStoreOverlay = true
        }
        .font(.system(size: 17, weight: .bold))
        .foregroundColor(.black)
        .frame(maxWidth: .infinity)
        .padding(.vertical, 14)
        .background(Color(red: 0.13, green: 0.83, blue: 0.93))
        .cornerRadius(12)
      }
      Text("SimBrief briefings, live weather, free FAA charts, flight tracking and checklists.")
        .font(.system(size: 14))
        .foregroundColor(Color(white: 0.55))
        .multilineTextAlignment(.center)
    }
  }

  private var footer: some View {
    Text("SimDeck · The flight-sim cockpit companion.")
      .font(.system(size: 12))
      .foregroundColor(Color(white: 0.45))
      .multilineTextAlignment(.center)
  }
}
