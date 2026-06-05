# NumBlast — Deploy Checklist
## 3 things to fill in before building

### 1. Bundle ID (app.json)
Open app.json and replace both lines:
  "bundleIdentifier": "com.yourname.numblast"   ← iOS
  "package": "com.yourname.numblast"             ← Android

Use your real name: com.rahul.numblast, com.priya.numblast, anything unique.

### 2. EAS Project ID (app.json)
Run this once after login:
  eas login
  eas init
It auto-fills "projectId" in app.json. Nothing to type manually.

### 3. Apple/Google submit details (eas.json)
Fill these in eas.json under "submit":
  appleId          → your Apple ID email
  ascAppId         → found in App Store Connect after creating the app record
  appleTeamId      → found at developer.apple.com/account → Membership
  serviceAccountKeyPath → download from Google Play Console → Setup → API access

---

## Full deploy sequence (copy-paste)

# Install tools (once)
npm install -g eas-cli
eas login

# Link project (once)
eas init

# Test on your phone first (free, instant)
npx expo start
# Scan QR with Expo Go app

# Build for stores
eas build --platform android --profile production
eas build --platform ios     --profile production

# Submit to stores
eas submit --platform android
eas submit --platform ios

---

## Timeline
Day 1  → fill 3 values, run eas build
Day 1  → Android live on Play Store internal testing (2-3 hrs)
Day 2  → Android live on Play Store production
Day 3-5 → iOS approved by Apple review

## Costs
Apple Developer: $99/year   → developer.apple.com/programs
Google Play:     $25 once   → play.google.com/console
Expo EAS Build:  Free tier (30 builds/month) → expo.dev/pricing
