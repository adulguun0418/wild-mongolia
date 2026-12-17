# WILD MONGOLIA

**Discover. Understand. Protect.**

A cinematic, bilingual (Mongolian / English) educational website about Mongolia's
threatened wildlife. Static site built with Astro, TypeScript, plain CSS and real,
licence-checked photographs from Wikimedia Commons.

- Mongolian is the default language: `/mn/…`; English lives at `/en/…`. Every page
  exists in both languages with the same layout.
- 14 species, each with its own generated profile page.
- Interactive habitat map projected at build time from Natural Earth data. No API keys,
  tile servers or paid services.

---

## Setup

Requires **Node.js 22.23.4 or newer** (Astro 7) and npm.

```bash
npm install
npm run dev        # http://localhost:4321  → redirects to /mn/
```

| Command | What it does |
|---|---|
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Type-checks (`astro check`) and builds the static site into `dist/` |
| `npm run preview` | Serves the built `dist/` locally |
| `npm run lint` | ESLint (TypeScript + Astro) |
| `npm run format` | Prettier |
| `npm run photos:fetch` | Downloads the selected photos and rewrites `src/data/photo-credits.json` (see below) |
| `npm run photos:fetch -- review` | Searches Commons and builds review montages in `.photo-cache/review/` |
| `npm run map:build` | Regenerates `src/data/mongolia.geo.json` from `world-atlas` |

Useful dev-only pages (not linked from the site, `noindex`, excluded from the sitemap):

- `/contact-sheet/` — every downloaded photo with author, licence, size, and whether it
  was taken in Mongolia or in captivity.
- `/type-test/` — renders `ӨӨ өө ҮҮ үү Цоохор ирвэс Хөвсгөл Үнэгэн` in every weight,
  width and style to confirm the Mongolian letters come from Noto, not a fallback font.

## Project structure

```
src/
  content/species/*.json   one file per species, all text as { "en", "mn" }
  content/threats/*.json   the six threats on the homepage
  content.config.ts        Zod schemas for both collections
  i18n/en.json, mn.json    every interface string
  i18n/index.ts            translator, localized links, language switching
  components/              Nav, Hero, Intro, Featured, SpeciesCard, Directory,
                           HabitatMap, Threats, Conservation, Closing, Footer,
                           Photo, StatusBadge, VerifyTag, Logo
  layouts/BaseLayout.astro head, SEO, hreflang, fonts, nav, footer
  pages/[lang]/index.astro           homepage
  pages/[lang]/species/[slug].astro  species profiles (generated)
  pages/[lang]/credits.astro         photo credits
  pages/[lang]/about.astro           about & data policy
  pages/404.astro                    bilingual 404
  scripts/*.ts             small client scripts: nav, motion, directory, map
  styles/global.css        design tokens and shared styles
  assets/photos/           downloaded photos (optimised by astro:assets)
  data/photo-credits.json  written by the photo script; the single source of credits
  data/site-photos.ts      which photo is used for the hero, intro, closing, etc.
  data/mongolia.geo.json   Mongolia outline (Natural Earth, public domain)
  data/map.ts              region labels, Ulaanbaatar, takhi reintroduction sites
scripts/
  fetch-photos.ts          Wikimedia Commons downloader
  photo-config.ts          search queries per photo target
  photo-selection.json     the exact Commons files chosen after review
  build-map.ts             extracts Mongolia from world-atlas
```

## Add a species

1. Copy an existing file in `src/content/species/`, e.g. `argali.json`, to
   `src/content/species/<slug>.json`.
2. Fill in every field in **both** languages. The schema in `src/content.config.ts`
   validates the file at build time; `npm run build` fails with a clear message if
   something is missing.
   - `iucn` is the **global** IUCN category; `national` is the **Mongolian** Red List /
     Red Book status. Keep them separate.
   - Population numbers need a `source` and `year`. If there is no reliable estimate,
     leave `value` out — the site shows “No reliable estimate / Найдвартай тооцоо байхгүй”.
   - Set `"verified": false` on anything not yet confirmed against a current source and
     add it to `VERIFY.md`. The site shows a “To verify” tag.
   - `mapRange.polygons` are rough `[longitude, latitude]` outlines. They are clipped to
     Mongolia's border and smoothed when drawn, and always presented as approximate.
3. Add photos (next section) and list them under `photos` with bilingual `alt` text and
   an optional `position` (CSS `object-position`, e.g. `"40% 30%"`) so the animal stays
   in frame when cropped.
4. Set `"featured": true` to show it in the six-card “Meet the wild” grid (keep six).

The profile page `/mn/species/<slug>/` and `/en/species/<slug>/`, the directory card, the
map chip and range, and the sitemap entries are all generated automatically.

## Add or replace a photo

Photos are never added by hand: the script records the author, licence and source page
that CC BY and CC BY-SA require.

1. Add or edit a target in `scripts/photo-config.ts` (search queries, how many photos,
   minimum width).
2. Run `npm run photos:fetch -- review --only <target>` and look at
   `.photo-cache/review/<target>.jpg` (numbered thumbnails with score and width).
   `.photo-cache/candidates.json` has the full metadata.
3. Put the chosen Commons titles, best first, in `scripts/photo-selection.json`:

   ```json
   "snow-leopard": [
     "File:A snow leopard wild Ladakh DSCN4780 02.jpg",
     { "title": "File:Snow Leopard (222234893).jpeg", "captive": true }
   ]
   ```

   Use the object form to mark a captive animal when the Commons description doesn't say so.
4. Run `npm run photos:fetch -- --only <target>`. Files are saved as
   `src/assets/photos/<target>-1.jpg`, `-2.jpg`, … and `src/data/photo-credits.json` is
   updated. The licence is re-checked against live Commons metadata; only **CC0, Public
   Domain, CC BY and CC BY-SA** pass.
5. Reference the file in the species JSON (`photos`) or in `src/data/site-photos.ts`, with
   alt text in both languages.

To **reject** a photo, remove it from `photo-selection.json` and re-run step 4. If a file is
missing, the site shows a dark placeholder with the species name instead of a broken image.

## Deploy as a static site

```bash
SITE_URL=https://your-domain.org npm run build
```

`SITE_URL` is used for canonical URLs, `hreflang` alternates, Open Graph images, the
sitemap and `robots.txt`. Upload the `dist/` folder to any static host (Netlify,
Cloudflare Pages, GitHub Pages, Vercel, S3 + CloudFront, nginx). The root `/` redirects to
`/mn/`; configure the host to serve `404.html` for missing pages (most do by default).

If the site lives in a sub-folder (for example a GitHub Pages project site at
`https://user.github.io/wild-mongolia/`), also set `BASE_PATH`:

```bash
SITE_URL=https://user.github.io BASE_PATH=/wild-mongolia npm run build
```

### GitHub Pages

`.github/workflows/deploy.yml` builds and deploys on every push to `main`. It reads the
Pages URL and sub-folder from the repository settings, so `SITE_URL` and `BASE_PATH` are
filled in automatically. In the repository, set **Settings → Pages → Source** to
**GitHub Actions**. If you later add a custom domain, the next run picks it up and builds
for the domain root.

## Accessibility and performance notes

- Semantic landmarks, one `<h1>` per page, skip link, visible focus states.
- Filters and the map use native radio groups and buttons, so they work with the
  keyboard; result counts are announced with `aria-live`.
- The mobile menu traps focus, closes on Esc and on link click; touch targets are 44px+.
- All motion (parallax, reveals, hero animation, smooth scrolling) is disabled with
  `prefers-reduced-motion`; animations only touch `transform`/`opacity`.
- Images are served as AVIF/WebP with `srcset`, lazy-loaded below the fold; the hero image
  and the headline font are preloaded.

## Content review

- `VERIFY.md` — every fact still marked “To verify”.
- `TRANSLATION_REVIEW.md` — Mongolian copy for native-speaker review.
