/**
 * Wikimedia Commons photo fetcher for WILD MONGOLIA.
 *
 *   npm run photos:fetch -- review     search Commons, score candidates, build review montages
 *                                      in .photo-cache/review/ (nothing is written to src/)
 *   npm run photos:fetch               download the selected photos into src/assets/photos/
 *                                      and write src/data/photo-credits.json
 *   npm run photos:fetch -- download --only snow-leopard,takhi
 *
 * Selection: scripts/photo-selection.json maps a target id to an ordered list of
 * Commons file titles ("File:....jpg"). Pinned titles always win; targets without a
 * pin fall back to the best-scoring search candidates.
 *
 * Only CC0, Public Domain, CC BY and CC BY-SA (any version) are accepted. Licences are
 * re-checked at download time against the live Commons metadata.
 */
import { mkdir, readFile, writeFile, readdir, unlink } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import sharp, { type OverlayOptions } from 'sharp';
import { targets, type PhotoTarget } from './photo-config.ts';

const API = 'https://commons.wikimedia.org/w/api.php';
const USER_AGENT =
  'WildMongoliaPhotoFetcher/1.0 (educational conservation website; https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia)';

const ROOT = path.resolve(import.meta.dirname, '..');
const CACHE = path.join(ROOT, '.photo-cache');
const REVIEW_DIR = path.join(CACHE, 'review');
const PHOTO_DIR = path.join(ROOT, 'src', 'assets', 'photos');
const CREDITS_FILE = path.join(ROOT, 'src', 'data', 'photo-credits.json');
const SELECTION_FILE = path.join(ROOT, 'scripts', 'photo-selection.json');
const CANDIDATES_FILE = path.join(CACHE, 'candidates.json');

/** Mongolia bounding box (lon/lat) */
const MN_BBOX = { minLon: 87.7, maxLon: 119.95, minLat: 41.55, maxLat: 52.15 };

type Meta = Record<string, { value: string } | undefined>;

type Candidate = {
  title: string;
  pageUrl: string;
  width: number;
  height: number;
  mime: string;
  license: string;
  licenseUrl: string;
  author: string;
  description: string;
  categories: string;
  lat?: number;
  lon?: number;
  score: number;
  reasons: string[];
  thumb330?: string;
};

export type PhotoCredit = {
  file: string;
  target: string;
  species: string | null;
  title: string;
  author: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
  description: string;
  width: number;
  height: number;
  inMongolia: boolean;
  captive: boolean;
};

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function api(params: Record<string, string>, attempt = 0): Promise<any> {
  const url = new URL(API);
  url.search = new URLSearchParams({ format: 'json', formatversion: '2', maxlag: '5', ...params }).toString();
  const res = await fetch(url, { headers: { 'User-Agent': USER_AGENT, 'Api-User-Agent': USER_AGENT } });
  const body = res.ok ? await res.json() : null;
  if (!res.ok || body?.error) {
    const code = body?.error?.code ?? res.status;
    if (attempt < 6) {
      const wait = 1500 * 2 ** attempt;
      console.warn(`  API ${code}, retrying in ${wait}ms`);
      await sleep(wait);
      return api(params, attempt + 1);
    }
    throw new Error(`Commons API failed: ${code}`);
  }
  return body;
}

const stripHtml = (s = '') =>
  s
    .replace(/<[^>]*>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();

/** Accept CC0, Public Domain, CC BY, CC BY-SA (any version). Reject NC/ND/fair use/GFDL-only. */
export function licenseAllowed(shortName: string, meta: Meta): boolean {
  const l = shortName.toLowerCase().trim();
  if (!l) return false;
  if (/\bnc\b|non-?commercial|\bnd\b|no-?deriv|fair use|non-free/.test(l)) return false;
  if (meta.NonFree?.value === 'true') return false;
  if (/^cc0\b/.test(l)) return true;
  if (/^(public domain|pd\b|pd-)/.test(l)) return true;
  if (/^cc[ -]by(-sa)?([ -]\d(\.\d)?)?(\s+[a-z-]+)?$/.test(l)) return true;
  return false;
}

const ZOO_WORDS = [
  'zoo',
  'tierpark',
  'tiergarten',
  'zoolog',
  'captive',
  'captivity',
  'wildpark',
  'wildlife park',
  'safari park',
  'dierenpark',
  'diergaarde',
  'parc animalier',
  'zoopark',
  'artis',
  'blijdorp',
  'whipsnade',
  'highland wildlife',
  'falconry',
  'bird show',
  'aviary',
  'schloss hof',
  'farm',
  'domestic',
  'domesticus',
  'bactrianus',
];
const REJECT_WORDS = [
  'skull',
  'skeleton',
  'museum',
  'specimen',
  'stuffed',
  'taxiderm',
  'stamp',
  'illustration',
  'drawing',
  'painting',
  'lithograph',
  'engraving',
  'coin',
  'statue',
  'sculpture',
  'logo',
  'poster',
  'banknote',
  'diagram',
  ' map',
  'range map',
  'distribution',
  'plate ',
  'naturalis',
  'naturkunde',
];

function scoreCandidate(t: PhotoTarget, page: any): Candidate | null {
  const info = page.imageinfo?.[0];
  if (!info) return null;
  const meta: Meta = info.extmetadata ?? {};
  const license = stripHtml(meta.LicenseShortName?.value);
  const title: string = page.title;
  const description = stripHtml(meta.ImageDescription?.value).slice(0, 600);
  const categories = stripHtml(meta.Categories?.value).replace(/\|/g, ', ');
  const hay = `${title} ${description} ${categories}`.toLowerCase();
  const reasons: string[] = [];

  if (info.mime !== 'image/jpeg') return null;
  if (!licenseAllowed(license, meta)) return null;
  if (info.width < t.minWidth) return null;
  if (t.mustMatch && !t.mustMatch.some((w) => hay.includes(w.toLowerCase()))) return null;
  if (REJECT_WORDS.some((w) => hay.includes(w))) return null;

  let score = 0;
  const lat = meta.GPSLatitude ? Number(meta.GPSLatitude.value) : undefined;
  const lon = meta.GPSLongitude ? Number(meta.GPSLongitude.value) : undefined;
  const gpsInMn =
    lat !== undefined &&
    lon !== undefined &&
    lon >= MN_BBOX.minLon &&
    lon <= MN_BBOX.maxLon &&
    lat >= MN_BBOX.minLat &&
    lat <= MN_BBOX.maxLat;
  if (gpsInMn) {
    score += 6;
    reasons.push('GPS in MN');
  }
  if (/mongol|монгол/.test(hay)) {
    score += 5;
    reasons.push('mentions Mongolia');
  } else if (/kazakh|kyrgyz|altai|gobi|tuva|buryat|central asia|tibet|ladakh|qinghai|xinjiang|uzbek|tajik|dauria|siberia/.test(hay)) {
    score += 2;
    reasons.push('Central Asia');
  }
  if (ZOO_WORDS.some((w) => hay.includes(w))) {
    score -= 6;
    reasons.push('captive?');
  }
  if (/featured pictures/.test(hay)) {
    score += 4;
    reasons.push('featured');
  } else if (/quality images/.test(hay)) {
    score += 3;
    reasons.push('QI');
  } else if (/valued images/.test(hay)) {
    score += 2;
    reasons.push('VI');
  }
  score += Math.min(3, Math.log2(info.width / t.minWidth + 1));
  if (info.width / info.height >= 1.3) score += 1;
  if (info.width / info.height < 0.9) score -= 1;

  return {
    title,
    pageUrl: info.descriptionurl,
    width: info.width,
    height: info.height,
    mime: info.mime,
    license,
    licenseUrl: stripHtml(meta.LicenseUrl?.value),
    author: stripHtml(meta.Artist?.value) || stripHtml(meta.Credit?.value) || 'Unknown author',
    description,
    categories,
    lat,
    lon,
    score: Math.round(score * 10) / 10,
    reasons,
    thumb330: info.thumburl,
  };
}

const IIPROP = 'url|size|mime|extmetadata';
const EXTMETA =
  'LicenseShortName|LicenseUrl|Artist|Credit|ImageDescription|Categories|GPSLatitude|GPSLongitude|NonFree|UsageTerms|AttributionRequired|ObjectName';

async function searchTarget(t: PhotoTarget): Promise<Candidate[]> {
  const found = new Map<string, Candidate>();
  for (const q of t.queries) {
    console.log(`  search: ${q}`);
    let data: any;
    try {
      data = await api({
        action: 'query',
        generator: 'search',
        gsrsearch: `${q} filetype:bitmap`,
        gsrnamespace: '6',
        gsrlimit: '40',
        prop: 'imageinfo',
        iiprop: IIPROP,
        iiurlwidth: '330',
        iiextmetadatafilter: EXTMETA,
      });
    } catch (e) {
      console.warn(`  skipped query (${(e as Error).message})`);
      continue;
    }
    for (const page of data.query?.pages ?? []) {
      if (found.has(page.title)) continue;
      const c = scoreCandidate(t, page);
      if (c) found.set(page.title, c);
    }
    await sleep(400);
  }
  return [...found.values()].sort((a, b) => b.score - a.score);
}

async function download(url: string, attempt = 0): Promise<Buffer> {
  const res = await fetch(url, { headers: { 'User-Agent': USER_AGENT } });
  if (!res.ok) {
    if ((res.status === 429 || res.status >= 500) && attempt < 6) {
      const retryAfter = Number(res.headers.get('retry-after'));
      const wait = Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter * 1000 : 5000 * 2 ** attempt;
      console.warn(`  HTTP ${res.status}, waiting ${Math.round(wait / 1000)}s`);
      await sleep(wait);
      return download(url, attempt + 1);
    }
    throw new Error(`Download failed ${res.status}: ${url}`);
  }
  return Buffer.from(await res.arrayBuffer());
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

async function buildMontage(id: string, cands: Candidate[]) {
  const tile = 330;
  const labelH = 54;
  const cols = 4;
  const list = cands.slice(0, 12);
  const rows = Math.ceil(list.length / cols) || 1;
  const composites: OverlayOptions[] = [];
  for (const [i, c] of list.entries()) {
    const x = (i % cols) * tile;
    const y = Math.floor(i / cols) * (tile + labelH);
    try {
      const buf = await download(c.thumb330!);
      const img = await sharp(buf).resize(tile, tile, { fit: 'cover' }).jpeg().toBuffer();
      composites.push({ input: img, left: x, top: y });
    } catch {
      /* leave tile empty */
    }
    const label = `<svg width="${tile}" height="${labelH}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#111"/>
      <text x="6" y="20" font-family="Arial" font-size="17" font-weight="bold" fill="#ffd36b">#${i + 1}  s=${c.score}  ${c.width}px</text>
      <text x="6" y="42" font-family="Arial" font-size="13" fill="#ddd">${esc(c.title.slice(5, 52))}</text>
    </svg>`;
    composites.push({ input: Buffer.from(label), left: x, top: y + tile });
    await sleep(150);
  }
  await sharp({
    create: { width: cols * tile, height: rows * (tile + labelH), channels: 3, background: '#222' },
  })
    .composite(composites)
    .jpeg({ quality: 80 })
    .toFile(path.join(REVIEW_DIR, `${id}.jpg`));
}

function parseOnly(): Set<string> | null {
  const i = process.argv.indexOf('--only');
  if (i === -1) return null;
  return new Set(process.argv[i + 1].split(','));
}

async function review() {
  await mkdir(REVIEW_DIR, { recursive: true });
  const only = parseOnly();
  const all: Record<string, Candidate[]> = existsSync(CANDIDATES_FILE)
    ? JSON.parse(await readFile(CANDIDATES_FILE, 'utf8'))
    : {};
  for (const t of targets) {
    if (only && !only.has(t.id)) continue;
    if (process.argv.includes('--resume') && all[t.id]?.length) continue;
    console.log(`\n[${t.id}]`);
    const cands = await searchTarget(t);
    all[t.id] = cands;
    console.log(`  ${cands.length} licensed candidates`);
    await buildMontage(t.id, cands);
    await writeFile(CANDIDATES_FILE, JSON.stringify(all, null, 2));
  }
  console.log(`\nReview montages written to ${REVIEW_DIR}`);
}

async function imageInfo(titles: string[]): Promise<Map<string, any>> {
  const out = new Map<string, any>();
  for (let i = 0; i < titles.length; i += 20) {
    const data = await api({
      action: 'query',
      titles: titles.slice(i, i + 20).join('|'),
      prop: 'imageinfo',
      iiprop: IIPROP,
      iiextmetadatafilter: EXTMETA,
    });
    const norm = new Map<string, string>(
      (data.query?.normalized ?? []).map((n: any) => [n.to, n.from] as [string, string]),
    );
    for (const p of data.query?.pages ?? []) {
      out.set(norm.get(p.title) ?? p.title, p);
      out.set(p.title, p);
    }
    await sleep(300);
  }
  return out;
}

async function thumbUrl(title: string, width: number): Promise<string> {
  const data = await api({ action: 'query', titles: title, prop: 'imageinfo', iiprop: 'url', iiurlwidth: String(width) });
  return data.query.pages[0].imageinfo[0].thumburl;
}

async function saveCredits(credits: PhotoCredit[]) {
  credits.sort((a, b) => a.file.localeCompare(b.file, 'en', { numeric: true }));
  await mkdir(path.dirname(CREDITS_FILE), { recursive: true });
  await writeFile(CREDITS_FILE, JSON.stringify(credits, null, 2) + '\n');
}

async function downloadSelected() {
  const only = parseOnly();
  type Pick = string | { title: string; captive?: boolean };
  const selection: Record<string, Pick[]> = existsSync(SELECTION_FILE)
    ? JSON.parse(await readFile(SELECTION_FILE, 'utf8'))
    : {};
  const candidates: Record<string, Candidate[]> = existsSync(CANDIDATES_FILE)
    ? JSON.parse(await readFile(CANDIDATES_FILE, 'utf8'))
    : {};
  const credits: PhotoCredit[] = existsSync(CREDITS_FILE) ? JSON.parse(await readFile(CREDITS_FILE, 'utf8')) : [];
  await mkdir(PHOTO_DIR, { recursive: true });

  for (const t of targets) {
    if (only && !only.has(t.id)) continue;
    const picks = (selection[t.id] ?? []).map((p) => (typeof p === 'string' ? { title: p } : p));
    const overrides = new Map(picks.map((p) => [p.title, p]));
    let titles = picks.map((p) => p.title);
    if (!titles.length) {
      if (!candidates[t.id]) {
        console.log(`[${t.id}] no selection or candidates, searching…`);
        candidates[t.id] = await searchTarget(t);
      }
      titles = candidates[t.id].slice(0, t.count).map((c) => c.title);
    }
    if (!titles.length) {
      console.warn(`[${t.id}] nothing to download — the site will show a placeholder`);
      continue;
    }
    console.log(`\n[${t.id}] downloading ${titles.length}`);

    // Remove previous files + credits for this target
    for (const f of await readdir(PHOTO_DIR)) {
      if (f.startsWith(`${t.id}-`)) await unlink(path.join(PHOTO_DIR, f));
    }
    for (let i = credits.length - 1; i >= 0; i--) if (credits[i].target === t.id) credits.splice(i, 1);

    const infos = await imageInfo(titles);
    let n = 0;
    for (const title of titles) {
      const page = infos.get(title);
      const info = page?.imageinfo?.[0];
      if (!info) {
        console.warn(`  missing on Commons: ${title}`);
        continue;
      }
      const meta: Meta = info.extmetadata ?? {};
      const override = overrides.get(title);
      const license = stripHtml(meta.LicenseShortName?.value);
      if (!licenseAllowed(license, meta)) {
        console.warn(`  REJECTED licence "${license}": ${title}`);
        continue;
      }
      n++;
      const isLandscape = t.species === null || n === 1;
      const want = Math.min(info.width, isLandscape ? 2560 : 1920);
      let url = info.url as string;
      if (info.width > want) {
        try {
          url = await thumbUrl(title, want);
        } catch {
          url = await thumbUrl(title, 1920);
        }
      }
      const buf = await download(url);
      const file = `${t.id}-${n}.jpg`;
      // Normalise: strip metadata, cap long edge, good-quality JPEG master (astro:assets makes AVIF/WebP)
      const img = sharp(buf).rotate().resize({ width: 2560, height: 2560, fit: 'inside', withoutEnlargement: true });
      const out = await img.jpeg({ quality: 86, mozjpeg: true }).toBuffer({ resolveWithObject: true });
      await writeFile(path.join(PHOTO_DIR, file), out.data);
      const description = stripHtml(meta.ImageDescription?.value).slice(0, 400);
      const hay = `${title} ${description} ${stripHtml(meta.Categories?.value)}`.toLowerCase();
      const lat = meta.GPSLatitude ? Number(meta.GPSLatitude.value) : NaN;
      const lon = meta.GPSLongitude ? Number(meta.GPSLongitude.value) : NaN;
      credits.push({
        file,
        target: t.id,
        species: t.species,
        title: title.replace(/^File:/, '').replace(/\.[a-z]+$/i, ''),
        author: (stripHtml(meta.Artist?.value) || stripHtml(meta.Credit?.value) || 'Unknown author').slice(0, 120),
        license,
        licenseUrl: stripHtml(meta.LicenseUrl?.value),
        sourceUrl: info.descriptionurl,
        description,
        width: out.info.width,
        height: out.info.height,
        inMongolia:
          /mongol|монгол/.test(hay) ||
          (lon >= MN_BBOX.minLon && lon <= MN_BBOX.maxLon && lat >= MN_BBOX.minLat && lat <= MN_BBOX.maxLat),
        captive: t.species !== null && (override?.captive ?? ZOO_WORDS.some((w) => hay.includes(w))),
      });
      console.log(`  ✓ ${file}  ${license}  ${out.info.width}×${out.info.height}`);
      await sleep(1500);
    }
    await saveCredits(credits);
  }
  await saveCredits(credits);
  console.log(`\nWrote ${credits.length} credits to ${path.relative(ROOT, CREDITS_FILE)}`);
}

const mode = process.argv[2] ?? 'download';
if (mode === 'review') await review();
else await downloadSelected();
