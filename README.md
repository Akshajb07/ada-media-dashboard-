# ADA Productions — Media Asset & Campaign Management Dashboard

An internal dashboard for tracking media production campaigns through
Planning → In Editing → Completed. Frontend-only: no backend, no database —
all data lives in the browser's `localStorage`, so it's simple to run for a
demo/evaluation and survives page refreshes.

## Tech stack
- React 18 + Vite
- Tailwind CSS
- lucide-react (icons)

## Project structure
```
ada-media-dashboard/
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── src/
    ├── main.jsx              # React entry point
    ├── App.jsx                # Top-level state + localStorage wiring
    ├── index.css              # Tailwind directives + theme CSS
    ├── data/
    │   └── initialData.js     # Seed campaigns shown on first run
    ├── utils/
    │   └── storage.js         # localStorage read/write helpers
    └── components/
        ├── Header.jsx
        ├── StatsCards.jsx
        ├── CampaignForm.jsx
        ├── CampaignGrid.jsx
        ├── CampaignCard.jsx
        └── StatusBadge.jsx
```

## How to run it locally

You need [Node.js](https://nodejs.org) (v18 or newer) installed.

1. **Unzip the project** and open a terminal in the `ada-media-dashboard` folder.

2. **Install dependencies** (this pulls in React, Vite, Tailwind, and
   lucide-react — all listed already in `package.json`, so one command
   installs everything):
   ```bash
   npm install
   ```

3. **Start the dev server:**
   ```bash
   npm run dev
   ```

4. Open the URL Vite prints in your terminal — usually:
   ```
   http://localhost:5173
   ```

That's it. No `.env` file, no database, no API keys.

### Building for production (optional)
```bash
npm run build      # outputs static files to /dist
npm run preview    # serve that build locally to double check it
```
The `/dist` folder can be deployed to any static host (Netlify, Vercel,
GitHub Pages, etc.) since there's no backend to configure.

## How the data persistence works
- On first load, `App.jsx` checks `localStorage` for a saved `ada_campaigns`
  key. If nothing is there yet, it pre-loads 3 realistic dummy campaigns
  from `src/data/initialData.js`.
- Every time you add a campaign, delete one, or change its status, React's
  `useEffect` in `App.jsx` re-saves the full list back to `localStorage`.
- Refreshing the page, or closing and reopening the browser tab, reloads
  exactly what you left behind.
- To reset back to the original 3 dummy campaigns, open your browser's dev
  tools → Application/Storage tab → clear the `ada_campaigns` key (or run
  `localStorage.removeItem('ada_campaigns')` in the console) and refresh.

## Features implemented
- **Header** — "ADA Productions" branding with subtitle.
- **Summary stats** — total campaigns, active edits, completed projects.
- **Add-campaign form** — title, client, category, status, deadline, with
  basic validation.
- **Campaign grid** — color-coded status badges (blue = Planning, amber =
  In Editing, green = Completed), inline status changes via dropdown, and
  delete per card.
- **Empty state** — friendly message when there are zero campaigns.
- **Persistence** — everything survives a refresh via `localStorage`.
