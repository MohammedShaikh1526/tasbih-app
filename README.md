# Tasbi — Digital Tasbih & Dhikr PWA

A mobile-first, offline-capable Digital Tasbih and Dhikr tracker. No beads, no account, no ads, and no cloud storage. All records are kept in the browser's local IndexedDB database.

## Technology

- React + TypeScript + Vite
- Dexie.js over IndexedDB for durable local records
- Recharts for activity charts
- vite-plugin-pwa for installability and offline app-shell caching
- Lucide icons

## Run locally

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To make a production build:

```bash
npm run build
npm run preview
```

## Publish with GitHub

1. Create a new empty repository on GitHub.
2. On Windows 11, open the folder in VS Code or GitHub Desktop.
3. Commit and push the project files.
4. Deploy the repository to Vercel (recommended) or another static host that supports SPA fallback and HTTPS.
5. Open the deployed HTTPS URL on Android Chrome and choose **Add to Home screen** / **Install app**.

GitHub stores the source code; it does not itself turn source files into a mobile app. A deployed HTTPS site is needed for normal installation and service-worker offline support.

## Data and backups

- Tasbih definitions, count events, and sessions use separate IndexedDB tables.
- Counts are timestamped as ISO dates and are grouped by the device's local calendar day in the interface.
- Use Settings → Export JSON backup to save a complete backup.
- Restore merges by record ID and keeps unrelated local records; matching IDs are updated after confirmation.
- CSV export currently provides a per-Tasbih lifetime summary.

## Important implementation notes

This is a working first implementation, not a certified religious or production release. Browser reminders are permission-gated but scheduled reminder delivery is not yet implemented. Weekly/monthly target carry-forward, detailed calendar navigation, missed-target ledger, achievement rules, and robust timezone-change reconciliation remain future work. Do not treat browser notification permission alone as a scheduled reminder system. Before public release, add automated tests, accessibility review, cross-browser PWA testing, and a documented migration strategy.
