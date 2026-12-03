# hungerhacks.org (Hunger Hacks)

Static marketing site for **Hunger** PC hacks — built with [Astro](https://astro.build).

**Canonical domain:** `https://hungerhacks.org`

Hunger-focused site only — no other game titles in product copy.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run env:init
npm run build
```

## Course submission (≤100 MB per file)

Zip **this folder only** (`hungerh-cks.org-main`). Do **not** include sibling game folders from `Downloads/`. Exclude `node_modules/`, `dist/`, and `.git/` (recipients run `npm install` then `npm run build:lean`).

```bash
npm run submission:size
npm run verify:checkout
npm run build:lean
```