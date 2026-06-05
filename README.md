# NumBlast v1.0

> Hybrid-casual number merge puzzle — build once, run forever.
> No backend. No server costs. Full offline support. Ready for App Store + Play Store.

---

## 🚀 Quick Start (5 minutes)

### 1. Prerequisites
```bash
# Install Node.js (v18+) from https://nodejs.org
# Install Expo CLI
npm install -g expo-cli eas-cli
```

### 2. Install & Run
```bash
cd numblast
npm install
npx expo start
```

Scan the QR code with **Expo Go** on your phone (iOS or Android).
The game runs immediately — no simulators needed.

---

## 📁 Project Structure

```
numblast/
├── App.js                      # Root: navigation, save state
├── app.json                    # Expo config (name, icons, bundle ID)
├── package.json
├── babel.config.js
└── src/
    ├── constants/
    │   ├── theme.js             # All colors, spacing, typography
    │   └── game.js              # Game rules, buildings, achievements
    ├── utils/
    │   ├── gameLogic.js         # Pure game engine (no UI)
    │   └── storage.js           # AsyncStorage save/load
    ├── hooks/
    │   └── useGame.js           # Central game state hook
    ├── components/
    │   ├── Tile.js              # Single animated tile
    │   ├── Board.js             # 6×6 grid
    │   ├── QueueRow.js          # 3 upcoming tiles
    │   ├── HUD.js               # Score/level/combo/progress
    │   └── PowerUps.js          # Bomb/Wild/Freeze/Hint buttons
    └── screens/
        ├── PlayScreen.js        # Main game screen
        ├── CityScreen.js        # Meta city builder
        ├── DailyScreen.js       # Daily challenge + streak
        ├── LeaderboardScreen.js # Weekly ranks
        └── GoalsScreen.js       # Achievements
```

---

## 🎮 How to Play

1. Tap a tile from the **Next** queue
2. Tap any **empty cell** on the board to place it
3. When **3 or more** same-value tiles touch, they merge into the next power of 2
4. Chain merges for **combo multipliers**
5. Use **power-ups** to break out of tough spots:
   - 💥 **Bomb** — clears a 3×3 area
   - ✨ **Wild** — morphs a tile to match its strongest neighbor
   - ❄️ **Freeze** — locks a tile so it matches anything
   - 💡 **Hint** — highlights the best placement (free)
6. Level up to unlock harder (higher-value) tiles and more moves

---

## 🏗️ What's Included (V1)

| Feature              | Status |
|----------------------|--------|
| 6×6 merge grid       | ✅     |
| Queue-based placement| ✅     |
| Bomb / Wild / Freeze | ✅     |
| Combo chain system   | ✅     |
| Level progression    | ✅     |
| City meta-layer (9 buildings) | ✅ |
| Daily challenge + streak | ✅  |
| Simulated leaderboard | ✅    |
| 10 achievements      | ✅     |
| Local save (AsyncStorage) | ✅ |
| Haptic feedback      | ✅     |
| Dark cinematic UI    | ✅     |
| Offline-first        | ✅     |
| No backend required  | ✅     |

---

## 📱 Publishing to App Store / Play Store

### Step 1 — Update app.json
```json
{
  "expo": {
    "name": "NumBlast",
    "ios": { "bundleIdentifier": "com.YOURNAME.numblast" },
    "android": { "package": "com.YOURNAME.numblast" }
  }
}
```

### Step 2 — Add real icons
Replace placeholder files:
- `assets/icon.png` — 1024×1024px
- `assets/splash.png` — 1284×2778px
- `assets/adaptive-icon.png` — 1024×1024px

### Step 3 — Build
```bash
# Login to Expo
eas login

# Configure builds
eas build:configure

# Build for both platforms
eas build --platform all

# Submit to stores
eas submit --platform ios
eas submit --platform android
```

---

## 🔥 V2 Roadmap (when you have real users)

Add these **only after** you have 1,000+ daily active users:

| Feature              | Tech           | Effort |
|----------------------|----------------|--------|
| Real global leaderboard | Firebase Firestore | 1 weekend |
| Cross-device sync    | Firebase Auth + Firestore | 1 weekend |
| Daily seed from server (anti-cheat) | Firebase Functions | 1 day |
| Push notifications (streak reminder) | Expo Notifications | 1 day |
| Rewarded ads (earn power-ups) | Google AdMob | 2 days |
| IAP power-up packs   | expo-in-app-purchases | 3 days |

---

## 💰 Monetization (V1 ready, no code changes needed)

The game is **monetization-ready** from day one:

- **Rewarded video ads** — watch ad to earn +1 bomb/wild/freeze
- **IAP power-up packs** — buy 10-bomb bundles
- **Premium no-ads** — one-time IAP

All three require only adding `expo-ads-admob` and `expo-in-app-purchases` and wiring them to the existing power-up counts. The UX hooks are already designed around it.

---

## 📊 Target Metrics

| Metric      | Target    | Industry avg |
|-------------|-----------|--------------|
| D1 Retention| 50%+      | 35–40%       |
| D7 Retention| 20%+      | 12–15%       |
| D30 Retention| 8–10%   | 5–7%         |
| Sessions/day| 4+        | 3–4          |
| Session length| 4–8 min | 3–5 min     |

---

## 🧠 The Addiction Formula

NumBlast is engineered around 7 psychological hooks:

1. **Variable reward** — unpredictable cascades = dopamine
2. **Exponential numbers** — 2→1024 triggers magnitude satisfaction
3. **Near-miss pressure** — almost-wins are more motivating than wins
4. **Mastery progression** — players genuinely improve
5. **Social identity** — leaderboard rank becomes personal
6. **Daily appointment** — streak loss aversion
7. **Zero-friction retry** — instant new game = maximum replays

---

Built with ❤️ using Expo + React Native. No servers. No subscriptions. Ship it.
