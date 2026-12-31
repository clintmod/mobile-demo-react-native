# mobile-demo-react-native

A tiny React Native app that ships through the same pipelines as [the Flutter one](https://github.com/clintmod/mobile-demo-flutter). They're in [mobile-workflows](https://github.com/clintmod/mobile-workflows).

The app shows its own version, build number and commit, so you can trace what's on the phone back to the code. The native side reads them from the signed app and passes them to the JavaScript, so the screen shows what was really built.

A button copies the version, build number and whole commit, ready to paste into a bug report. It uses [@react-native-clipboard/clipboard](https://github.com/react-native-clipboard/clipboard), which is Objective-C on iOS and Java on Android. So the pipelines have to build and sign someone else's native code, as they would for most real apps.

| File | When it runs |
|---|---|
| [check.yml](.github/workflows/check.yml) | Every pull request, and again on `main` after the merge |
| [release.yml](.github/workflows/release.yml) | When someone tags `main` with a version, like `v1.0.0` |
| [test-pipelines.yml](.github/workflows/test-pipelines.yml) | Before a change to the shared pipelines merges. `mise run test-release` in that repo starts it |

What this app keeps for itself: its ID, in `Appfile`, where its certificates live, in `Matchfile`, and the lines in [build.gradle](android/app/build.gradle) that read the version and the signing key. Its [Fastfile](fastlane/Fastfile) is two lines.

## Trying it

```sh
mise install       # Ruby, Node and Java, at the versions this app uses
mise run setup     # gems, JavaScript packages, and on a Mac, React Native's iOS frameworks
mise run check     # what a pull request runs: format, lint, types, tests
npm run ios        # or npm run android
```

The tests put the real screen up with [React Native Testing Library](https://github.com/callstack/react-native-testing-library) and check what someone would see. They run in Node, without a phone, so [jest.setup.js](jest.setup.js) stands in for the clipboard's native half. Only the builds show that the native half compiles.

[mise](https://mise.jdx.dev) installs the tools and runs the tasks. Both are in [mise.toml](mise.toml). It can't install Xcode. The version CI uses is in [.xcode-version](.xcode-version).

iOS uses Swift Package Manager, not CocoaPods. It's React Native's default now, and CocoaPods stopped taking new versions of libraries in December 2026. `react-native spm update` writes `ios/build`, which isn't committed, and `ios/ReactNativeSPM`, which is. Run it after adding a native library or updating React Native.

## Releasing

`mise run release v1.0.0` tags `main`, and the tag starts the release. The tag is the version, so there's no file to raise first.

Both platforms get the same version and build number. After the scan, iOS waits for someone to approve the `beta` environment, then goes to TestFlight. **Android stops after the scan,** because this app has no Play listing.
