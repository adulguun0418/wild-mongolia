/**
 * Extracts Mongolia (ISO 3166-1 numeric 496) from Natural Earth via the
 * `world-atlas` package (countries-50m) and writes it as GeoJSON to
 * src/data/mongolia.geo.json. The projection itself happens at build time in
 * src/components/HabitatMap.astro with d3-geo, so no client-side map code ships.
 *
 *   npm run map:build
 */
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';

const ROOT = path.resolve(import.meta.dirname, '..');
const topo = JSON.parse(
  await readFile(path.join(ROOT, 'node_modules/world-atlas/countries-50m.json'), 'utf8'),
) as Topology<{ countries: GeometryCollection<{ name: string }> }>;

const all = feature(topo, topo.objects.countries);
const mongolia = all.features.find((f) => String(f.id) === '496');
if (!mongolia) throw new Error('Mongolia (496) not found in countries-50m');

const round = (n: number) => Math.round(n * 1e4) / 1e4;
const roundCoords = (c: any): any => (typeof c[0] === 'number' ? c.map(round) : c.map(roundCoords));
const geometry = mongolia.geometry as any;
geometry.coordinates = roundCoords(geometry.coordinates);

const out = {
  type: 'FeatureCollection',
  source: 'Natural Earth 1:50m via world-atlas (public domain)',
  features: [{ type: 'Feature', id: '496', properties: { name: 'Mongolia' }, geometry }],
};
await writeFile(path.join(ROOT, 'src/data/mongolia.geo.json'), JSON.stringify(out));
console.log('Wrote src/data/mongolia.geo.json');
