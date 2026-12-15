# NeuroTech @ UCSB

Website for NeuroTech @ UCSB, built with Next.js (App Router) and TypeScript.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Where things live

- `content/` — all page text, project entries, navbar links, FAQs, and club contact/social settings (`homepage.ts`, `projects.ts`, `about.ts`, `explore.ts`, `publishing.ts`, `navigation.ts`, `site-settings.ts`)
- `app/icon.png` — club logo used in the favicon, navbar, and footer
- `app/styles/theme.css` — site colors, fonts, and spacing tokens
- `app/` — pages and CSS (`page.tsx`, `about/`, `projects/`, `explore/`, `publications/`, `apply/`, `components/layout/`)

## Checks

```bash
npm run lint
npx tsc --noEmit
npm run build
```
