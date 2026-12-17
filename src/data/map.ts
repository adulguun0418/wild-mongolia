/** Static map features. Coordinates are [longitude, latitude]. */
export type RegionKey = 'altai' | 'gobiAltai' | 'khangai' | 'khentii' | 'khuvsgul' | 'lakes' | 'gobi' | 'east';

export const regions: { key: RegionKey; at: [number, number] }[] = [
  { key: 'altai', at: [90.6, 48.35] },
  { key: 'lakes', at: [93.4, 49.35] },
  { key: 'khuvsgul', at: [99.6, 51.25] },
  { key: 'khangai', at: [99.4, 47.45] },
  { key: 'khentii', at: [109.6, 48.75] },
  { key: 'gobiAltai', at: [98.6, 45.1] },
  { key: 'gobi', at: [105.5, 43.3] },
  { key: 'east', at: [114.8, 46.9] },
];

export const ulaanbaatar: [number, number] = [106.92, 47.92];

export type SiteKey = 'hustai' | 'takhinTal' | 'khomiinTal';
/** Takhi reintroduction sites (approximate positions of the release areas) */
export const sites: { key: SiteKey; at: [number, number]; species: string }[] = [
  { key: 'hustai', at: [105.95, 47.72], species: 'takhi' },
  { key: 'takhinTal', at: [93.65, 45.53], species: 'takhi' },
  { key: 'khomiinTal', at: [95.3, 47.7], species: 'takhi' },
];
