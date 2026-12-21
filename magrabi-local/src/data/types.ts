export type Category = 'sunglasses' | 'eyeglasses' | 'contact-lenses' | 'accessories';

export interface Product {
  /** Variant SKU — the unit that is shown, carted and favourited (matches the live `-p-<sku>` suffix). */
  sku: string;
  /** Groups colour variants of the same frame. */
  modelId: string;
  brand: string;
  brandSlug: string;
  name: string;
  category: Category;
  price: number;
  salePrice?: number;
  badge?: 'Bestseller' | 'New In' | 'Online Exclusive';
  colorName: string;
  /** Swatch colour used for the colour dots under product cards. */
  swatch: string;
  images: string[];
  gender: 'Men' | 'Women' | 'Unisex' | 'Kids';
  shape?: string;
  material?: string;
  frameColor?: string;
  lensColor?: string;
  fits?: { name: string; size: string }[];
  /** Contact lenses only */
  lens?: { packSizes: number[]; replacement: 'Daily' | 'Bi-Weekly' | 'Monthly'; material: string; lensesPerBox: number };
  tryOn?: boolean;
  description: string;
  popularity: number;
  createdAt: string;
}

export interface NavColumn {
  title: string;
  links: { label: string; href: string }[];
}

export interface NavItem {
  label: string;
  href: string;
  highlight?: boolean;
  columns: NavColumn[];
  promo?: { image: string; caption: string; cta: string; href: string };
}

export interface Store {
  id: string;
  name: string;
  address: string;
  city: string;
  phone: string;
  opens: string;
  closes: string;
  lat: number;
  lng: number;
  services: string[];
}

export interface CartLine {
  id: string;
  sku: string;
  qty: number;
  /** Lens configuration for eyeglasses */
  lens?: { type: string; lens?: string; lensPrice: number; prescription: 'upload' | 'later' | 'saved' | 'none' };
  /** Contact lens prescription */
  power?: { right: string; left?: string; packSize: number };
}
