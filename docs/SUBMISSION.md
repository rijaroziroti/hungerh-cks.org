# Course / upload submission (≤100 MB)

## Zip only this folder

Path: `hungerh-cks.org-main` (Hunger Hacks / hungerhacks.org).

**Do not** zip `Downloads/` or sibling folders (`buyr6cheats.net-main`, `h-cksrobrun.net1-main`, etc.).

## Verify before upload

```bash
npm run submission:size   # total source ~14 MB; no file > 100 MB
npm run build:lean
npm run seo:audit
```

## Exclude from zip

- `node_modules/`
- `dist/`
- `.git/`
- `.cursor/`

Recipient runs `npm install` && `npm run build:lean`.

## Legacy Squad URLs

Old Squad paths remain **301 redirects** in `scripts/redirects.mjs` only (SEO); there is no Squad content or assets in this repo.