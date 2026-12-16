# Lib Publish Test

A desktop and Android app built with [Tauri v2](https://v2.tauri.app/) and a vanilla frontend.

## Project layout

- `src/` - frontend source. The UI calls the Rust command `greet`.
- `src-tauri/` - Rust backend, Tauri configuration and app icons.
- `src-tauri/src/lib.rs` - Rust commands and app setup. Add commands here and register them in `invoke_handler`.
- `.github/workflows/build.yml` - cloud builds for desktop installers and Android.

## Local development

Install [Node.js](https://nodejs.org/) 20.19+ and [Rust](https://rustup.rs/), then run:

~~~bash
npm install
npm run tauri dev
~~~

Build the desktop app for your current platform:

~~~bash
npm run tauri build
~~~

The installers are written to `src-tauri/target/release/bundle/`.
On Linux, install the Tauri system dependencies first (`libwebkit2gtk-4.1-dev`,
`libappindicator3-dev`, `librsvg2-dev`, `patchelf`).

## Android

Android builds need Java 17+, the Android SDK, the Android NDK and the Rust Android targets.
They are preinstalled on GitHub Actions runners, except for the setup steps in the workflow.

~~~bash
npm install
npm run android:init
npm run tauri icon src-tauri/icons/app-icon.png
npm run tauri android build -- --debug --apk --target aarch64
~~~

The APK is written to `src-tauri/gen/android/app/build/outputs/apk/`.
A debug APK is signed with the debug key, so you can install it on a device.
For the Play Store, configure a release signing key and build with `--apk` or `--aab` without `--debug`.

## GitHub Actions builds

The workflow in `.github/workflows/build.yml` runs on manual dispatch, on pushes to
the `release` branch, and on `v*` tags.

- Desktop job: builds Windows, macOS (Apple Silicon and Intel) and Linux installers,
  then creates a draft GitHub release with the bundles.
- Android job: builds an Android debug APK and uploads it as the `android-apk` workflow artifact.

To publish the project, push it to a GitHub repository, open the **Actions** tab,
select **Build Tauri app**, and run the workflow. Set the workflow permissions to
**Read and write** under **Settings > Actions > General** so the desktop job can create a release.
