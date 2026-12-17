import en from './en.json';
import mn from './mn.json';

export const locales = ['mn', 'en'] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = 'mn';

export const htmlLang: Record<Lang, string> = { mn: 'mn', en: 'en' };
export const ogLocale: Record<Lang, string> = { mn: 'mn_MN', en: 'en_US' };

type Dict = typeof en;
const dicts: Record<Lang, Dict> = { en, mn };

/** Bilingual text as stored in content files */
export type Bi = { en: string; mn: string };

export function isLang(x: unknown): x is Lang {
  return typeof x === 'string' && (locales as readonly string[]).includes(x);
}

/** Dot-path keys of the dictionary, e.g. "hero.title" */
type Leaves<T, P extends string = ''> = {
  [K in keyof T & string]: T[K] extends string ? `${P}${K}` : T[K] extends unknown[] ? `${P}${K}` : Leaves<T[K], `${P}${K}.`>;
}[keyof T & string];
export type TKey = Leaves<Dict>;

function lookup(obj: any, key: string): any {
  return key.split('.').reduce((o, k) => (o == null ? o : o[k]), obj);
}

/** Returns a translator bound to a language. `{name}` placeholders are replaced from `vars`. */
export function useT(lang: Lang) {
  const dict = dicts[lang];
  const t = (key: TKey, vars?: Record<string, string | number>): string => {
    let s = lookup(dict, key);
    if (typeof s !== 'string') {
      s = lookup(dicts.en, key);
      if (typeof s !== 'string') throw new Error(`Missing i18n key: ${key}`);
    }
    if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v));
    return s;
  };
  /** Raw access for arrays/objects */
  const raw = <T = unknown>(key: string): T => lookup(dict, key) as T;
  return Object.assign(t, { raw, lang });
}

/** Pick the right language from a {en, mn} object */
export const l = (text: Bi, lang: Lang) => text[lang] || text.en;

/** Deploy base path without trailing slash: '' at the domain root, '/wild-mongolia' on GitHub Pages */
export const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '');

/** Prefix a root-relative path with the deploy base: asset('/favicon.svg') */
export const asset = (path: string) => `${BASE}/${path.replace(/^\/+/, '')}`;

/** Build a localized path: href('en', '/species/takhi') → /en/species/takhi/ */
export function href(lang: Lang, path = '/') {
  const clean = path.replace(/^\/+/, '');
  if (!clean) return `${BASE}/${lang}/`;
  if (clean.startsWith('#')) return `${BASE}/${lang}/${clean}`;
  const [p, hash] = clean.split('#');
  const withSlash = p.endsWith('/') || p.includes('?') ? p : `${p}/`;
  return `${BASE}/${lang}/${withSlash}${hash ? `#${hash}` : ''}`;
}

/** Swap the language segment of a pathname (which may include the deploy base) */
export function switchLang(pathname: string, to: Lang) {
  const rest = BASE && pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname;
  const parts = rest.split('/');
  if (!isLang(parts[1])) return `${BASE}/${to}/`;
  parts[1] = to;
  return BASE + parts.join('/');
}

export const otherLang = (lang: Lang): Lang => (lang === 'mn' ? 'en' : 'mn');

export const langStaticPaths = () => locales.map((lang) => ({ params: { lang } }));
