# Noel Atelier — Custom Animated Holiday Greeting Cards

A React + Vite + TypeScript studio for creating personalized, animated Christmas and New Year greeting cards with falling snow, twinkling fairy lights, optional New Year fireworks, wax-seal envelope reveals, and gentle Web Audio music-box chimes.

Every card encodes its configuration directly into a shareable URL (`?card=...`), so anyone who opens the link sees **only** the full-screen animated greeting card—no backend, database, or login required.

## Features

- **Real-time Card Studio**: Customize occasion, recipient name, sender signature, top caption/year, personal message, and quick presets with instant desktop and mobile preview.
- **4 Curated Holiday Scenes**:
  - *Midnight Alpine* (snow-covered pine forest at blue hour)
  - *Fireside Gold* (emerald garland with matte gold ornaments)
  - *Champagne Midnight* (obsidian sky with golden New Year firework bursts)
  - *Nordic Slate* (frosted cedar and eucalyptus botanical studio)
- **Interactive Animations**: Layered HTML5 `<canvas>` falling snow (`Off`, `Gentle`, `Heavy`), warm twinkling SVG string lights, floating gold sparkles, edge-framed New Year fireworks, and an optional wax-seal envelope opening reveal.
- **Music-Box Chime**: Built-in Web Audio API celesta chime melody toggled directly by the recipient after interaction (zero external audio files needed).
- **One-Click Shareable Links**: Encodes cards cleanly into URL-safe UTF-8 Base64 query links (`?card=...`) with automatic clipboard fallback.
- **Saved Client Cards**: Saves client drafts and delivery statuses (`Draft` / `Delivered`) locally in `localStorage`.
- **Seller Kit**: Ready-to-copy Fiverr/Upwork listing title, description, suggested USD pricing tiers, and client delivery message template.

## Project Structure

```text
noel-atelier/
├── index.html                  # App entry HTML & Google Fonts (Cormorant Garamond, DM Sans)
├── metadata.json               # App name & metadata
├── package.json                # Dependencies and npm scripts
├── tsconfig.json               # TypeScript configuration
├── vite.config.ts              # Vite build config (copies src/assets into dist/src/assets)
├── .env.example                # Environment variable template
├── .gitignore                  # Git ignore rules
├── bun.lock                    # Dependency lockfile
└── src/
    ├── main.tsx                # React mount entry point
    ├── index.css               # Tailwind v4 theme tokens & keyframe animations
    ├── App.tsx                 # Main studio & URL-driven full-screen card viewer
    ├── types/
    │   └── card.ts             # TypeScript interfaces
    ├── data/
    │   └── presets.ts          # Themes, occasions, message presets, seller kit copy
    ├── utils/
    │   ├── chime.ts            # Web Audio API music-box synthesizer
    │   └── shareLink.ts        # Share URL encoder/decoder & clipboard helper
    ├── components/
    │   ├── CardExperience.tsx  # Full-screen animated card & wax-seal reveal
    │   ├── HolidayCanvas.tsx   # Canvas snow, champagne dust, and firework bursts
    │   ├── StringLights.tsx    # Draped twinkling SVG fairy lights
    │   ├── StudioPanel.tsx     # Customization & share-link sidebar
    │   ├── SavedCardsSection.tsx # localStorage client card manager
    │   └── SellerKitSection.tsx  # Fiverr/Upwork listing copy & guide
    └── assets/
        └── images/             # High-resolution holiday backdrop JPGs
```

## Quick Start

### Prerequisites

- **Node.js** 18+ (or Bun)
- **npm** 9+

### Install & Run Locally

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:3000`.

### Type-Check & Build for Production

```bash
npm run lint
npm run build
npm run preview
```

Production assets are written to `dist/`. The custom `copy-unbundled-src-assets` plugin in `vite.config.ts` automatically copies `src/assets` into `dist/src/assets` so all backdrop images resolve properly in production.

## Free Deployment

Because Noel Atelier is a client-side React SPA with zero required backend, you can host it free in minutes on:

- **Vercel**: Import the repo (or run `npx vercel`), Build Command: `npm run build`, Output Directory: `dist`.
- **Netlify**: Drag and drop the built `dist/` folder into Netlify Drop, or connect your Git repo (`npm run build` / `dist`).
- **Cloudflare Pages**: Connect your Git repo with Build Command `npm run build` and Output Directory `dist`.

Once deployed, open your live studio URL, customize a card for a client (e.g., *Emma*), click **Copy shareable card link**, and send them the link!

## Notes

- All saved client cards are stored locally in the browser under `localStorage` key `noel_atelier_saved_cards_v1`.
- No API keys are required to run the greeting card studio or viewer.
- Animations automatically respect the user's `prefers-reduced-motion` OS setting.
