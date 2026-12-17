/**
 * Photo targets for scripts/fetch-photos.ts.
 *
 * Each target lists Wikimedia Commons search queries. The script scores every
 * result (licence, size, Mongolia/Central Asia hints, wild vs captive) and keeps
 * the best `count` images. After reviewing the contact sheet, pin exact choices
 * in scripts/photo-selection.json; pinned files always win over search results.
 */
export type PhotoTarget = {
  /** Key used in file names and in photo-selection.json */
  id: string;
  /** Species slug the photos belong to, or null for landscapes */
  species: string | null;
  /** Commons search queries, most specific first */
  queries: string[];
  /** How many photos to keep (first one = hero/card) */
  count: number;
  /** Minimum original width in px */
  minWidth: number;
  /** Words that must appear in title/description/categories (any of them) */
  mustMatch?: string[];
};

export const targets: PhotoTarget[] = [
  {
    id: 'snow-leopard',
    species: 'snow-leopard',
    queries: ['Panthera uncia Mongolia', 'snow leopard Mongolia', 'snow leopard Ladakh', 'snow leopard Spiti', 'snow leopard Hemis', 'wild snow leopard', 'snow leopard Kibber', 'Panthera uncia'],
    count: 4,
    minWidth: 1600,
    mustMatch: ['uncia', 'snow leopard'],
  },
  {
    id: 'gobi-bear',
    species: 'gobi-bear',
    queries: ['Gobi bear', 'Ursus arctos gobiensis', 'Mazaalai', 'Great Gobi A'],
    count: 3,
    minWidth: 1000,
    mustMatch: ['gobi bear', 'gobiensis', 'mazaalai', 'great gobi'],
  },
  {
    id: 'wild-camel',
    species: 'wild-camel',
    queries: ['Camelus ferus Great Gobi', 'wild camel Mongolia Gobi', 'Хавтгай', 'Camelus ferus Mongolia', 'wild Bactrian camel', 'Camelus ferus'],
    count: 3,
    minWidth: 1000,
    mustMatch: ['camelus ferus', 'wild bactrian', 'wild camel', 'хавтгай'],
  },
  {
    id: 'saiga',
    species: 'saiga',
    queries: ['Saiga tatarica mongolica', 'Saiga mongolica', 'Mongolian saiga', 'saiga Mongolia', 'Saiga borealis', 'Saiga tatarica'],
    count: 3,
    minWidth: 1000,
    mustMatch: ['saiga'],
  },
  {
    id: 'takhi',
    species: 'takhi',
    queries: ['Przewalski horse Hustai', 'Equus ferus przewalskii Mongolia', 'takhi Mongolia', 'Przewalski horse steppe'],
    count: 4,
    minWidth: 1600,
    mustMatch: ['przewalsk', 'takhi', 'takh'],
  },
  {
    id: 'argali',
    species: 'argali',
    queries: ['Ovis ammon ammon', 'Ovis ammon Mongolia', 'Altai argali', 'argali sheep', 'Ovis ammon darwini', 'Ovis ammon'],
    count: 3,
    minWidth: 1000,
    mustMatch: ['ovis ammon', 'argali sheep', 'altai argali', 'argali ram', 'argali ewe'],
  },
  {
    id: 'khulan',
    species: 'khulan',
    queries: ['Equus hemionus hemionus Mongolia', 'khulan Mongolia', 'Mongolian wild ass', 'Equus hemionus Gobi'],
    count: 3,
    minWidth: 1000,
    mustMatch: ['hemionus', 'khulan', 'wild ass', 'kulan'],
  },
  {
    id: 'goitered-gazelle',
    species: 'goitered-gazelle',
    queries: ['Gazella subgutturosa Mongolia', 'Gazella subgutturosa', 'goitered gazelle'],
    count: 3,
    minWidth: 1000,
    mustMatch: ['subgutturosa', 'goitered', 'black-tailed gazelle'],
  },
  {
    id: 'musk-deer',
    species: 'musk-deer',
    queries: ['Moschus moschiferus', 'Siberian musk deer', 'кабарга', 'Moschus moschiferus wild', 'musk deer Mongolia'],
    count: 3,
    minWidth: 1000,
    mustMatch: ['moschiferus', 'musk deer'],
  },
  {
    id: 'marmot',
    species: 'marmot',
    queries: ['Marmota sibirica Mongolia', 'Marmota sibirica', 'Mongolian marmot', 'tarbagan marmot'],
    count: 3,
    minWidth: 1000,
    mustMatch: ['sibirica', 'mongolian marmot', 'tarbagan', 'tarvaga'],
  },
  {
    id: 'saker-falcon',
    species: 'saker-falcon',
    queries: ['Falco cherrug Mongolia', 'saker falcon Mongolia', 'saker falcon wild', 'Falco cherrug nest', 'Falco cherrug'],
    count: 3,
    minWidth: 1000,
    mustMatch: ['cherrug', 'saker'],
  },
  {
    id: 'steppe-eagle',
    species: 'steppe-eagle',
    queries: ['Aquila nipalensis Mongolia', 'steppe eagle Mongolia', 'Aquila nipalensis'],
    count: 3,
    minWidth: 1000,
    mustMatch: ['nipalensis', 'steppe eagle'],
  },
  {
    id: 'white-naped-crane',
    species: 'white-naped-crane',
    queries: ['Antigone vipio Mongolia', 'Grus vipio', 'Antigone vipio', 'white-naped crane'],
    count: 3,
    minWidth: 1000,
    mustMatch: ['vipio', 'white-naped'],
  },
  {
    id: 'reindeer',
    species: 'reindeer',
    queries: ['reindeer Khövsgöl', 'Dukha reindeer', 'Tsaatan reindeer', 'reindeer Mongolia taiga'],
    count: 3,
    minWidth: 1000,
    mustMatch: ['reindeer', 'rangifer', 'dukha', 'tsaatan'],
  },
  // Landscapes
  {
    id: 'landscape-steppe',
    species: null,
    queries: ['Mongolian steppe', 'steppe Mongolia grassland', 'Mongolia steppe landscape'],
    count: 2,
    minWidth: 1900,
    mustMatch: ['steppe', 'grassland'],
  },
  {
    id: 'landscape-gobi',
    species: null,
    queries: ['Khongoryn Els', 'Gobi desert dunes Mongolia', 'Gobi desert Mongolia'],
    count: 2,
    minWidth: 1900,
    mustMatch: ['gobi', 'khongor', 'dune'],
  },
  {
    id: 'landscape-altai',
    species: null,
    queries: ['Altai Tavan Bogd', 'Mongolian Altai mountains', 'Altai mountains Mongolia'],
    count: 2,
    minWidth: 1900,
    mustMatch: ['altai', 'tavan bogd'],
  },
  {
    id: 'landscape-taiga',
    species: null,
    queries: ['Khövsgöl Lake', 'Khuvsgul lake', 'Hovsgol lake forest', 'Mongolia taiga'],
    count: 2,
    minWidth: 1900,
    mustMatch: ['khövsgöl', 'khuvsgul', 'hovsgol', 'hövsgöl', 'taiga', 'khovsgol'],
  },
  {
    id: 'landscape-dusk',
    species: null,
    queries: ['Mongolia sunset steppe', 'Mongolia sunset landscape', 'Mongolia dusk'],
    count: 2,
    minWidth: 1900,
    mustMatch: ['sunset', 'dusk', 'evening', 'twilight'],
  },
  {
    id: 'landscape-wetland',
    species: null,
    queries: ['Mongolia wetland lake birds', 'Mongolia lake steppe', 'Khar Us Nuur'],
    count: 1,
    minWidth: 1600,
    mustMatch: ['lake', 'nuur', 'wetland', 'river'],
  },
  // Threats & conservation
  {
    id: 'threat-livestock',
    species: null,
    queries: ['goats Mongolia herd', 'Mongolia livestock herd steppe', 'sheep goats Mongolia'],
    count: 1,
    minWidth: 1400,
    mustMatch: ['goat', 'sheep', 'herd', 'livestock'],
  },
  {
    id: 'threat-mining',
    species: null,
    queries: ['Mongolia mine', 'Oyu Tolgoi', 'coal trucks Mongolia Gobi', 'mining Mongolia'],
    count: 1,
    minWidth: 1400,
    mustMatch: ['mine', 'mining', 'coal', 'oyu tolgoi', 'truck'],
  },
  {
    id: 'threat-degradation',
    species: null,
    queries: ['desertification Mongolia', 'overgrazing Mongolia', 'degraded steppe Mongolia'],
    count: 1,
    minWidth: 1200,
    mustMatch: ['desertif', 'overgraz', 'degrad', 'erosion', 'dust'],
  },
  {
    id: 'threat-climate',
    species: null,
    queries: ['dry lake Mongolia', 'Mongolia drought', 'dzud Mongolia', 'Gobi dry river'],
    count: 1,
    minWidth: 1200,
    mustMatch: ['dry', 'drought', 'dzud', 'desic', 'salt'],
  },
  {
    id: 'threat-poaching',
    species: null,
    queries: ['confiscated animal skins', 'seized wildlife products', 'confiscated wildlife', 'wire snare trap', 'poached animal', 'illegal wildlife trade', 'anti-poaching patrol'],
    count: 1,
    minWidth: 1000,
    mustMatch: ['confisc', 'seiz', 'poach', 'trafficking', 'snare', 'illegal', 'wildlife trade'],
  },
  {
    id: 'threat-conflict',
    species: null,
    queries: ['Mongolia herder horse ger', 'nomad herder Mongolia', 'Mongolian herder livestock'],
    count: 1,
    minWidth: 1400,
    mustMatch: ['herder', 'nomad', 'ger', 'yurt'],
  },
  {
    id: 'conservation-hustai',
    species: null,
    queries: ['Hustai National Park', 'Khustain Nuruu'],
    count: 2,
    minWidth: 1400,
    mustMatch: ['hustai', 'khustai', 'khustain'],
  },
  {
    id: 'conservation-research',
    species: null,
    queries: ['Predator proof coral', 'camera trap snow leopard', 'wildlife researcher Mongolia', 'camera trap Mongolia'],
    count: 1,
    minWidth: 1000,
    mustMatch: ['camera trap', 'research', 'collar', 'survey', 'predator proof', 'coral'],
  },
];
