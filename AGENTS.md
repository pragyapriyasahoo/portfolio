# AGENTS.md

Single-page personal portfolio. Vite 8 + React 19, plain JavaScript, no TypeScript.

## Commands

```bash
npm install        # package-lock.json present -> use npm
npm run dev        # Vite dev server
npm run lint       # eslint . (flat config)
npm run build      # production build -> dist/
npm run preview    # serve dist/ locally
```

These four scripts are the entire toolchain. There is **no test runner, no typecheck
step, and no formatter** — do not add or assume one. Verification for any change is
`npm run lint && npm run build`.

## What this project is

A finished, dark editorial portfolio. The page is a single continuous scroll with
scroll-linked 3D depth — **not** a multi-page app and not a router.

Section order in `src/App.jsx`: Hero -> Projects -> Achievements -> Technology
constellation -> Patent -> About -> Contact -> Footer.

Only four sections are nav targets (`#work`, `#achievements`, `#about`, `#contact`);
Technology and Patent are intentionally not in the nav.

### Architecture

- `src/data/content.js` — **all** approved copy. Change text here, not in components.
- `src/data/site.js` — nav anchors + social URLs. **The GitHub / LinkedIn / email
  values are placeholders**; get the real ones from the owner before shipping.
- `src/lib/scene.js` — `useSceneProgress(ref, offset)` wraps Framer Motion scroll
  progress. Returns a frozen `0.5` under `prefers-reduced-motion`.
- `src/lib/pointer.js` — one global pointer listener; `usePointerRoot(ref)` writes
  `--px` / `--py` onto its element. `enabled` is false on coarse/reduced-motion.
- `src/components/*.jsx` — one component + one co-located `.css` per section.
  `Floating3DObjects.jsx` holds the shared decorative primitives (motes, orbital
  rings, neural mesh, metal/glass fragments). `ProjectArtwork.jsx` holds the three
  per-project CSS/SVG exhibits.
- Fonts are **self-hosted** via `@fontsource/*`, imported at the top of
  `src/index.css`. Do not reintroduce a Google Fonts `<link>` — it was removed
  because the site must not depend on a third-party CDN at runtime.

### Motion invariants — breaking these causes visible bugs

The site is a CSS-3D composition, so two rules are load-bearing:

1. **Framer Motion `transform` vs CSS `animation`/`translate` must not share an
   element.** Where a node needs both, the motion transform goes on an inner
   wrapper (`.hero__orbit-spin`, `.tech__core-anchor`, `.tech__node-inner`, …).
   Do not collapse these wrappers.
2. Pointer drift uses standalone `translate` (not `transform`) so it composes with
   the transform channel. Keep it that way.

`src/index.css` also defines `@media (prefers-reduced-motion: reduce)` kill switches.
Any new animation needs an entry there.

### Content rules

The copy is the user's, and it is exact. Do not paraphrase, "improve", or pad it.

- No lorem ipsum, no invented section copy, no filler taglines, no stock images.
- The patent is an **application** (`202611024414`). Never describe it as granted
  or published.
- Project CTAs are deliberately **dormant** (`<span class="project__cta">`, no
  `href`) because no case-study URLs exist. Adding a real URL is fine; inventing
  one is not.
- Social links are icon-only with `aria-label` + tooltip. Never print a raw URL.
- There is deliberately **no** hover-zoom/magnifier on the contact portrait.

## Conventions

- JSX files use the `.jsx` extension (not `.js`). ESLint only matches
  `**/*.{js,jsx}` — a `.ts`/`.tsx` file would be silently unlinted.
- `@types/react` and `@types/react-dom` are in devDependencies but there is no
  `tsconfig.json` and no TypeScript toolchain. Template leftover; don't infer TS support.
- Hand-formatted, no Prettier. Match existing style: no semicolons, single quotes,
  2-space indent, trailing commas in multiline literals.
- `eslint-plugin-react-refresh` is active: a component file may only export components.
  Put helpers/constants in a separate module or lint will fail.
- Colors are CSS custom properties in `src/index.css`. Add new ones there, never inline.
  The palette is fixed: `--bg #090707`, `--ivory #e8d8c8`, `--burgundy #4b1c24`,
  `--bronze #9a7a52`. This is a single dark theme, not a `prefers-color-scheme` one.
- Verified non-overflowing at 390 / 768 / 1024 / 1440 px wide. `--t-mega` is capped
  so the hero name lockup stays two lines; check the hero before changing it.

## Assets

- `public/images/pragya-hero.png` (hero portrait, 408x612) and
  `public/images/pragya-mono.jpg` (contact portrait, 1086x1448) are the only images.
  They are in `public/`, so reference them by absolute URL and **never import them**.
- `src/assets/*` — must be `import`ed from JSX; Vite fingerprints and optimizes these.
  This directory is currently empty.
- `public/favicon.svg` is a hand-written monogram. There is no PWA manifest.

## Deploy

Static host (Netlify / Vercel / GitHub Pages). Build command `npm run build`, publish
directory `dist`. There is no deploy config in the repo, so add one if needed.

For GitHub Pages project sites, set `base: '/<repo-name>/'` in `vite.config.js` —
otherwise asset paths 404. Netlify and Vercel need no `base` change.

## Not a git repository

`.gitignore` exists but there is no `.git`. Do not run `git init`, `git commit`, or
push unless explicitly asked.

`README.md` is still the stock Vite template and is **not** project documentation —
do not cite it as requirements.
