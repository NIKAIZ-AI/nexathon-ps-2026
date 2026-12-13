# NEXATHON 2026 — Official Problem Statement Portal

Official Problem Statement Portal for **NEXATHON 2026**, organised by **Techverse by SOC**, School of Computers, IPS Academy, Indore, India.

- **Grand Finale**: 24 December 2026, 8:30 AM–5:00 PM IST (UTC+05:30), Offline
- **Dataset**: 30 canonical problem statements (`PS-01`–`PS-10` Hard, `PS-11`–`PS-30` Medium; 24 Software, 6 Hardware + Software)

## Local Development

```bash
npm install
npm run dev
```

The development server listens on port `3000`.

## Running Tests & Verification

```bash
npx --yes tsx --test src/utils/portalLogic.test.ts
npm run lint
npm run build
```

## Static Deployment

Build the production bundle with `npm run build` and deploy the generated `dist/` folder to any static host (GitHub Pages, Cloudflare Pages, Netlify, Vercel, or Apache/Nginx). Because routing uses `HashRouter` (`/#/...`), deep links and browser Back/Forward work out of the box on static file hosts without server rewrite rules.

## Updating `siteConfig` and the Dataset

1. **Event Links & Metadata (`src/config/siteConfig.ts`)**: Update `registrationUrl`, `whatsappUrl`, `contactEmail`, `socials`, or `originalUnstopListingUrl` in `siteConfig`. Leave optional unconfirmed links as `null` to omit them safely.
2. **Problem Statements (`src/data/problemStatements.ts`)**: All 30 canonical statements (`id`, `title`, `domain`, `difficulty`, `mode`, `problem`, `whatToBuild`, `expectedDemo`) live in `PROBLEM_STATEMENTS`. Summary statistics (`30 / 20 / 10 / 24 / 6`), filter dropdowns, and generated PDF booklets automatically derive from this single source of truth.

## December 2026 UI/performance refresh

- Pure black page canvas, charcoal cards and sidebar, Inter body text and JetBrains Mono headings; purple/crimson remain challenge-track accents.
- Full-bleed challenge and selected page cards below 640px; touch controls and wrapping improved.
- Viewport-triggered loading for 3D scenes, lazy challenge route and intro, dynamic PDF generation, lazy image decoding, reduced offscreen sphere updates and mobile performance defaults.
- Existing bookmarks/sidebar/graphics/motion storage retained; comparison choices, filter preferences, list/grid mode and up to eight recently visited route paths now persist locally. URL filters take priority when provided.
- All problem statement data, PDF assets and Netlify settings retained.

### Verify and deploy

Extract this archive and merge its contents into the root of your existing Git repository. Keep `bun.lock` and `netlify.toml`. Run `bun install --frozen-lockfile`, `bun run lint`, `bun test src/utils/portalLogic.test.ts src/utils/preferences.test.ts src/components/cursorTrail.test.ts`, and `bun run build` in an environment with dependency access; preview with `bun run preview`. Check mobile navigation, filter reset, bookmarks, compare, PDF downloads and the 3D scenes. Push to the branch connected to Netlify to trigger a new deploy. For a manual deploy, upload the built `dist` directory, not this source ZIP.

Verification performed in the editing environment: 45 TS/TSX files syntax-transpiled with zero errors; 10 logic tests passed (including new preference tests). The full dependency install and Vite production build could not run because npm registry DNS access was unavailable. No browser or Lighthouse verification was performed.
