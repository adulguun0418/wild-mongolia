import type { ImageMetadata } from 'astro';
import creditsJson from '../data/photo-credits.json';
import type { Lang, Bi } from '../i18n';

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

const images = import.meta.glob<{ default: ImageMetadata }>('/src/assets/photos/*.{jpg,jpeg,png,webp}', {
  eager: true,
});

const byFile = new Map<string, ImageMetadata>(
  Object.entries(images).map(([path, mod]) => [path.split('/').pop()!, mod.default]),
);

export const credits = creditsJson as PhotoCredit[];
const creditByFile = new Map(credits.map((c) => [c.file, c]));

export function getImage(file?: string | null): ImageMetadata | undefined {
  return file ? byFile.get(file) : undefined;
}

export function getCredit(file?: string | null): PhotoCredit | undefined {
  return file ? creditByFile.get(file) : undefined;
}

/** Shorten a licence name for the small on-photo credit line */
export const shortLicense = (l: string) => l.replace(/^Public domain$/i, 'Public domain').replace(/\s+/g, ' ');

export type PhotoRef = { file: string; alt: Bi; position?: string };

/** Landscape/section photos used outside species pages, with bilingual alt text */
export type SitePhotoKey =
  | 'hero'
  | 'intro'
  | 'closing'
  | 'steppe'
  | 'gobi'
  | 'altai'
  | 'taiga'
  | 'wetland'
  | 'hustai'
  | 'research'
  | 'conflict';

export const altFor = (p: { alt: Bi }, lang: Lang) => p.alt[lang] || p.alt.en;
