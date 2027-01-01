# BizFit

BizFit is a responsive business fitness assessment and membership recommendation app.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Deploy to Cloudflare Pages using the GitHub repository:
- Framework preset: Vite
- Build command: `npm run build`
- Build output directory: `dist`

## Callback lead storage (Cloudflare D1)
1. Create a D1 database in Cloudflare named `bizfit-leads`.
2. Run `migrations/0001_callback_leads.sql` in its Console.
3. In the Cloudflare Pages project, add a D1 binding named `BIZFIT_DB` pointing to that database.

Until D1 is connected, callback requests show a confirmation in the demo UI but are not stored. Configure the D1 binding before collecting real leads.
