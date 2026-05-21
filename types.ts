export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  rating?: number;
  tag?: string;
  isNew?: boolean;
}

export interface NavLink {
  label: string;
  href: string;
}

export enum ScentType {
  FRESH = 'FRESH',
  ORIENTAL = 'ORIENTAL',
  EARTHY_WOODY = 'EARTHY / WOODY',
  FLORAL = 'FLORAL',
  FRUITY_CITRUS = 'FRUITY / CITRUS'
}