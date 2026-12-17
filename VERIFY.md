# VERIFY — facts to check before launch

WILD MONGOLIA is an educational site: accuracy beats completeness. Every item below is
marked `verified: false` in the content files and shows a visible **To verify / Шалгах
шаардлагатай** tag on the site until it is confirmed against a current source.

When you confirm an item, update the value if needed, set `"verified": true` in the
species JSON (or remove the field on a fact/threat/protection line), and tick it here.

**How the flags are applied.** Figures and claims supplied in the project brief as
"already checked" are marked verified. Every specific number, date, name or claim
added beyond those is flagged. General natural-history statements (diet, habitat type,
appearance) are not flagged, but are worth a quick read by a specialist.

Files: `src/content/species/*.json`, `src/content/threats/*.json`.

---

## 1. Mongolian national status (all species except the Gobi bear)

Check each against the **Mongolian Red List of Mammals** (Clark et al. 2006 and any
later update), the **Mongolian Red List of Birds** (2011) and the current **Mongolian
Red Book**. Statuses shown now are provisional.

| Species | Shown now | Notes |
|---|---|---|
| [ ] Snow leopard | EN | Provisional |
| [x] Gobi bear | CR | Confirmed in the brief |
| [ ] Wild Bactrian camel | CR | Provisional |
| [ ] Mongolian saiga | EN | Provisional |
| [ ] Przewalski's horse | — (not set) | Add status |
| [ ] Argali | EN | Provisional |
| [ ] Khulan | EN | Provisional |
| [ ] Goitered gazelle | — | Add status |
| [ ] Siberian musk deer | — | Add status |
| [ ] Mongolian marmot | EN | Provisional |
| [ ] Saker falcon | — | Birds Red List (2011) |
| [ ] Steppe eagle | — | Birds Red List (2011) |
| [ ] White-naped crane | — | Birds Red List (2011) |
| [ ] Reindeer (wild) | — | Status of wild reindeer specifically |

## 2. IUCN global status and assessment year

| Species | Shown | To check |
|---|---|---|
| [ ] Mongolian saiga | NT (2023, species) | Category of *S. t. mongolica* as a subspecies |
| [ ] Przewalski's horse | EN (2011) | IUCN reassessed *Equus ferus przewalskii* in 2015 (still EN); confirm which year to cite |
| [ ] Goitered gazelle | VU (2017) | Year |
| [ ] Siberian musk deer | VU (2015) | Year |
| [ ] Mongolian marmot | EN (2016) | Year |
| [ ] Saker falcon | EN (2021) | Year (BirdLife) |
| [ ] Steppe eagle | EN (2021) | Year (BirdLife) |
| [ ] White-naped crane | VU (2018) | Year (BirdLife) |
| [ ] Reindeer | VU (2016) | Year |

## 3. Population figures

| Species | Shown | To check |
|---|---|---|
| [ ] Wild Bactrian camel | No reliable estimate; note cites ~350 (CMS) | Confirm or replace the CMS figure; check the latest Great Gobi A survey |
| [ ] Przewalski's horse | 900+ free-ranging (Animals, 2022) | Hustai ~420 in the note |
| [ ] Argali | No reliable recent national estimate | Check for a recent national survey |
| [ ] Khulan | ~42,000 (IUCN, 2015) | Check for a newer national survey |
| [ ] Reindeer | Note only (Dukha herds, wild rare) | Current herd size and wild numbers |
| [ ] All others | "No reliable estimate" | Add figures only with source + year |

## 4. Facts, threats and protection lines flagged "To verify"

- [ ] **Snow leopard** — Tost Nature Reserve designated in 2016 (protection).
- [ ] **Wild camel** — very shy, flees at long distance, hard to count (fact).
- [ ] **Wild camel** — captive-breeding reserve population (protection).
- [ ] **Saiga** — Sharga and Mankhan nature reserves as core protected areas (protection).
- [ ] **Takhi** — all living takhi descend from about a dozen wild-caught founders (fact).
- [ ] **Khulan** — waterholes dug by khulan used by other animals (fact).
- [ ] **Argali** — long-term radio-collar study in Ikh Nart since the early 2000s (fact).
- [ ] **Argali** — small number of trophy-hunting permits each year (fact).
- [ ] **Saker falcon** — thousands of artificial nests on the steppe (fact).
- [ ] **Saker falcon** — declared Mongolia's national bird in 2012 (fact).
- [ ] **White-naped crane** — bird-ringing station in the Khurkh valley (fact).

## 5. Other content to check

- [ ] **Saiga** — confirm the 2016–2017 die-off was caused by peste des petits ruminants (PPR); the site says "a virus spread from livestock".
- [ ] **Gobi bear** — diet: wild rhubarb (*Rheum nanum*) roots as a key food.
- [ ] **Threats** — "Mongolia is warming faster than the global average" (cite a source, e.g. Mongolia's national communications to the UNFCCC).
- [ ] **Threats** — livestock numbers "tens of millions" (cite the latest National Statistics Office census).
- [ ] **Map** — compare every range polygon with the current IUCN range maps (`src/content/species/*.json` → `mapRange`). They are drawn by hand from the brief and published descriptions and are shown as approximate.
- [ ] **Map** — positions of the three takhi reintroduction sites (`src/data/map.ts`).
- [ ] **Organisations** — the Snow Leopard Conservation Foundation has no link yet; add its official website. The Ministry (mecc.gov.mn), WCS Mongolia and Hustai links were checked on 17 Dec 2026.

## 6. Photos

- [ ] Review the contact sheet at `/contact-sheet/` (run `npm run dev`). Reject wrong species or weak images (see README).
- [ ] Several species photos were not taken in Mongolia (saiga — Kazakhstan/Russia, nominate subspecies; goitered gazelle — Azerbaijan; steppe eagle — Kazakhstan; white-naped crane — Japan). Replace them with Mongolian photos when freely licensed ones become available.
- [ ] Photos of captive animals are labelled "photographed in captivity" in their credits.
