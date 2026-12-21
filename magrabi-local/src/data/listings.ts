import { PRODUCTS } from './products';
import type { Product } from './types';

/** Product listing definitions. Slugs are simplified versions of the live `-c-<id>` routes. */
export interface Listing {
  slug: string;
  title: string;
  crumbs: { label: string; href: string }[];
  intro?: string;
  filter: (p: Product) => boolean;
}

const SUN_INTRO =
  'Step into the spotlight with sunglasses that define your signature style. This is the full sunglasses catalogue at MAGRABi UAE, from iconic designs from world-renowned brands like Ray-Ban and Oakley through Cartier, Prada, Burberry, and Tom Ford. Square and rectangle frames dominate, with cat-eye, aviator and round shapes close behind, so whether you are after a timeless classic or a statement piece for the season, you will find the pair that suits your face and your plans.';
const EYE_INTRO =
  'Discover eyeglasses that combine vision and style. Browse optical frames from leading designer houses and MAGRABi exclusive brands, then choose single vision or computer lenses in our lens configurator.';
const CL_INTRO =
  'Shop clear and coloured contact lenses from ACUVUE, DAILIES, Bella, Lensme and more. Choose your power, pack size and number of boxes, and enjoy free shipping on all orders.';

const sun = { label: 'Sunglasses', href: '/sunglasses' };
const eye = { label: 'Eyeglasses', href: '/eyeglasses' };
const cl = { label: 'Contact Lenses', href: '/contact-lenses' };
const ac = { label: 'Accessories', href: '/accessories' };

export const LISTINGS: Listing[] = [
  { slug: 'sunglasses-all', title: 'All Sunglasses', crumbs: [sun], intro: SUN_INTRO, filter: (p) => p.category === 'sunglasses' },
  { slug: 'sunglasses-new', title: 'New Arrivals', crumbs: [sun], intro: SUN_INTRO, filter: (p) => p.category === 'sunglasses' && p.badge === 'New In' },
  { slug: 'sunglasses-men', title: "Men's Sunglasses", crumbs: [sun], intro: SUN_INTRO, filter: (p) => p.category === 'sunglasses' && (p.gender === 'Men' || p.gender === 'Unisex') },
  { slug: 'sunglasses-women', title: "Women's Sunglasses", crumbs: [sun], intro: SUN_INTRO, filter: (p) => p.category === 'sunglasses' && (p.gender === 'Women' || p.gender === 'Unisex') },
  { slug: 'sunglasses-unisex', title: 'Unisex Sunglasses', crumbs: [sun], intro: SUN_INTRO, filter: (p) => p.category === 'sunglasses' && p.gender === 'Unisex' },
  { slug: 'sunglasses-kids', title: "Kids' Sunglasses", crumbs: [sun], intro: SUN_INTRO, filter: (p) => p.category === 'sunglasses' && p.gender === 'Kids' },
  { slug: 'eyeglasses-all', title: 'All Eyeglasses', crumbs: [eye], intro: EYE_INTRO, filter: (p) => p.category === 'eyeglasses' },
  { slug: 'eyeglasses-men', title: "Men's Eyeglasses", crumbs: [eye], intro: EYE_INTRO, filter: (p) => p.category === 'eyeglasses' && (p.gender === 'Men' || p.gender === 'Unisex') },
  { slug: 'eyeglasses-women', title: "Women's Eyeglasses", crumbs: [eye], intro: EYE_INTRO, filter: (p) => p.category === 'eyeglasses' && (p.gender === 'Women' || p.gender === 'Unisex') },
  { slug: 'eyeglasses-unisex', title: 'Unisex Eyeglasses', crumbs: [eye], intro: EYE_INTRO, filter: (p) => p.category === 'eyeglasses' && p.gender === 'Unisex' },
  { slug: 'eyeglasses-kids', title: 'Kids Eyeglasses', crumbs: [eye], intro: EYE_INTRO, filter: (p) => p.category === 'eyeglasses' && p.gender === 'Kids' },
  { slug: 'contact-lenses-all', title: 'Contact Lenses', crumbs: [cl], intro: CL_INTRO, filter: (p) => p.category === 'contact-lenses' },
  { slug: 'clear-contact-lenses', title: 'Clear Contact Lenses', crumbs: [cl], intro: CL_INTRO, filter: (p) => p.category === 'contact-lenses' && p.shape === 'Clear' },
  { slug: 'color-contact-lenses', title: 'Color Contact Lenses', crumbs: [cl], intro: CL_INTRO, filter: (p) => p.category === 'contact-lenses' && p.shape === 'Color' },
  { slug: 'accessories-all', title: 'All Accessories', crumbs: [ac], filter: (p) => p.category === 'accessories' },
  { slug: 'accessories-chains', title: 'Chains', crumbs: [ac], filter: (p) => p.category === 'accessories' && p.shape === 'Chains' },
  { slug: 'accessories-readers', title: 'Ready Readers', crumbs: [ac], filter: (p) => p.category === 'accessories' && p.shape === 'Ready Readers' },
  { slug: 'new-in', title: 'New In Eyewear', crumbs: [], filter: (p) => p.badge === 'New In' || p.category === 'eyeglasses' },
  { slug: 'end-of-year-sale', title: 'End-of-Year Sale', crumbs: [], intro: 'Year End Sale — 25% to 50% off on sunglasses. *T&C apply.', filter: (p) => !!p.salePrice },
  { slug: 'ai-glasses', title: 'AI Glasses', crumbs: [], intro: 'Ray-Ban Meta and Oakley Meta AI glasses. (The replica shows related Ray-Ban and Oakley frames as stand-ins.)', filter: (p) => p.brand === 'Ray-Ban' || p.brand === 'Oakley' },
];

export const getListing = (slug: string) => LISTINGS.find((l) => l.slug === slug);
export const listingProducts = (l: Listing) => PRODUCTS.filter(l.filter);
