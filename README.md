# NQ Trading Journal

Dark-theme trading journal + dashboard (win rate, streaks, net PnL, TP/SL, risk, plan, mistakes, notes, TradingView chart links, monthly bars). Plain HTML/CSS/JS - no build step.

## Files
- `index.html`, `style.css`, `app.js` - the website
- `data/trades.json` - **all your trades live here**
- `assets/favicon.svg` - icon
- `vercel.json`, `package.json` - deployment config

## Run locally
```
npm install
npm run dev      # http://localhost:3000
```

## Deploy (GitHub + Vercel)
1. Create a GitHub repo and push this folder (`git init`, `git add .`, `git commit -m "journal"`, `git remote add origin <url>`, `git push -u origin main`).
2. On vercel.com: **Add New > Project**, import the repo. Framework preset: **Other**. Leave Build Command and Output Directory empty. Click **Deploy**.
3. Optional: Project Settings > Domains to rename the URL (e.g. `nq-journal.vercel.app`).

## Daily update
1. Open `https://YOUR-SITE.vercel.app/#edit` once in your own browser. This turns on edit mode (add trades, risk, TP/SL, followed plan, mistakes, notes, chart links, delete).
2. Make your changes - they are kept in your browser.
3. Click **Download trades.json**, replace `data/trades.json` in the repo (GitHub web: Add file > Upload files), and commit. Vercel redeploys in ~30 seconds and everyone sees the update.

Visitors who open the plain link get a **read-only** view. Anything they type via `#edit` is stored only in their own browser and never reaches your site.
To go back to read-only on your own browser, open `/#view`.

Note: edit mode is a convenience, not a password. The public site only changes when you commit `data/trades.json`.
