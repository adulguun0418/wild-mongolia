import type { PhotoRef, SitePhotoKey } from '../lib/photos';

/**
 * Photos used outside the species pages. Files live in src/assets/photos/ and are
 * credited automatically from src/data/photo-credits.json.
 */
export const sitePhotos: Record<SitePhotoKey, PhotoRef> = {
  hero: {
    file: 'snow-leopard-1.jpg',
    alt: {
      en: 'A wild snow leopard resting among grey boulders on a mountainside',
      mn: 'Уулын энгэрт саарал хад чулуун дунд амарч буй зэрлэг цоохор ирвэс',
    },
    position: '40% 35%',
  },
  intro: {
    file: 'landscape-steppe-1.jpg',
    alt: {
      en: 'Wide green steppe running to a line of mountains in Khövsgöl province',
      mn: 'Хөвсгөл аймагт уулс хүртэл үргэлжилсэн уудам ногоон тал хээр',
    },
    position: '50% 60%',
  },
  closing: {
    file: 'landscape-dusk-1.jpg',
    alt: {
      en: 'Storm clouds lit by the setting sun reflected in Terkhiin Tsagaan Lake',
      mn: 'Жаргах нарны гэрэлд гэрэлтсэн үүл Тэрхийн Цагаан нуурт тусч буй нь',
    },
    position: '50% 45%',
  },
  steppe: {
    file: 'landscape-steppe-2.jpg',
    alt: { en: 'Rolling golden steppe under a pale sky', mn: 'Цайвар тэнгэр доорх долгиот шаргал тал хээр' },
    position: '35% 50%',
  },
  gobi: {
    file: 'landscape-gobi-1.jpg',
    alt: {
      en: 'The Khongoryn Els sand dunes below the dark Gobi Altai mountains',
      mn: 'Говь-Алтайн бараан уулсын бэлд орших Хонгорын элс',
    },
    position: '50% 55%',
  },
  altai: {
    file: 'landscape-altai-1.jpg',
    alt: {
      en: 'Snow-capped Sutai mountain rising above bare Altai foothills',
      mn: 'Алтайн нүцгэн бэлээс дээш сүндэрлэх цаст Сутай уул',
    },
    position: '55% 40%',
  },
  taiga: {
    file: 'landscape-taiga-1.jpg',
    alt: {
      en: 'Forested shore of Lake Khövsgöl with the snowy Munku-Sardyk range behind',
      mn: 'Хөвсгөл нуурын ой бүхий эрэг, ард нь цаст Мөнх Сарьдаг уул',
    },
    position: '70% 50%',
  },
  wetland: {
    file: 'landscape-wetland-1.jpg',
    alt: {
      en: 'The braided channels of the Tuin River in front of desert mountains',
      mn: 'Говийн уулсын өмнө салаалан урсах Түйн гол',
    },
    position: '50% 60%',
  },
  hustai: {
    file: 'conservation-hustai-1.jpg',
    alt: {
      en: 'A herd of takhi grazing on golden grassland at Hustai National Park',
      mn: 'Хустайн байгалийн цогцолборт газарт шаргал бэлчээрт бэлчиж буй тахийн сүрэг',
    },
    position: '45% 55%',
  },
  research: {
    file: 'conservation-research-1.jpg',
    alt: {
      en: 'A livestock corral surrounded by a predator-proof fence in the South Gobi',
      mn: 'Өмнөговьд махчин амьтнаас хамгаалах тороор хүрээлсэн малын хашаа',
    },
    position: '45% 60%',
  },
  conflict: {
    file: 'threat-conflict-1.jpg',
    alt: {
      en: 'A herder on horseback driving goats and sheep',
      mn: 'Ямаа, хонио туун явах морьтой малчин',
    },
  },
};
