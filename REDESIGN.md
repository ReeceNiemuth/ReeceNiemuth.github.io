# Portfolio redesign — V1

The original React / TypeScript / Vite project, custom domain (CNAME), dependency versions, lockfile, and GitHub Pages workflow are retained. This is a source-level redesign, not a deployment.

## Local preview and verification

Requires Node.js 20+ and pnpm (the existing project pins pnpm 10.4.1).

```sh
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Open the address printed by Vite (normally `http://localhost:3000`). Before publishing, run:

```sh
pnpm check
pnpm build
pnpm preview
```

The dependency install was not available in the authoring environment, so the full Vite build/typecheck have not been verified there. A separate standalone HTML preview was generated from the updated page's markup and styles, with the same terrain function; it was tested in Chromium for animation, pause/play, experience tabs, and mobile overflow. The preview is not the deployable React build; browser fonts and component rendering can differ slightly.

## Main changes

- `client/src/pages/Home.tsx`: New hero and navigation, moved six existing project entries ahead of the original biography, and restyled the content sections. All original career, academic, certification, community, skills, project, and contact content is retained, including the source's existing claims and dates. Verify those claims before publication.
- `client/src/index.css`: Graphite/off-white/phosphor color palette, restrained typography and borders, responsive layouts, terminal styles.
- `client/src/components/portrait/AsciiTerminal.tsx`: Text-only grayscale portrait and background with playback control, offscreen throttling, reduced-motion handling.
- `client/src/components/portrait/terrain.ts`: Projected, animated ASCII height field. The silhouette mask removes background glyphs near the face to preserve contrast.
- `client/src/components/portrait/portrait-data.json`: Original 150 × 81 grayscale ASCII portrait supplied by Reece. No bitmap used for this feature.
- `client/index.html`, `client/public/favicon.svg`: Font and identity adjustments. Existing metadata and custom domain are retained.
- `tsconfig.json`: Enable JSON module imports.

## Design tuning

Palette, spacing and typography are defined in `client/src/index.css`. Wave speed, density and amplitude are in `terrain.ts`. To change the portrait use a compatible 150-column × 81-row data file, or adjust the shared grid constants and stage aspect ratio accordingly. The portrait is rendered with actual HTML text spans, not a canvas or image. The terrain uses two text-only layers with a bounded frame rate. Animations pause offscreen and respect reduced-motion preferences.

## Publish after review

Make a branch in your existing repository; copy the redesigned files over the current files, preserving your `.git` directory. Review the diff and run the checks above. When approved, merge to `main`. The existing workflow builds `dist` and publishes it to GitHub Pages. Do not upload the standalone preview as your production `index.html` or replace your repository's history. The supplied archive has the repository files at its root.

## V2 review revision

- Navigation starts at Work; Contact now opens `mailto:reeceniemuth@gmail.com` because the contact section was removed. LinkedIn, Kaggle, email and GitHub icons are grouped at right.
- Hero terminal retains its original footprint. Status and playback are in the header; the five-message typewriter runs within the terminal body. Both animations respect pause, offscreen visibility and reduced-motion preference.
- Six project schematics and skill glyphs are static monospace text from `client/src/pages/portfolio-visuals.json`. No project tags, status labels, bracketed headings or redundant repository panel.
- Compact certification list retains the 21 entries in V1. Markers are typographic placeholders, not official badge artwork. Credential coverage is an editorial mapping of listed certification topics, with overlap permitted; not a skill assessment. Its mapping is visible in the disclosure below the chart.
- Standalone preview checked in Chromium at desktop (1440 px) and mobile (390 px); pause, typing, status colors, reduced motion, section counts and anchor validity checked. TSX syntax transpilation succeeded. Full dependency-resolved Vite build has not been verified; run `pnpm check` and `pnpm build` before deployment.
