# Noel Atelier

**Noel Atelier** is a multi-page animated Christmas and New Year greeting-card creation platform built with React, Vite, TypeScript, Tailwind CSS, and React Router. Customize names, messages, inside notes, fonts, colors, festive backdrops, lighting, snow, northern lights, stickers, and draggable text boxes—then share live encoded URLs, download offline QR codes, or export print-ready PNGs.

## Pages & Routes

- **`/` — Home**: Full-screen glowing Christmas tree hero, Christmas & New Year introduction, How It Works, featured templates, and calls to action.
- **`/studio` — Studio**: Full 5-tab editor (`Text`, `Style`, `Scene`, `Layers`, `Share`) with live Desktop/Mobile and Front/Inside preview, envelope reveal, draggable text/stickers, undo/redo (`Ctrl/Cmd+Z`), PNG export, QR codes, and JSON import/export.
- **`/templates` — Templates**: All 22 seasonal templates across 10 categories with search, category & favorites filters, recently used designs, **Preview**, and **Use Template** (opens `/studio` with the selected template loaded).
- **`/saved` — Saved Cards**: Local browser library with search, status/favorites filters, edit, duplicate, favorite toggle, inline delete confirmation, JSON project import, individual/full JSON backup export, and empty-state **Create Card** CTA.
- **`/seller-kit` — Seller Kit**: Fiverr & Upwork listing copy, inactive proposed USD packages (no checkout/payments on site), live sample cards, customer instructions, FAQ accordion, and inquiry brief builder.
- **`/contact` — Contact**: Validated customer inquiry form (Name, Email, Subject, Message). Operates transparently in local demo mode—no backend mail server transmits submissions. Set `VITE_CONTACT_EMAIL` in `.env` if you want to enable a direct `mailto:` alternative.
- **`*` — Not Found**: Clean fallback screen linking back to Home, Studio, and Templates.

## Included Image Assets

All 6 photographic backdrops live in `src/assets/images/` and are copied into `dist/src/assets/images/` on build by `vite.config.ts`. Every URL uses `import.meta.env.BASE_URL` so images work locally (`/`), on GitHub Pages (`/noel-atelier/`), and across every route:

1. `hero_grand_christmas_tree_1797724161493.jpg`
2. `studio_winter_lodge_bg_1797724158903.jpg`
3. `midnight_alpine_christmas_1797710822192.jpg`
4. `fireside_gold_christmas_1797710822250.jpg`
5. `champagne_new_year_1797710824998.jpg`
6. `winter_botanical_frost_1797710824711.jpg`

Each image also includes a matching gradient fallback container so broken frames never appear.

## Local Storage & Privacy

Saved cards (`noel_atelier_saved_cards_v3`, automatically migrating existing `noel_atelier_saved_cards_v2` records), favorite templates (`noel_atelier_favorites_v3`), recently used designs (`noel_atelier_recents_v3`), and editor drafts (`noel_atelier_draft_v3`) are stored locally in your browser's `localStorage`. They are not synced to any server or across devices.

Shared card URLs (`?card=...` and legacy `#card=...`) encode card settings directly in the link and work on any route.

## Local Development

```bash
npm install
npm run dev
```

### Optional Environment Variables

See `.env.example`:
- `VITE_BASE_PATH` — Override Vite base URL (defaults to `/noel-atelier/` when `GITHUB_ACTIONS` is set, `/` locally).
- `VITE_CONTACT_EMAIL` — Optional public email address to display a `mailto:` button on `/contact`.

## Production & GitHub Pages Deployment

For GitHub Pages at `https://arsalbbutt467-design.github.io/noel-atelier/`:

1. `vite.config.ts` automatically sets `base: '/noel-atelier/'` when running inside GitHub Actions (or pass `VITE_BASE_PATH=/noel-atelier/ npm run build`).
2. `public/404.html` and the restore script in `index.html` implement SPA routing so direct visits and refreshes on `/noel-atelier/studio`, `/noel-atelier/templates`, `/noel-atelier/saved`, `/noel-atelier/seller-kit`, and `/noel-atelier/contact` load properly without 404 errors.

```bash
# Standard local build (base: '/')
npm run lint
npm run build

# GitHub Pages build (base: '/noel-atelier/')
VITE_BASE_PATH=/noel-atelier/ npm run build
```

Deploy by extracting this project into `arsalbbutt467-design/noel-atelier`, committing your changes to `main`, and running your GitHub Pages workflow publishing the `dist/` folder.
