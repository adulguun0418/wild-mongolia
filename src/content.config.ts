import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Bilingual text */
const bi = z.object({ en: z.string().min(1), mn: z.string().min(1) });
/** Bilingual text that can be flagged as unconfirmed */
const biFact = bi.extend({ verified: z.boolean().default(true) });

export const statusCodes = ['CR', 'EN', 'VU', 'NT', 'LC', 'NE', 'DD'] as const;
export const habitatCodes = ['mountains', 'gobi', 'steppe', 'taiga', 'wetlands'] as const;

const lonLat = z.tuple([z.number().min(87).max(120.5), z.number().min(41).max(52.5)]);

const photo = z.object({
  /** File name in src/assets/photos/ (credits are resolved from src/data/photo-credits.json) */
  file: z.string(),
  alt: bi,
  /** CSS object-position so the animal stays in frame, e.g. "60% 40%" */
  position: z.string().default('50% 50%'),
  /** Optional overrides; normally taken from photo-credits.json */
  credit: z.string().optional(),
  license: z.string().optional(),
  sourceUrl: z.url().optional(),
});

const species = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/species' }),
  schema: z.object({
    slug: z.string().regex(/^[a-z0-9-]+$/),
    order: z.number().int(),
    name: bi,
    scientificName: z.string(),
    category: z.enum(['mammal', 'bird']),
    habitats: z.array(z.enum(habitatCodes)).min(1),
    featured: z.boolean().default(false),
    iucn: z.object({
      status: z.enum(statusCodes),
      year: z.number().int().optional(),
      note: bi.optional(),
      verified: z.boolean().default(true),
    }),
    national: z.object({
      status: z.enum(statusCodes).optional(),
      source: bi,
      verified: z.boolean(),
    }),
    population: z.object({
      value: z.string().optional(),
      range: z.string().optional(),
      year: z.string().optional(),
      source: bi.optional(),
      note: bi.optional(),
      verified: z.boolean(),
    }),
    short: bi,
    intro: bi,
    habitat: bi,
    distribution: bi,
    diet: bi,
    facts: z.array(biFact).min(2).max(4),
    threats: z.array(biFact).min(1),
    protection: z.array(biFact).min(1),
    photos: z.array(photo).default([]),
    mapRange: z.object({
      /** Polygons in [lon, lat]; clipped to Mongolia's outline when drawn */
      polygons: z.array(z.array(lonLat).min(3)).default([]),
      /** Optional point sites (e.g. reintroduction sites) referenced by id in src/data/map.ts */
      sites: z.array(z.string()).default([]),
    }),
  }),
});

const threats = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/threats' }),
  schema: z.object({
    order: z.number().int(),
    title: bi,
    text: bi,
    photo: photo.optional(),
    species: z.array(z.string()).min(1),
  }),
});

export const collections = { species, threats };
