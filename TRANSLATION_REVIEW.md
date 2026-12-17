# TRANSLATION REVIEW — Mongolian copy

All Mongolian text on the site was written for this project and **needs review by a
native Mongolian speaker** before launch, ideally someone familiar with conservation
terminology. The aim is natural, grammatical Cyrillic, not a word-for-word rendering of
the English.

## Where the Mongolian text lives

| What | File |
|---|---|
| Interface: navigation, headings, buttons, filters, map, footer, 404, about, credits | `src/i18n/mn.json` |
| Species content (names, intro, habitat, diet, facts, threats, protection, alt text) | `src/content/species/*.json` → every `"mn"` field |
| Threats section | `src/content/threats/*.json` |
| Photo alt text for landscapes and sections | `src/data/site-photos.ts` |

## Terms that must stay consistent

IUCN Red List categories (as specified in the brief):

| Code | Mongolian | English |
|---|---|---|
| CR | Устаж болзошгүй | Critically Endangered |
| EN | Устаж байгаа | Endangered |
| VU | Эмзэг | Vulnerable |
| NT | Ховордож болзошгүй | Near Threatened |
| LC | Анхаарал багатай | Least Concern |
| NE | Үнэлгээ хийгдээгүй | Not Evaluated |
| DD | Мэдээлэл дутмаг | Data Deficient *(added; please confirm)* |

Species names: Цоохор ирвэс, Мазаалай, Хавтгай, Монгол бөхөн, Тахь, Аргаль, Хулан, Хар
сүүлт зээр, Хүдэр, Тарвага, Идлэг шонхор, Тал бүргэд, Цэн тогоруу, Цаа буга.

## Choices worth a second look

- [ ] **Tagline**: “Танин мэд. Ойлго. Хамгаал.” for “Discover. Understand. Protect.”
- [ ] **Hero headline**: “Зэрлэг байгалийг хамгаалах нь үнэ цэнэтэй.” (from the brief).
- [ ] **Section titles**: “Нэг нутаг. Гайхамшигт амьдрал.”, “Зэрлэг байгальтай танилц.”, “Зургаан түүхээс илүү.”, “Тэдний ертөнцийг тань.”, “Тэдний тулгарч буй сорилтууд.”, “Ирээдүй бидний гарт.”
- [ ] **Closing**: “Монголыг зэрлэгээр нь үлдээе.” (from the brief).
- [ ] **Nav item “About”** rendered as “Төслийн тухай” (About the project) rather than “Бидний тухай”.
- [ ] **Organisation names**: “Байгаль хамгаалах дэлхийн сан (WWF) Монгол”, “Зэрлэг амьтан хамгаалах нийгэмлэг (WCS) Монгол”, “Ирвэс хамгаалах сан” for the Snow Leopard Conservation Foundation — confirm the official Mongolian names.
- [ ] **Protected-area names**: “Говийн их дархан газрын “А”/“Б” хэсэг”, “Хустайн байгалийн цогцолборт газар”, “Хомын тал”, “Тахийн тал”, “Шарга, Манханы байгалийн нөөц газар”, “Тост байгалийн нөөц газар”.
- [ ] **Gobi bear diet**: “гишүүнэ (зэрлэг рашаан)” for wild rhubarb — confirm the right plant name.
- [ ] **Goitered gazelle**: the English name is explained as “бахлууртай зээр”; check this reads naturally.
- [ ] **Reindeer**: “цаатан (духа)” — confirm the preferred way to refer to the Dukha people.
- [ ] **Map region labels**: Монгол Алтай, Говь-Алтай, Хангай, Хэнтий, Хөвсгөлийн тайга, Их нууруудын хотгор, Говь, Дорнод тал.
- [ ] **Range label**: “Ойролцоо тархац: {name}” is used instead of a genitive form so it works for every species name.
- [ ] **Population source names** (“ДБХС Монгол”, “БОАЖЯ”) — check abbreviations are current.

## Typography

Mongolian needs Ө ө Ү ү. The site self-hosts Noto Sans and Noto Serif with the
`cyrillic-ext` subset. Open `/type-test/` in the dev server to confirm every weight and
style renders these letters without fallback glyphs.
