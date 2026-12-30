# Aarogya Pharmacy — Client Demo Website

A clean, responsive frontend demonstration website designed for independent retail pharmacies in Uttar Pradesh, India. Built strictly with local static data and React state — no backend, database, API keys, or environment variables required.

## Tech Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4
- Lucide React Icons

## Routes

- `/` — Homepage (hero, medicine search, featured categories, pharmacy services, pharmacist preview, contact & static map)
- `/medicines` — Searchable and filterable sample medicine catalogue with product detail modal
- `/about` — Pharmacy introduction, mission & values, environment, and services
- `/compliance` — Separated placeholder fields for registered pharmacist credentials and retail drug licences (Form 20 / Form 21 / GST)
- `/contact` — Placeholder address, phone, email, opening hours, WhatsApp enquiry link, frontend-validated demo enquiry form, and static SVG map illustration
- `/admin-preview` — **DEMO ADMIN DASHBOARD** (overview metrics, interactive inventory table, add/edit/toggle/delete sample entries using local browser session state)

## Local Installation

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:3000`.

## Production Build

```bash
npm run build
npm run preview
```

## Deploying to Vercel

1. Push or upload this folder to a Git repository, or import it directly into Vercel.
2. Vercel automatically detects Vite:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. No environment variables are needed.
4. `vercel.json` is pre-configured so direct visits to routes like `/medicines` and `/admin-preview` serve `index.html` cleanly.

## Customising for a Real Pharmacy Client

All demonstration content is centralised in two files:

- `src/data/pharmacyData.ts` — Pharmacy name, tagline, address, phone, email, WhatsApp number, opening hours, pharmacist details, licence records, and imagery.
- `src/data/medicinesData.ts` — Initial sample medicine catalogue entries.

## Important Disclaimer

All pharmacy details, addresses, phone numbers, WhatsApp links, medicine entries, sample prices, availability states, pharmacist credentials, and licence numbers in this demo are fictional placeholders. Before launching for a live pharmacy, replace every placeholder with verified client records and obtain applicable regulatory approvals.
