# Install on a phone, without an app store

The app is a web app that installs to the home screen (a PWA). No App Store, no Play Store, no review.
It needs to be online at an HTTPS address first. See docs/SETUP-GITHUB.md, step 7.

## iPhone
1. Open the address in **Safari**.
2. Tap the Share button.
3. Tap **Add to Home Screen**.
The Bloq.X icon appears. It opens full screen, like an app.

## Android
1. Open the address in **Chrome**.
2. Tap the menu (three dots).
3. Tap **Install app** or **Add to Home screen**.

## What works and what does not
| | Installed web app |
|---|---|
| Camera and photo library | Yes |
| Full screen, own icon | Yes |
| Works with weak signal after first load | Yes (app files are cached) |
| Updates | Automatic on next open |
| Live AR, room scan (LiDAR) | No. Needs a native app |

## If we later need a native app
- **Android:** an APK file can be installed directly. No store needed.
- **iPhone:** Apple does not allow free installs. The realistic routes are TestFlight (testers install through Apple's TestFlight app) or ad hoc builds for registered devices. Both need a paid Apple Developer account.
The same web code can be wrapped as a native app (for example with Capacitor) when live AR is worth it.
