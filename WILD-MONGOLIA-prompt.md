# Build WILD MONGOLIA — a cinematic, bilingual wildlife conservation website

You are building a production-quality website locally in this workspace. Work in stages, commit-sized steps, and run the dev server to check your work visually as you go. Ask me before adding paid services or API keys.

**Project:** WILD MONGOLIA
**Tagline:** Discover. Understand. Protect.
**Goal:** a premium, photography-led educational site about Mongolia's threatened wildlife, in Mongolian (MN) and English (EN). It should feel like National Geographic crossed with a nature documentary and a modern conservation magazine, never like a school project or a generic NGO template.

The site must immediately communicate three things:
1. Mongolia has extraordinary wildlife.
2. Some of these species face serious conservation challenges.
3. Protecting them matters for future generations.

---

## 1. Tech stack

Use these unless you have a strong reason not to (tell me first):

- **Astro** (latest stable) with **TypeScript**, static output.
- **Content collections** for species, habitats and threats (one Markdown/MDX or JSON file per species, validated with a Zod schema).
- **Astro i18n routing**: `/mn/...` and `/en/...`, with MN as the default locale. Every page exists in both languages with the same layout.
- **Plain CSS** with custom properties (one global stylesheet plus scoped component styles). No Tailwind, no UI kit.
- **astro:assets** `<Image>` / `<Picture>` for responsive, optimized images (AVIF/WebP, `srcset`, lazy loading, explicit width/height).
- **Fonts self-hosted via Fontsource** (no Google Fonts CDN), see section 3.
- Minimal client JS: small vanilla TS islands for the nav, filters, map and scroll animations. No heavy animation libraries; use IntersectionObserver and CSS.
- Lint/format with ESLint + Prettier. `npm run build` must succeed with zero errors.

## 2. Folder structure (suggested)

```
src/
  content/
    species/        # one file per species, frontmatter in both languages
    threats/
  i18n/
    mn.json  en.json  # all UI strings
  components/       # Nav, Hero, SpeciesCard, Directory, HabitatMap, ThreatGrid, Footer, StatusBadge, PhotoCredit…
  layouts/BaseLayout.astro
  pages/[lang]/index.astro
  pages/[lang]/species/[slug].astro
  pages/[lang]/credits.astro
  assets/photos/    # downloaded, licensed photos
  data/mongolia.geo.json
scripts/
  fetch-photos.ts   # Wikimedia Commons downloader (section 7)
```

## 3. Design system

### Colour palette
| Token | Hex | Use |
|---|---|---|
| `--paper` | `#F5F2EA` | warm off-white, editorial sections |
| `--forest` | `#243B32` | deep forest green, map and facts sections |
| `--coal` | `#171A17` | charcoal, cinematic dark sections |
| `--sand` | `#D8C8A9` | accents, primary buttons, eyebrows on dark |
| `--olive` | `#85866A` | secondary text, labels |
| `--white` | `#FFFFFF` | text on photos |

Dark backgrounds for cinematic wildlife sections, off-white for editorial content. Check WCAG AA contrast for every text/background pair.

### Typography (must render Mongolian Cyrillic correctly)
Mongolian uses **Ө ө Ү ү**, which many fonts lack or draw badly. Use fonts with full Cyrillic Extended coverage, self-hosted via Fontsource, and make sure the `cyrillic-ext` subset is included:

- **Headlines:** Noto Sans, condensed (`font-stretch: 75%`, weight 800, uppercase, tight line-height around 1.0). Install `@fontsource-variable/noto-sans` (it has width and weight axes).
- **Body / editorial text:** Noto Serif (`@fontsource-variable/noto-serif`), 17–18px, line length under 70 characters.
- **UI labels / buttons / nav:** Noto Sans, weight 500–600, small caps-style letter-spacing.

Use the same families for both languages so MN and EN look identical. Add a test page or Storybook-style check that renders `ӨӨ өө ҮҮ үү Цоохор ирвэс Хөвсгөл Үнэгэн` in every weight and style to confirm no fallback glyphs.

### Look and feel
- Full-bleed photography, big bold editorial headlines, generous whitespace, strong hierarchy.
- Asymmetric editorial layouts, not grids of identical rounded cards.
- No bright gradients, cartoon illustrations, emoji icons, stock "corporate" layouts or heavy drop shadows. Square corners or very small radii.
- Subtle film-grain overlay on hero photos is welcome; keep it light.

### Motion
- Smooth scrolling, gentle parallax on hero and closing photos, fade-up text reveals, staggered card entrances, slow image zoom on hover, smooth nav colour transitions, animated map transitions.
- Keep it subtle. Respect `prefers-reduced-motion` (disable parallax, reveals and smooth scroll). Animate only `transform` and `opacity` for mobile performance.

## 4. Navigation
- Transparent over the hero; becomes solid (dark over dark sections, light over light sections) once scrolled.
- Items: Home · Discover Animals · Habitats · Conservation · About.
- Visible **MN / EN** language switcher that keeps the user on the equivalent page in the other language.
- Mobile: elegant full-width hamburger menu with large type, 44px+ touch targets, focus trap, closes on link click and Esc.
- Active section highlighted while scrolling the homepage.

## 5. Homepage sections

1. **Cinematic hero.** Full-screen photo of a snow leopard in mountain terrain.
   - Eyebrow: WILDLIFE OF MONGOLIA / МОНГОЛЫН ЗЭРЛЭГ АМЬТАД
   - Headline: THE WILD IS WORTH PROTECTING. / ЗЭРЛЭГ БАЙГАЛИЙГ ХАМГААЛАХ НЬ ҮНЭ ЦЭНЭТЭЙ.
   - Text: "Discover the extraordinary wildlife of Mongolia. Meet the species that call these vast landscapes home, and learn why their future matters."
   - CTAs: EXPLORE WILDLIFE (primary) · WHY CONSERVATION MATTERS (secondary).
   - Animated text entrance, gentle parallax, scroll indicator.
2. **Introduction: "ONE LAND. EXTRAORDINARY LIFE."** Large landscape photo beside a short editorial intro covering the steppe, Gobi Desert, Altai Mountains, northern taiga and forests, and alpine and freshwater ecosystems.
3. **Featured wildlife: "MEET THE WILD."** Six species in an asymmetric photographic grid. Each card is fully clickable and shows the photo, English name, Mongolian name, scientific name, IUCN status badge, one-line intro and "Explore species" link.
4. **Directory: "MORE THAN SIX STORIES."** All species with filters for conservation status, category (mammal or bird) and habitat. Filters combine, can be cleared, show a result count, and have a translated empty state. Sync filter state to the URL query string.
5. **Interactive map: "EXPLORE THEIR WORLD."** See section 8.
6. **Threats: "THE CHALLENGES THEY FACE."** Habitat degradation, climate change, poaching and illegal wildlife trade, mining and infrastructure, human–wildlife conflict, competition with livestock. Each has a photo, a 1–2 sentence explanation and links to the affected species.
7. **Conservation: "THE FUTURE IS IN OUR HANDS."** Protected areas, wildlife research, habitat protection, community involvement, anti-poaching, conservation organisations (Ministry of Environment and Climate Change, WWF-Mongolia, WCS Mongolia, Snow Leopard Conservation Foundation, Hustai National Park). Inspiring editorial layout with photography.
8. **Closing: "KEEP MONGOLIA WILD." / "МОНГОЛЫГ ЗЭРЛЭГЭЭР НЬ ҮЛДЭЭЕ."** Dramatic full-width landscape. Text: "Every species has a place in nature. Protecting them means protecting the future of Mongolia's extraordinary wilderness." CTA: EXPLORE THE WILDLIFE.
9. **Footer.** Logo, short description, navigation, language switcher, data notes (IUCN vs national status), link to Photo Credits page, copyright, and a conservation message.

## 6. Species profile pages (`/[lang]/species/[slug]`)
Generated automatically from the content collection, so adding a file adds a page. Each profile has:

1. Full-width cinematic hero photo with English + Mongolian names, scientific name, status badge.
2. Key facts row: IUCN global status (with assessment year), Mongolian national status, population estimate (with source and year), category and habitats.
3. Short introduction (2–3 sentences, no academic paragraphs).
4. Natural habitat · Where in Mongolia · Diet.
5. 2–3 interesting facts.
6. Main threats · How it can be protected.
7. Small gallery (2–4 photos) if licensed photos exist.
8. Photo credits for every image on the page.
9. Related species (sharing a habitat) and a "Back to wildlife directory" link.

Per-page SEO: unique `<title>`, meta description, Open Graph image, `hreflang` alternates, JSON-LD where sensible.

### Species content schema (Zod)
`slug, name {en, mn}, scientificName, category (mammal|bird), habitats[] (mountains|gobi|steppe|taiga|wetlands), featured (bool), iucn {status, year, note?}, national {status?, source, verified (bool)}, population {value?, range?, year?, source?, verified (bool)}, short, intro, habitat, distribution, diet, facts[], threats[], protection[]` (all text fields as `{en, mn}`), `photos[] {file, alt {en, mn}, credit, license, sourceUrl}`, `mapRange` (GeoJSON or a reference into the map data).

## 7. Photography: real, licence-checked photos only

**This is critical.** Use real photos, not AI images, illustrations or stock photos of the wrong species. Source them from **Wikimedia Commons** with a script, not by hand:

1. Write `scripts/fetch-photos.ts` using the Commons API (`https://commons.wikimedia.org/w/api.php`, `prop=imageinfo`, `iiprop=url|size|extmetadata`). Set a descriptive `User-Agent` header as Wikimedia requires.
2. Accept only these licences: **CC0, Public Domain, CC BY, CC BY-SA** (any version). Reject anything else, including "fair use" and non-commercial licences.
3. Prefer photos taken in Mongolia, otherwise Central Asia, and of wild animals rather than zoo animals where possible (zoo photos are acceptable for close portraits if no wild photo exists; note it in the alt text or credit).
4. Minimum width 1600px for heroes, 1000px for cards.
5. Save files to `src/assets/photos/` and write `src/data/photo-credits.json` with file name, title, author, licence name and URL, source page URL and species slug.
6. Show a small credit line on every photo (author, licence) and build a **`/credits` page** listing all photos, as CC BY and CC BY-SA require.
7. Show me a contact sheet (a simple local page of thumbnails with credits) before wiring photos into the site, so I can reject wrong species or weak images.

Photos needed: snow leopard (hero, rocky mountains), Gobi bear, wild Bactrian camel, Mongolian saiga, Przewalski's horse (takhi) on steppe, argali, khulan, goitered gazelle, Siberian musk deer, Mongolian marmot (tarvaga), saker falcon, steppe eagle, white-naped crane, reindeer in taiga; plus landscapes: Mongolian steppe, Gobi dunes/desert, Altai mountains, northern taiga/Khövsgöl, and a dusk or wide landscape for the closing section.

Every `<img>` needs descriptive alt text in both languages. Never leave a broken image: if a photo is missing, render a tasteful dark placeholder with the species name.

## 8. Interactive habitat map
- Build an **SVG map from Natural Earth data** (`world-atlas` package, `countries-50m`, Mongolia id `496`, converted with `topojson-client` and projected with `d3-geo`, e.g. `geoConicEqualArea` centred on Mongolia). No API keys or tile servers needed.
- Show Mongolia's outline, major region labels (Altai, Khangai, Khentii, Khövsgöl taiga, Great Lakes Depression, Gobi, Eastern steppe) and Ulaanbaatar.
- Show **approximate habitat ranges** as soft translucent polygons per species, plus point markers for the three takhi reintroduction sites (Hustai National Park, Takhin Tal in Great Gobi B, Khomiin Tal). Never show invented sightings.
- Species filter chips; clicking a range, marker or chip highlights it and opens an info panel (photo, names, status, distribution sentence, link to the profile). Keyboard accessible, with smooth transitions.
- Caption: ranges are simplified for orientation, not exact distributions.
- Mobile: map stacks above the panel, no scroll trapping, tap targets 44px+.

Approximate ranges (lon, lat) as a starting point; refine against published IUCN range maps:
- Snow leopard: Mongolian Altai and Gobi Altai chain (about 88.5–101.5°E, 44.5–50°N), Gurvan Saikhan (~103–104.5°E, 43.5°N), Transaltai ranges, western Khangai.
- Gobi bear: Great Gobi A oases (~95.5–98°E, 42.7–44°N).
- Wild camel: Great Gobi A / Transaltai Gobi (~94.5–100°E, 42.5–44.3°N).
- Mongolian saiga: Shargyn Gobi, Khuisiin Gobi, Mankhan (~93–97°E, 46–48°N).
- Argali: Altai, Gobi Altai, Khangai, scattered Gobi and eastern hills (e.g. Ikh Nart ~108.5°E, 45.7°N).

## 9. Bilingual content
- All UI strings live in `src/i18n/mn.json` and `en.json`; species text lives in the content files as `{en, mn}`. No hard-coded English in components.
- Translate everything: navigation, headings, buttons, filters, map labels, profile labels, footer, alt text, error and empty states, 404 page.
- Mongolian must be natural, grammatical Cyrillic, not word-for-word machine translation. Use these Red List terms consistently: CR = Устаж болзошгүй, EN = Устаж байгаа, VU = Эмзэг, NT = Ховордож болзошгүй, LC = Анхаарал багатай, not evaluated = Үнэлгээ хийгдээгүй. Mark the Mongolian copy for native-speaker review in a `TRANSLATION_REVIEW.md`.
- Species names (MN): Цоохор ирвэс, Мазаалай, Хавтгай, Монгол бөхөн, Тахь, Аргаль, Хулан, Хар сүүлт зээр, Хүдэр, Тарвага, Идлэг шонхор, Тал бүргэд, Цэн тогоруу, Цаа буга.

## 10. Content accuracy rules
This is an educational site. Accuracy beats completeness.

- Always distinguish **IUCN global status** from **Mongolian national status** (Mongolian Red List / Red Book). Label which is which.
- Every population number shows **source and year**. Never invent numbers. If no reliable estimate exists, show "No reliable estimate" / "Найдвартай тооцоо байхгүй".
- Any fact not confirmed against a current source gets `verified: false` and a visible "To verify" tag. Keep a `VERIFY.md` checklist of these items.
- Present map ranges as approximate, never as sightings.
- Use correct scientific names.

### Starting data (already checked; re-verify the "to verify" items)

| Species | Scientific name | IUCN | Population in Mongolia (source, year) |
|---|---|---|---|
| Snow leopard | *Panthera uncia* | VU (2017) | 953 adults, range 806–1,127 (national snow leopard population assessment, MET + WWF-Mongolia + Snow Leopard Trust and partners, 2021) |
| Gobi bear | *Ursus arctos gobiensis* | Not assessed separately (brown bear LC, 2017); **national: Critically Endangered** | ~31; 51 individuals identified genetically 1996–2018 (long-term genetic study, *Ecosphere*, 2021) |
| Wild Bactrian camel | *Camelus ferus* | CR (2008) | No reliable estimate; rough figure ~350 (CMS species page) — to verify |
| Mongolian saiga | *Saiga tatarica mongolica* | Species NT (2023); subspecies category — to verify | 23,215 (WWF-Mongolia monitoring, Oct 2024); 15,540 in Nov 2023; low of ~750 in 2003 |
| Przewalski's horse | *Equus ferus przewalskii* | EN (2011) | 900+ free-ranging (review, *Animals*, 2022); Hustai ~420 — to verify |
| Argali | *Ovis ammon* | NT (2020) | No reliable recent national estimate — to verify |
| Khulan | *Equus hemionus* | NT (2015) | ~42,000 (IUCN assessment, 2015) — to verify |
| Goitered gazelle | *Gazella subgutturosa* | VU | — |
| Siberian musk deer | *Moschus moschiferus* | VU | — |
| Mongolian marmot | *Marmota sibirica* | EN | — |
| Saker falcon | *Falco cherrug* | EN | — |
| Steppe eagle | *Aquila nipalensis* | EN | — |
| White-naped crane | *Antigone vipio* | VU | — |
| Reindeer | *Rangifer tarandus* | VU | Mostly herded by the Dukha in Khövsgöl; wild reindeer rare — national status to verify |

Mongolian national statuses other than the Gobi bear (CR) must be checked against the Mongolian Red List and Red Book before launch and marked "To verify" until then.

Useful facts already confirmed:
- Snow leopard: Mongolia has the world's second-largest population; the national survey (2017–2021) used 1,475 camera traps in 29 mountain ranges.
- Gobi bear: lives only in Great Gobi A (established 1975), around oases; supplementary feeding stations near waterholes.
- Wild camel: a distinct species from the domestic Bactrian camel; individual home ranges in the Mongolian Gobi can exceed 12,000 km².
- Saiga: a livestock-borne virus killed a large share of the population in 2016–2017; no poaching cases reported in Mongolia since 2018.
- Takhi: extinct in the wild by the 1960s; first 16 horses arrived at Hustai on 5 June 1992; reintroduced at Hustai, Takhin Tal and Khomiin Tal.
- Khulan: Mongolia's Gobi holds the world's largest population; collared animals have been tracked crossing the Trans-Mongolian Railway.

## 11. Responsive, accessibility and performance
- Mobile-first; test at 360, 390, 768, 1024, 1440 and 1920px. Nothing may overflow horizontally.
- Responsive image cropping (`object-position` per photo so animals stay in frame).
- Semantic HTML, one `<h1>` per page, logical heading order, visible focus states, skip link, keyboard-operable map and filters, `aria-live` for filter results.
- WCAG AA contrast, including text over photos (use gradient scrims).
- Targets: Lighthouse 90+ on Performance, Accessibility, Best Practices and SEO on mobile. Preload the hero image and the headline font.
- Sitemap, robots.txt, favicon, 404 page in both languages.

## 12. Deliverables and workflow
1. Scaffold the project and the design tokens; show me the homepage skeleton.
2. Content collection and schema with all 14 species in both languages.
3. Photo script → contact sheet for my approval → wire photos in, plus the credits page.
4. Homepage sections, then profile template, then map.
5. Polish motion, responsiveness and accessibility; run Lighthouse and fix issues.
6. Write `README.md` (setup, `npm run dev`, `npm run build`, how to add a species, how to add/replace a photo, how to deploy as a static site) plus `VERIFY.md` and `TRANSLATION_REVIEW.md`.

**Final creative direction:** a premium international wildlife-documentary publication dedicated to Mongolia: emotional, educational, elegant, cinematic and memorable.
