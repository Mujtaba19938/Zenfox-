import { Product, NavLink, ScentType } from './types';

export const NAV_LINKS: NavLink[] = [
  { label: 'PERFUMES', href: '#' },
  { label: 'SHOP', href: '#' },
  { label: 'BRANDS', href: '#' },
  { label: 'GUIDES', href: '#' },
];

export const HERO_PRODUCT = {
  name: 'PRADA MILANO',
  description: 'A fragrance is a smell, usually a pleasant or sweet smell. Often perfumes are called fragrances, if you like the fragrance.',
  rating: 4.9,
  maxRating: 5,
};

export const POPULAR_PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'WOODS FRAGRANCE',
    price: 570.00,
    image: 'https://picsum.photos/seed/perfume1/400/500',
    tag: 'BILINGUAL'
  },
  {
    id: 2,
    name: 'TAMBURINS FRAGRANCE',
    price: 510.00,
    image: 'https://picsum.photos/seed/perfume2/400/500',
    tag: 'FRENCH NEEDLE'
  },
  {
    id: 3,
    name: 'MICHAEL KORS',
    price: 520.00,
    image: 'https://picsum.photos/seed/perfume3/400/500',
    tag: 'CHAMO'
  },
  {
    id: 4,
    name: 'GUCCI BLOOM',
    price: 610.00,
    image: 'https://picsum.photos/seed/perfume4/400/500',
    tag: 'AMBROSIA'
  }
];

export const SCENT_CATEGORIES = [
  ScentType.FRESH,
  ScentType.ORIENTAL,
  ScentType.EARTHY_WOODY,
  ScentType.FLORAL,
  ScentType.FRUITY_CITRUS
];

export const PREMIUM_PRODUCTS: Product[] = [
  {
    id: 101,
    name: 'PREMIUM PERFUME',
    price: 320.00,
    rating: 5,
    image: 'https://picsum.photos/seed/greenbottle1/500/500'
  },
  {
    id: 102,
    name: 'PREMIUM PERFUME',
    price: 320.00,
    rating: 4.8,
    image: 'https://picsum.photos/seed/greenbottle2/500/500'
  },
  {
    id: 103,
    name: 'SPECIAL SCENT',
    price: 420.00,
    rating: 4.9,
    image: 'https://picsum.photos/seed/greenbottle3/500/500'
  }
];

export const GALLERY_IMAGES = [
  'https://picsum.photos/seed/social1/300/300',
  'https://picsum.photos/seed/social2/300/400',
  'https://picsum.photos/seed/social3/300/300',
  'https://picsum.photos/seed/social4/300/300',
];