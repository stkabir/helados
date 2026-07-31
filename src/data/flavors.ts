export type FlavorCategory = 'premium' | 'temporada' | 'estandar' | 'agua';

export interface Flavor {
  slug: string;
  name: string;
  icon: string;
  category: FlavorCategory;
  description: string;
  bgVar: string;
  bgHex: string;
  bgImage?: string;
  textOnBg: 'white' | 'black';
  prices: { medio: number; litro: number };
  images: string[];
}

export const flavors: Flavor[] = [
  {
    slug: 'carlos-v',
    name: 'Carlos V',
    icon: '🍫',
    category: 'premium',
    bgVar: '--color-flavor-carlos-v',
    bgHex: '#7A2E00',
    bgImage: '/images/sabores/fondos/carlos-v.jpg',
    textOnBg: 'white',
    prices: { medio: 120, litro: 200 },
    images: [
      '/images/sabores/carlos-v/1.jpg',
      '/images/sabores/carlos-v/2.jpg',
      '/images/sabores/carlos-v/3.jpg',
      '/images/sabores/carlos-v/4.jpg',
    ],
    description: 'El chocolate que marcó generaciones ahora en una versión más cremosa y refrescante. Cada cucharada combina la intensidad del cacao con la suavidad de nuestro proceso artesanal. Si eres amante del chocolate, este sabor es obligatorio.',
  },
  {
    slug: 'beso-de-angel',
    name: 'Beso de Ángel',
    icon: '😇',
    category: 'premium',
    bgVar: '--color-flavor-beso-angel',
    bgHex: '#F5A8C0',
    bgImage: '/images/sabores/fondos/beso-de-angel.jpg',
    textOnBg: 'black',
    prices: { medio: 120, litro: 200 },
    images: [
      '/images/sabores/beso-de-angel/1.jpg',
      '/images/sabores/beso-de-angel/2.jpg',
      '/images/sabores/beso-de-angel/3.jpg',
      '/images/sabores/beso-de-angel/4.jpg',
    ],
    description: 'Suave, dulce y lleno de nostalgia. Un sabor que conquista desde la primera cucharada gracias a su textura cremosa y su equilibrio perfecto entre dulzura y frescura. Un verdadero capricho para consentirte.',
  },
  {
    slug: '3-leches',
    name: '3 Leches',
    icon: '🥛',
    category: 'premium',
    bgVar: '--color-flavor-3-leches',
    bgHex: '#FFD68A',
    bgImage: '/images/sabores/fondos/3-leches.jpg',
    textOnBg: 'black',
    prices: { medio: 120, litro: 200 },
    images: [
      '/images/sabores/3-leches/1.jpg',
      '/images/sabores/3-leches/2.jpg',
      '/images/sabores/3-leches/3.jpg',
      '/images/sabores/3-leches/4.jpg',
    ],
    description: 'Todo el sabor del clásico postre en una presentación helada que te hará volver por más. Cremoso, delicado y con ese toque casero que convierte cada cucharada en un momento especial.',
  },
  {
    slug: 'maracuya',
    name: 'Maracuyá',
    icon: '🌺',
    category: 'temporada',
    bgVar: '--color-flavor-maracuya',
    bgHex: '#FFD93D',
    textOnBg: 'black',
    prices: { medio: 100, litro: 170 },
    images: [],
    description: 'La combinación perfecta entre dulzura y acidez. Refrescante, tropical y vibrante, este sabor despierta los sentidos y te transporta a los días más soleados del Caribe.',
  },
  {
    slug: 'mamey',
    name: 'Mamey',
    icon: '🥭',
    category: 'temporada',
    bgVar: '--color-flavor-mamey',
    bgHex: '#C04A1A',
    bgImage: '/images/sabores/fondos/mamey.jpg',
    textOnBg: 'white',
    prices: { medio: 100, litro: 170 },
    images: [
      '/images/sabores/mamey/1.jpg',
      '/images/sabores/mamey/2.jpg',
      '/images/sabores/mamey/3.jpg',
      '/images/sabores/mamey/4.jpg',
    ],
    description: 'Un tesoro tropical convertido en helado. Su sabor dulce y su textura cremosa crean una experiencia única que enamora a quienes buscan probar algo diferente y auténticamente mexicano.',
  },
  {
    slug: 'mango',
    name: 'Mango',
    icon: '🥭',
    category: 'temporada',
    bgVar: '--color-flavor-mango',
    bgHex: '#FFB347',
    bgImage: '/images/sabores/fondos/mango.jpg',
    textOnBg: 'black',
    prices: { medio: 100, litro: 170 },
    images: [
      '/images/sabores/mango/1.jpg',
      '/images/sabores/mango/2.jpg',
      '/images/sabores/mango/3.jpg',
      '/images/sabores/mango/4.jpg',
    ],
    description: 'El rey de las frutas tropicales llega en su versión más refrescante. Dulce, jugoso y lleno de sabor natural, es la elección perfecta para disfrutar cualquier día del año.',
  },
  {
    slug: 'guanabana',
    name: 'Guanábana',
    icon: '🍈',
    category: 'temporada',
    bgVar: '--color-flavor-guanabana',
    bgHex: '#B8E6EC',
    bgImage: '/images/sabores/fondos/guanabana.jpg',
    textOnBg: 'black',
    prices: { medio: 100, litro: 170 },
    images: [
      '/images/sabores/guanabana/1.jpg',
      '/images/sabores/guanabana/2.jpg',
      '/images/sabores/guanabana/3.jpg',
      '/images/sabores/guanabana/4.jpg',
    ],
    description: 'Exótica, aromática y sorprendentemente cremosa. Su delicado sabor tropical ofrece una experiencia diferente que combina frescura, dulzura y mucha personalidad.',
  },
  {
    slug: 'cafe',
    name: 'Café',
    icon: '☕',
    category: 'estandar',
    bgVar: '--color-flavor-cafe',
    bgHex: '#5C2E00',
    bgImage: '/images/sabores/fondos/cafe.jpg',
    textOnBg: 'white',
    prices: { medio: 100, litro: 170 },
    images: [
      '/images/sabores/cafe/1.jpg',
      '/images/sabores/cafe/2.png',
      '/images/sabores/cafe/3.png',
      '/images/sabores/cafe/4.png',
    ],
    description: 'El sabor ideal para los amantes de esta bebida. Aromático, intenso y perfectamente equilibrado, transforma cada cucharada en una pausa para disfrutar.',
  },
  {
    slug: 'vainilla',
    name: 'Vainilla',
    icon: '🍦',
    category: 'estandar',
    bgVar: '--color-flavor-vainilla',
    bgHex: '#FFEFB8',
    bgImage: '/images/sabores/fondos/vainilla.jpg',
    textOnBg: 'black',
    prices: { medio: 100, litro: 170 },
    images: [
      '/images/sabores/vainilla/1.jpg',
      '/images/sabores/vainilla/2.jpg',
      '/images/sabores/vainilla/3.jpg',
      '/images/sabores/vainilla/4.jpg',
    ],
    description: 'Los clásicos nunca pasan de moda. Suave, cremosa y deliciosa, nuestra vainilla demuestra que la sencillez puede convertirse en algo extraordinario.',
  },
  {
    slug: 'fresa',
    name: 'Fresa',
    icon: '🍓',
    category: 'estandar',
    bgVar: '--color-flavor-fresa',
    bgHex: '#FF4D6D',
    textOnBg: 'white',
    prices: { medio: 100, litro: 170 },
    images: [
      '/images/sabores/fresa/1.jpg',
      '/images/sabores/fresa/2.jpg',
      '/images/sabores/fresa/3.jpg',
      '/images/sabores/fresa/4.jpg',
    ],
    description: 'Preparada para resaltar la frescura y dulzura natural de la fruta. Un sabor ligero, refrescante y lleno de color que siempre se gana un lugar entre los favoritos.',
  },
  {
    slug: 'coco',
    name: 'Coco',
    icon: '🥥',
    category: 'estandar',
    bgVar: '--color-flavor-coco',
    bgHex: '#D4C5A0',
    bgImage: '/images/sabores/fondos/coco.jpg',
    textOnBg: 'black',
    prices: { medio: 100, litro: 170 },
    images: [
      '/images/sabores/coco/1.jpg',
      '/images/sabores/coco/2.jpg',
      '/images/sabores/coco/3.png',
      '/images/sabores/coco/4.png',
    ],
    description: 'Una cucharada basta para sentirte de vacaciones. Cremoso, tropical y refrescante, es el sabor perfecto para quienes buscan escapar a la playa sin salir de la ciudad.',
  },
  {
    slug: 'limon',
    name: 'Limón',
    icon: '🍋',
    category: 'agua',
    bgVar: '--color-flavor-limon',
    bgHex: '#E8FF8A',
    bgImage: '/images/sabores/fondos/limon.jpg',
    textOnBg: 'black',
    prices: { medio: 80, litro: 130 },
    images: [],
    description: 'Frescura en estado puro. Ligero, cítrico y revitalizante, es la opción perfecta para combatir el calor y disfrutar de una explosión de sabor natural.',
  },
];

export const categoryLabels: Record<FlavorCategory, string> = {
  premium: 'PREMIUM',
  temporada: '☀️ TEMPORADA',
  estandar: '🍨 ESTÁNDAR',
  agua: '💧 AGUA',
};

export const categoryOrder: FlavorCategory[] = ['premium', 'temporada', 'estandar', 'agua'];

export function getFlavor(slug: string): Flavor | undefined {
  return flavors.find((f) => f.slug === slug);
}

export function flavorsByCategory(category: FlavorCategory): Flavor[] {
  return flavors.filter((f) => f.category === category);
}
