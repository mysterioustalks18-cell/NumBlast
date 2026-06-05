# Deploy NumBlast to Vercel — Step by Step

## One-time setup (do this now)

### Step 1 — Push to GitHub
Go to github.com → New repository → name it "numblast" → Public

Then in your terminal:
  git init
  git add .
  git commit -m "NumBlast v1.0"
  git branch -M main
  git remote add origin https://github.com/YOURUSERNAME/numblast.git
  git push -u origin main

### Step 2 — Connect to Vercel
1. Go to vercel.com → Add New Project
2. Import your "numblast" GitHub repo
3. Vercel auto-detects vercel.json
4. Click Deploy — done!

## Every update after that
  git add .
  git commit -m "your change"
  git push
Vercel auto-redeploys in ~2 minutes. Zero clicks.

## What vercel.json does
  buildCommand  → runs "npx expo export --platform web"
  outputDirectory → uploads the "dist/" folder
  rewrites      → handles React Router so refresh doesn't 404

## If build fails on Vercel
Add these environment variables in Vercel dashboard → Settings → Environment Variables:
  NODE_OPTIONS = --max-old-space-size=4096
  CI = false

## Your live URL will be
  https://numblast.vercel.app  (or similar)
  Share this with anyone — works on mobile browser too!
