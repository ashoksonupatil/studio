import { PlaceHolderImages } from "./placeholder-images";

export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  category: 'Laptops' | 'Desktops' | 'Parts' | 'Accessories';
  brand: string;
  price: number;
  imageId: string;
  customizable: boolean;
  options?: {
    name: string;
    values: {
      label: string;
      priceModifier: number;
    }[];
  }[];
};

const findImage = (id: string) => {
  const image = PlaceHolderImages.find(img => img.id === id);
  if (!image) {
    throw new Error(`Image with id ${id} not found.`);
  }
  return image;
}

export const products: Product[] = [
  {
    id: '1',
    slug: 'nebula-x1-laptop',
    name: 'Nebula X1 Laptop',
    description: 'The perfect blend of performance and portability. The Nebula X1 is designed for professionals and creatives on the go. With its stunning display and all-day battery life, it\'s your mobile powerhouse.',
    category: 'Laptops',
    brand: 'Stellar',
    price: 108000,
    imageId: 'laptop-x1',
    customizable: true,
    options: [
      {
        name: 'RAM',
        values: [
          { label: '16GB DDR5', priceModifier: 0 },
          { label: '32GB DDR5', priceModifier: 12500 },
        ],
      },
      {
        name: 'Storage',
        values: [
          { label: '512GB NVMe SSD', priceModifier: 0 },
          { label: '1TB NVMe SSD', priceModifier: 8000 },
          { label: '2TB NVMe SSD', priceModifier: 20000 },
        ],
      },
    ],
  },
  {
    id: '2',
    slug: 'gamer-pro-laptop',
    name: 'GamerPro Laptop',
    description: 'Dominate the competition with the GamerPro laptop. Featuring a high-refresh-rate display and the latest mobile GPU, you can play the latest titles at maximum settings, anywhere.',
    category: 'Laptops',
    brand: 'CyberCore',
    price: 158000,
    imageId: 'laptop-gamer-pro',
    customizable: true,
    options: [
      {
        name: 'GPU',
        values: [
          { label: 'Mobile RTX 4060', priceModifier: 0 },
          { label: 'Mobile RTX 4070', priceModifier: 25000 },
        ],
      },
      {
        name: 'RAM',
        values: [
          { label: '16GB DDR5', priceModifier: 0 },
          { label: '32GB DDR5', priceModifier: 12500 },
        ],
      },
    ],
  },
  {
    id: '3',
    slug: 'ultrabook-zenith',
    name: 'Ultrabook Zenith',
    description: 'Feather-light and razor-thin, the Ultrabook Zenith is the ultimate travel companion for the modern professional. Experience effortless productivity and elegant design.',
    category: 'Laptops',
    brand: 'Aero',
    price: 83000,
    imageId: 'laptop-ultrabook-z',
    customizable: false,
  },
  {
    id: '4',
    slug: 'titan-desktop',
    name: 'Titan Desktop',
    description: 'A workstation that knows no limits. The Titan Desktop is engineered for the most demanding tasks, from 3D rendering to complex data analysis. Power your creativity.',
    category: 'Desktops',
    brand: 'Stellar',
    price: 208000,
    imageId: 'desktop-titan',
    customizable: true,
    options: [
      {
        name: 'CPU',
        values: [
          { label: 'Core i7', priceModifier: 0 },
          { label: 'Core i9', priceModifier: 33000 },
        ],
      },
      {
        name: 'RAM',
        values: [
          { label: '32GB DDR5', priceModifier: 0 },
          { label: '64GB DDR5', priceModifier: 20000 },
          { label: '128GB DDR5', priceModifier: 50000 },
        ],
      },
      {
        name: 'Storage',
        values: [
          { label: '1TB NVMe SSD', priceModifier: 0 },
          { label: '2TB NVMe SSD', priceModifier: 12500 },
          { label: '4TB NVMe SSD', priceModifier: 33000 },
        ],
      },
    ],
  },
  {
    id: '5',
    slug: 'gaming-rig-omen',
    name: 'Gaming Rig Omen',
    description: 'Build your legacy with the Omen gaming rig. A fully customizable chassis ready for you to create the ultimate gaming machine. High airflow and stunning aesthetics included.',
    category: 'Desktops',
    brand: 'CyberCore',
    price: 75000,
    imageId: 'desktop-gaming-rig',
    customizable: false,
  },
  {
    id: '6',
    slug: 'gpu-xtreme-force',
    name: 'GPU XtremeForce',
    description: 'Unleash ultra-high frame rates and breathtaking visuals with the XtremeForce GPU. The pinnacle of graphics performance for serious gamers and creators.',
    category: 'Parts',
    brand: 'Voltari',
    price: 100000,
    imageId: 'gpu-xtreme',
    customizable: false,
  },
  {
    id: '7',
    slug: 'ram-hyper-speed',
    name: 'RAM HyperSpeed 32GB Kit',
    description: 'Give your system a speed boost with the HyperSpeed DDR5 RAM kit. Optimized for stability and overclocking potential. (2 x 16GB)',
    category: 'Parts',
    brand: 'Voltari',
    price: 15000,
    imageId: 'ram-hyper-speed',
    customizable: false,
  },
  {
    id: '8',
    slug: 'ssd-velocity-1tb',
    name: 'SSD Velocity 1TB',
    description: 'Experience lightning-fast boot times and application loading. The Velocity NVMe SSD is the upgrade your PC has been waiting for.',
    category: 'Parts',
    brand: 'Aero',
    price: 8300,
    imageId: 'ssd-velocity',
    customizable: false,
  },
  {
    id: '9',
    slug: 'mech-pro-keyboard',
    name: 'MechPro Keyboard',
    description: 'Feel the difference with every keystroke. The MechPro keyboard offers a superior tactile typing experience, durable build, and customizable RGB backlighting.',
    category: 'Accessories',
    brand: 'CyberCore',
    price: 10800,
    imageId: 'keyboard-mech-pro',
    customizable: false,
  },
  {
    id: '10',
    slug: 'laser-precision-mouse',
    name: 'Laser Precision Mouse',
    description: 'Gain a competitive edge with the Laser Precision Mouse. Featuring an ultra-accurate sensor and programmable buttons, it\'s engineered for victory.',
    category: 'Accessories',
    brand: 'CyberCore',
    price: 6600,
    imageId: 'mouse-laser-precision',
    customizable: false,
  },
  {
    id: '11',
    slug: 'ultrawide-monitor',
    name: '49" UltraWide Monitor',
    description: 'Immerse yourself completely. This curved 49-inch ultrawide monitor provides an unparalleled panoramic view for gaming and productivity.',
    category: 'Accessories',
    brand: 'Stellar',
    price: 91500,
    imageId: 'monitor-ultra-wide',
    customizable: false,
  },
];

export const getProductBySlug = (slug: string) => {
  return products.find(p => p.slug === slug);
}
