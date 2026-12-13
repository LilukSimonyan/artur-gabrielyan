# Artur Gabrielyan — portfolio (Vue 3 + Vite)

Pages: `/`, `/about`, `/contact`, `/collections/oil`, `/collections/ink` (+ `/sports`, `/pomegranates`), `/collections/wood`.
Every page also exists in Armenian (`/am/...`) and Russian (`/ru/...`). Old `.html` addresses redirect to the new ones.

```bash
npm install
npm run dev      # http://localhost:5173
npm run images   # rebuild web images from originals/ (after adding or replacing artwork)
npm run build    # outputs dist/, ready for GitHub Pages
```

## Text and translations

All page text lives in `src/locales/en.json`, `hy.json` (Armenian) and `ru.json` (Russian).
Edit the line in the right file to change wording; the page markup does not need to change.

## Artwork images

- `originals/` — the full-size original files. Kept on your computer only (git-ignored, not deployed).
- `npm run images` turns them into web versions in `public/` at the same paths:
  - `name-600w.jpg`, `name-1200w.jpg` — small, fast gallery images; the browser picks the one that fits the screen
  - `name-full.jpg` — full original resolution (JPEG quality 92), loaded only when a painting is opened in detail
  - `name.jpg` — 3200px version, used as a fallback when the original is not larger than that
- The detail view opens instantly with the gallery image, then swaps in the full-resolution file
  once it has loaded (a small spinner shows meanwhile).
- To add an oil painting: put the original in `originals/collections/oil/images/`, run `npm run images`, then reference
  `/collections/oil/images/...` in the page (copy an existing `<img>` with its `srcset` and `data-full`).
- Ink drawings: name each original after its English title in camelCase (e.g. `disinformation.JPG`,
  `shatHimself.JPG`) in `originals/collections/ink/<album>/images/`. The order, size and year are set
  in the album's page (`src/views/Ink…View.vue`), not in the file name.

## Custom domain

The site is served at `arturgabrielyan.com`: `public/CNAME` holds the domain, and the domain's
DNS must point to GitHub Pages (see the repository's Settings → Pages).

## Structure

- `src/views/` — one Vue component per page.
- `src/routeTable.js` — page list, languages and redirects; `src/routes.js` builds the routes from it.
- `src/i18n.js` + `src/components/LanguageSwitcher.vue` — translations and the EN / AM / RU switch.
- `src/composables/useLegacyPage.js` — shared behaviour: mobile menu, fade-in, collections dropdown, artwork lightbox (zoom/drag), per-page `<body>` classes.
- `src/pages/ContactView.js` — contact form script.
- `scripts/write-route-pages.js` — after build, writes an HTML file per URL (every language) so direct links work on GitHub Pages.
