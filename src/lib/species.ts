import { getCollection, type CollectionEntry } from 'astro:content';

export type Species = CollectionEntry<'species'>['data'];
export type Threat = CollectionEntry<'threats'>['data'] & { id: string };

export async function getAllSpecies(): Promise<Species[]> {
  const entries = await getCollection('species');
  return entries.map((e) => e.data).sort((a, b) => a.order - b.order);
}

export async function getThreats(): Promise<Threat[]> {
  const entries = await getCollection('threats');
  return entries.map((e) => ({ ...e.data, id: e.id })).sort((a, b) => a.order - b.order);
}

/** Species sharing at least one habitat, most overlap first */
export function relatedSpecies(all: Species[], s: Species, max = 4): Species[] {
  return all
    .filter((o) => o.slug !== s.slug)
    .map((o) => ({ o, score: o.habitats.filter((h) => s.habitats.includes(h)).length }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.o.order - b.o.order)
    .slice(0, max)
    .map((x) => x.o);
}

export const statusOrder = ['CR', 'EN', 'VU', 'NT', 'LC', 'NE', 'DD'] as const;
