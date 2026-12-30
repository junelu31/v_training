# Lilt for iPhone

This folder is a native iPhone app for **Lilt Drive**. It is meant for June’s MacBook Air and a **free Apple ID Personal Team**. You do not need a paid Apple Developer account.

The website stays the same. This app talks to the live site at [https://lilt.junelu31.workers.dev/](https://lilt.junelu31.workers.dev/) with the same account.

Drive in this app uses the iPhone microphone and speaker directly. That is what lets Aurora keep coaching after the screen locks, or while another app is in front. Safari cannot do that.

A free Personal Team **cannot** use TestFlight, push notifications, iCloud, or Sign in with Apple. The install on the phone **expires every 7 days**. Reinstalling is normal. The steps are at the bottom of this page.

---

## 1. Install Xcode

1. On the Mac, open the **App Store**.
2. Search for **Xcode**.
3. Click **Get** or the cloud icon, then wait. Xcode is large.
4. Open Xcode once. If it asks to install extra components, click **Install** and wait.
5. If Xcode asks you to agree to a license, agree.

You need Xcode 15 or newer. iOS 17 or newer on the iPhone is enough.

---

## 2. Sign in with your Apple ID

1. Open **Xcode**.
2. In the menu bar click **Xcode**, then **Settings…** (on older macOS this is **Preferences…**).
3. Click **Accounts**.
4. Click the **+** button at the bottom left.
5. Choose **Apple ID**, then sign in with the same Apple ID you use on the iPhone.
6. Close Settings.

You should see your name and **Personal Team**. That is the free team.

---

## 3. Get this project onto the Mac

You only need the project files. Pick **one** of these.

### Easier: download a ZIP from GitHub

1. Open [https://github.com/junelu31/v_training](https://github.com/junelu31/v_training) in Safari.
2. Click the green **Code** button.
3. Click **Download ZIP**.
4. Open the Downloads folder and double-click the ZIP. A folder appears, often named `v_training-main`.
5. Move that folder somewhere easy, such as Documents.

### Or: GitHub Desktop

1. Install [GitHub Desktop](https://desktop.github.com/).
2. Sign in.
3. Clone `junelu31/v_training`.
4. Remember the folder GitHub Desktop used.

You do not need to type git commands.

---

## 4. Open the iPhone project

1. Open the project folder.
2. Open the **`ios`** folder.
3. Double-click **`Lilt.xcodeproj`**. Not the website files. The file with the blue Xcode icon.
4. If macOS asks whether to open it, click **Open**.
5. Wait until Xcode finishes loading. The first time can take a minute.

---

## 5. Pick your Personal Team

1. In the left sidebar, click the blue **Lilt** project icon at the top.
2. Under **TARGETS**, click **Lilt**.
3. Click **Signing & Capabilities**.
4. Leave **Automatically manage signing** checked.
5. Open the **Team** menu and choose your **Personal Team**. It often looks like your name plus “(Personal Team)”.
6. If Xcode says the bundle ID is unavailable, change **Bundle Identifier** to something unique, for example `dev.yourname.lilt`. Use only letters, numbers, dots, and hyphens. Do not use spaces.

The project ships with `dev.lilt.iphone`. Change it only if Xcode asks you to.

Do **not** add iCloud, Push Notifications, Sign in with Apple, or App Groups. A free team cannot use those, and this app does not need them.

---

## 6. Connect the iPhone

1. Plug the iPhone into the Mac with a cable.
2. Unlock the iPhone.
3. If the iPhone asks **Trust This Computer?**, tap **Trust** and enter the passcode.
4. If the Mac asks to trust the iPhone, allow it.

---

## 7. Turn on Developer Mode

This appears the first time you try to run an app you built yourself.

1. On the iPhone open **Settings**.
2. Tap **Privacy & Security**.
3. Scroll down and tap **Developer Mode**.
4. Turn **Developer Mode** on.
5. Restart the iPhone when it asks.
6. After the restart, unlock the phone and tap **Turn On**.

If you do not see Developer Mode yet, continue to the next section and try Run once. Then look again.

---

## 8. Run Lilt on the iPhone

1. In Xcode, look at the top toolbar.
2. Click the device menu (it may say a simulator name).
3. Choose **your iPhone**, not a simulator.
4. Click the **Play** button (triangle) or press **Command-R**.
5. Wait. The first build can take several minutes.
6. If Xcode says the app could not launch because the developer is not trusted, do section 9, then press Play again.

The first time Drive starts, iOS asks to use the microphone. Tap **Allow**. After that, opening Lilt starts Drive with no extra tap.

Sign in with the same email and password as the website.

---

## 9. Trust the developer profile

1. On the iPhone open **Settings**.
2. Tap **General**.
3. Tap **VPN & Device Management**.
4. Under **Developer App**, tap your Apple ID.
5. Tap **Trust**.
6. Open **Lilt** from the Home Screen.

---

## 10. Siri and Shortcuts

After Lilt has been opened once:

1. Say **“Hey Siri, Start Lilt”**.
2. To stop and give the car back to music, say **“Hey Siri, Stop Lilt”** or **“Hey Siri, End Lilt practice”**.

Siri uses the app name. Keep the Home Screen name **Lilt** so those phrases match. If you rename the app, say the new name instead.

If Siri does not know the phrase yet:

1. Open the **Shortcuts** app.
2. Tap **App Shortcuts** or search for **Lilt**.
3. Add **Start Lilt** and **Stop Lilt**.
4. You can also make a shortcut named Start Lilt that runs the Start Lilt action.

Stop Lilt fully turns off the microphone and audio session so music can resume.

---

## 11. Using Drive in the car

1. Connect the iPhone to the car Bluetooth or CarPlay as usual.
2. Open Lilt, or say **Start Lilt**.
3. Allow the microphone if asked.
4. Aurora speaks the phrase. Repeat it. She coaches, then continues.
5. You can lock the screen. Drive should keep listening and speaking.
6. A phone call or Siri pauses Lilt. When that ends, Lilt tries to resume.
7. When you are done, tap **End practice** or say **Stop Lilt**.

Say the same commands as the website: next phrase, say it again, pause, how am I doing, switch voice, Aurora, Bella, or end practice.

**Focus** draws the pitch and resonance lanes. **Breath** plays the short inhale before a practice phrase.

---

## 12. Reinstall every 7 days

A free Personal Team profile expires after **7 days**. The app icon may stay, but Lilt will refuse to open.

1. Plug the iPhone into the Mac.
2. Open `ios/Lilt.xcodeproj` in Xcode.
3. Choose your iPhone in the device menu.
4. Confirm **Personal Team** is still selected under Signing & Capabilities.
5. Press **Play**.
6. If needed, trust the developer again under **Settings → General → VPN & Device Management**.

You do not need to sign in to Lilt again unless the website session expired. Progress stays on the same account.

If Xcode says the provisioning profile expired, press Play again. That creates a new 7-day profile.

---

## What this app is

- Native SwiftUI, iOS 17+.
- Background audio mode, so Drive can run with the screen locked.
- The same Drive phrases, Aurora clips, grading, word drills, voice commands, and Focus lanes as the website.
- Progress syncs through the same `/api` account.

The website and Worker were not changed for this app. The iPhone app sends the site’s Origin header so the existing login and save checks still pass.

## Limits

- Free Personal Team only: no TestFlight, no paid capabilities, 7-day reinstall.
- Locked-screen, Bluetooth, CarPlay, and call recovery need a real iPhone. The simulator cannot prove those.
- The first microphone Allow sheet is required by iOS. After that, opening the app starts Drive without a tap.
- Clips download from the live site the first time they play, then stay in the app cache.

## For developers

Rebuild the Drive engine after changing the website Drive modules:

```bash
node ios/engine/bundle.mjs
node --test ios/engine/drive-native.test.mjs
```

Build without signing:

```bash
xcodebuild -project ios/Lilt.xcodeproj -scheme Lilt -destination 'generic/platform=iOS' -configuration Debug CODE_SIGNING_ALLOWED=NO CODE_SIGNING_REQUIRED=NO
```
