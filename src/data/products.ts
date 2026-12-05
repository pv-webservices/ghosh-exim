export const categories = ['Offering Bowls', 'Butter Lamps', 'Ceremonial Instruments', 'Ritual Vessels'] as const;

export const photos: Record<number, string> = {
  1: 'Golden pedestal butter lamp with a lit wick',
  2: 'Decorated Bumpa vessels in three sizes',
  3: 'Two Buddhist ritual bells with gold-toned Darjee',
  4: 'Four hammered copper bowls arranged by size',
  5: 'Three copper ritual vessel sets with shallow basins',
  6: 'Copper ritual vessel resting in a patterned basin',
  7: 'Hammered copper vessel with a raised stem and broad tray',
  8: 'Bright metallic ritual vessel with a raised stem and broad tray',
  9: 'Bright metallic ritual vessel resting inside a patterned basin',
  10: 'Copper butter lamp with a hammered cup and polished stem',
  11: 'Copper pieces laid out together in a workspace',
  12: 'Copper butter lamp with a wick inside the cup',
  13: 'Bright metallic lamp with a wide, polished foot',
  14: 'Hammered copper offering bowl seen from the side',
  15: 'Decorated ritual vessel with a gold-toned stem and broad tray',
  16: 'Decorated bright metallic vessel in a raised basin',
  17: 'Stacks of small copper offering bowls',
};

type ProductPhoto = number | { path: string; alt: string };

export interface Product {
  slug: string;
  name: string;
  category: typeof categories[number];
  summary: string;
  detail: string;
  use: string;
  material: string;
  finish: string;
  sizeEnquiry?: boolean;
  images: ProductPhoto[];
}

export const products: Product[] = [
  {
    slug: 'bell-darjee', name: 'Bell & Darjee', category: 'Ceremonial Instruments',
    summary: 'A ritual bell and Darjee pair for Buddhist prayer and ceremonies.',
    detail: 'The set pairs a bell with an ornamented handle and a separate Darjee. The supplied photographs show the form and decorative details of each piece.',
    use: 'Used together in Buddhist ritual and prayer practices.',
    material: 'Ask about the metal composition for the selected pair.',
    finish: 'Dark bell bodies with gold-toned detailing in the supplied photos.',
    images: [3],
  },
  {
    slug: 'copper-water-bowl', name: 'Copper Wayfaring Water Bowl', category: 'Offering Bowls',
    summary: 'Copper bowls for traditional water offerings.',
    detail: 'A rounded copper bowl for traditional water offerings. The range includes bowls of different sizes for individual pieces or coordinated arrangements.',
    use: 'For water offerings at shrines, temples and home altars.',
    material: 'Copper. Ask about thickness and purity for the selected bowl.',
    finish: 'Hammered copper with a polished rim in the supplied photos.',
    sizeEnquiry: true,
    images: [
      { path: 'studio/water-balanced', alt: 'Single hammered copper offering bowl on a raised foot' },
      4, 14, 17,
    ],
  },
  {
    slug: 'copper-embossed-fruit-bowl', name: 'Copper Embossed Fruit Bowl', category: 'Offering Bowls',
    summary: 'A footed offering bowl with raised decorative detailing.',
    detail: 'A wide bowl on a raised foot, with an embossed exterior that brings traditional decorative detail to an offering arrangement.',
    use: 'For fruit and other ceremonial offerings.',
    material: 'Copper. Confirm the specification of your preferred bowl.',
    finish: 'Embossed copper with polished detailing.',
    sizeEnquiry: true,
    images: [
      { path: 'studio/embossed-balanced', alt: 'Footed copper bowl with embossed floral detailing' },
      { path: 'studio/embossed-bowl', alt: 'Original close-up of the embossing from the supplied video' },
    ],
  },
  {
    slug: 'copper-serkim', name: 'Copper Serkim', category: 'Ritual Vessels',
    summary: 'A traditional vessel and basin for ceremonial liquid offerings.',
    detail: 'A two-piece ritual form with an upper vessel and a broad lower basin. The supplied pieces show hammered and decorative variations.',
    use: 'For traditional liquid offerings in Buddhist ceremonies.',
    material: 'Copper option. Ask about the composition of other pictured finishes.',
    finish: 'Hammered copper and decorative detailing. Ask about available finishes.',
    images: [7, 6, 5, 8, 9, 15, 16],
  },
  {
    slug: 'copper-butter-lamp', name: 'Copper Butter Lamp', category: 'Butter Lamps',
    summary: 'A copper pedestal lamp for traditional offerings of light.',
    detail: 'A raised cup with a shaped pedestal and broad foot. Hammer marks in the cup catch the light, while the turned profile defines the base.',
    use: 'For traditional light offerings in shrines and ceremonial settings.',
    material: 'Copper. Confirm the gauge and dimensions for the selected lamp.',
    finish: 'Hammered cup and polished copper surfaces.',
    sizeEnquiry: true, images: [10, 12],
  },
  {
    slug: 'copper-butter-lamp-gold-finish', name: 'Copper Butter Lamp – Gold Finish', category: 'Butter Lamps',
    summary: 'A traditional pedestal lamp with a warm gold finish.',
    detail: 'The pedestal and broad cup retain the classic ritual lamp silhouette, with a gold-toned finish across the visible surfaces.',
    use: 'For light offerings and ceremonial arrangements.',
    material: 'Copper range. Ask about the base material and finish for your selection.',
    finish: 'Gold finish.',
    sizeEnquiry: true, images: [1],
  },
  {
    slug: 'bumpa', name: 'Bumpa', category: 'Ritual Vessels',
    summary: 'An ornamental ritual vase for ceremonial use.',
    detail: 'A decorative ritual vase with a raised base and an ornate upper profile. The supplied image shows three vessels in a coordinated design.',
    use: 'A traditional ritual vase used in Buddhist ceremonial settings.',
    material: 'Ask about the metal composition for the selected Bumpa.',
    finish: 'Gold-toned decorative details in the supplied photo.',
    images: [2],
  },
];

export const imagePath = (name: number | string, small = false) =>
  `/media/${typeof name === 'number' ? `studio/image-${name}` : name}${small ? '-small' : ''}.webp`;

export function productImages(product: Product) {
  return product.images.map(image => {
    const path = typeof image === 'number' ? image : image.path;
    const alt = typeof image === 'number' ? photos[image] : image.alt;
    return { src: imagePath(path), small: imagePath(path, true), alt };
  });
}
