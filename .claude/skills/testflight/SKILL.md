---
name: testflight
description: Use when shipping kasane to iOS testers through TestFlight, such as friends and family, building with EAS, submitting to App Store Connect, or adding testers. Also use when an upload is rejected for a build number or bundle ID problem.
---

# TestFlight

`eas.json` uses `appVersionSource: remote` with `autoIncrement` on the production profile, so EAS owns `ios.buildNumber`. Never hand-edit a build number. The marketing version still comes from `app.json` (`expo.version`), so it must match `package.json` before a build.

## One-time setup (the user does these; they need Apple credentials)

1. Enrol in the Apple Developer Program ($99/year).
2. Decide the bundle ID. `app.netlify.kasane` is a placeholder and **cannot change once the app exists in App Store Connect**. Set `expo.ios.bundleIdentifier` in `app.json` first.
3. `bunx eas login`, then `bunx eas init` to link the project.
4. Create the app record in App Store Connect with that bundle ID (or let `eas submit` prompt to).

Never run Apple login steps for the user and never commit `.p8`, `.p12`, or `.mobileprovision` files (already gitignored).

## Each release

```bash
grep '"version"' package.json app.json     # must match
bun run system-check
bunx eas build -p ios --profile production
bunx eas submit -p ios --latest
```

Processing in App Store Connect takes 5 to 30 minutes. The build then appears under TestFlight.

## Testers

| Group    | Limit  | Review                     | How                                                      |
| -------- | ------ | -------------------------- | -------------------------------------------------------- |
| Internal | 100    | None, available at once    | Add App Store Connect users, they install via TestFlight |
| External | 10,000 | Beta App Review, 1st build | Create a group, enable a public link or invite by email  |

For friends and family use an external group with a public link. Answer the export compliance question once (kasane uses only standard HTTPS, so it is exempt); set `ITSAppUsesNonExemptEncryption` to `false` in `expo.ios.infoPlist` to stop the prompt.

Builds expire after 90 days.

## Gotchas

| Mistake                                       | Result                                                  |
| --------------------------------------------- | ------------------------------------------------------- |
| Marketing version out of sync with npm        | Testers see a stale version. This has already happened. |
| Changing the bundle ID after the first upload | Needs a brand new app record and loses testers.         |
| Using the `preview` profile for TestFlight    | Internal ad-hoc build, cannot be submitted.             |
