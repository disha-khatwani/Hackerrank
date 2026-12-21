import { productImage, sanity } from './assets';
import type { NavItem } from './types';

/** Mega-menu structure captured from the live desktop navigation (18 Dec 2026). */
export const NAV: NavItem[] = [
  {
    label: 'NEW IN',
    href: '/c/new-in',
    columns: [
      { title: 'Shop By', links: [{ label: 'View All', href: '/c/new-in' }, { label: 'Sunglasses', href: '/c/sunglasses-new' }, { label: 'Eyeglasses', href: '/c/eyeglasses-all' }, { label: 'Contact lenses', href: '/c/clear-contact-lenses' }] },
      { title: 'New Brands', links: ['Victoria Beckham', 'BVLGARI', 'MONCLER', 'Alexander McQueen', 'Chloe', 'Dunhill'].map((b) => ({ label: b, href: `/brands/${slug(b)}` })) },
      { title: 'New Season Collections', links: ['Cartier', 'MIU MIU', 'Versace', 'Dolce & Gabbana', 'ALAIA'].map((b) => ({ label: b, href: `/brands/${slug(b)}` })) },
      { title: 'Online Shops', links: [{ label: 'Cartier Shop', href: '/brands/cartier' }, { label: 'Sestini Shop', href: '/brands/sestini' }, { label: 'Bella Shop', href: '/brands/bella' }] },
    ],
    promo: { image: productImage('317993002', 0, 768), caption: 'Modern flair and distinctive aesthetic', cta: 'Discover the new Dolce & Gabbana FW26.', href: '/p/317993002' },
  },
  {
    label: 'SALE',
    href: '/c/end-of-year-sale',
    highlight: true,
    columns: [
      { title: 'Shop By', links: [{ label: 'View all', href: '/c/end-of-year-sale' }, { label: 'Sunglasses for him', href: '/c/sunglasses-men' }, { label: 'Sunglasses for her', href: '/c/sunglasses-women' }, { label: 'Kids Sunglasses', href: '/c/sunglasses-kids' }, { label: 'Unisex Sunglasses', href: '/c/sunglasses-unisex' }, { label: 'Clear contact lenses', href: '/c/clear-contact-lenses' }] },
      { title: 'By Brand', links: ['PRADA', 'Ray-Ban', 'David Beckham', 'BURBERRY', "EYE'M", 'i-clinic', 'DAILIES', 'Leila & Leila'].map((b) => ({ label: b.toUpperCase() === b ? b : b, href: `/brands/${slug(b)}` })) },
      { title: 'Collections', links: [{ label: 'Black Selections', href: '/c/end-of-year-sale?color=Black' }, { label: 'Shades of Gold', href: '/c/end-of-year-sale?color=Gold' }, { label: 'Square Shaped', href: '/c/end-of-year-sale?shape=Square' }, { label: 'Aviators', href: '/c/end-of-year-sale?shape=Aviator' }] },
    ],
  },
  {
    label: 'SUNGLASSES',
    href: '/sunglasses',
    columns: [
      { title: 'By Gender', links: [{ label: 'View all', href: '/c/sunglasses-all' }, { label: 'Sunglasses for Him', href: '/c/sunglasses-men' }, { label: 'Sunglasses for Her', href: '/c/sunglasses-women' }, { label: 'Unisex Shades', href: '/c/sunglasses-unisex' }, { label: 'Kids Sunnies', href: '/c/sunglasses-kids' }] },
      { title: 'The Signature Series', links: ["Aseel Omran's Selections", "Salem Al Dawsari's Selections", "Ali Kalthami's Selections", "Sumaya Rida's Selections"].map((l) => ({ label: l, href: '/c/sunglasses-all' })) },
      { title: 'Trending Brands', links: ['Ray-Ban', 'PRADA', 'MIU MIU', 'MONTBLANC', 'DOLCE & GABBANA', 'BURBERRY', 'GUCCI', 'CARTIER', 'TOM FORD'].map((b) => ({ label: b, href: `/brands/${slug(b)}` })) },
      { title: 'Online Shops', links: ['Ray-Ban Meta Shop', 'Oakley Meta Shop', "EYE'M Shop", 'Cartier Shop', 'Spin On8 Shop', 'See Through Our Eyes', 'Sestini Shop'].map((l) => ({ label: l, href: `/brands/${slug(l.replace(' Shop', ''))}` })) },
    ],
    promo: { image: sanity('928aec42f2f4d0944eef6fc0db6c82c02e2f97c7-2880x1360.jpg', 'w=600&h=600&fit=crop&crop=right&q=90&auto=format'), caption: 'Montblanc FW26', cta: 'Shop now', href: '/brands/montblanc' },
  },
  {
    label: 'EYEGLASSES',
    href: '/eyeglasses',
    columns: [
      { title: 'By Gender', links: [{ label: 'View all', href: '/c/eyeglasses-all' }, { label: 'Eyeglasses for Him', href: '/c/eyeglasses-men' }, { label: 'Eyeglasses for Her', href: '/c/eyeglasses-women' }, { label: 'Unisex Eyeglasses', href: '/c/eyeglasses-unisex' }, { label: 'Kids Eyeglasses', href: '/c/eyeglasses-kids' }] },
      { title: 'Collections', links: ['Rimless Eyeglasses', 'Lightweight & Practical', 'Soft-Edged Frames', 'Bestsellers'].map((l) => ({ label: l, href: '/c/eyeglasses-all' })) },
      { title: 'Trending Brands', links: ['Alexander McQueen', 'SAINT LAURENT', "EYE'M", 'Ray-Ban', 'TOM FORD', 'SPIN ON8'].map((b) => ({ label: b, href: `/brands/${slug(b)}` })) },
      { title: 'Online Shops', links: ['Cartier Shop', 'Monostrom Shop', "EYE'M Shop"].map((l) => ({ label: l, href: `/brands/${slug(l.replace(' Shop', ''))}` })) },
    ],
    promo: { image: productImage('98000001', 0, 768), caption: 'British Refinement', cta: 'Shop the Eyeglasses', href: '/c/eyeglasses-all' },
  },
  {
    label: 'CONTACT LENSES',
    href: '/contact-lenses',
    columns: [
      { title: 'By Type', links: [{ label: 'Clear Contact lenses', href: '/c/clear-contact-lenses' }, { label: 'Colored Contact lenses', href: '/c/color-contact-lenses' }] },
      { title: 'Collections', links: [{ label: 'Shades of Brown', href: '/c/color-contact-lenses' }, { label: 'Lenses in Emerald Hues', href: '/c/color-contact-lenses' }, { label: 'Monthly Colored Lenses', href: '/c/color-contact-lenses' }, { label: 'Monthly Clear Lenses', href: '/c/clear-contact-lenses' }] },
      { title: 'Bestselling Brands', links: ['i-clinic', 'Acuvue', 'Lensme', 'Bella'].map((b) => ({ label: b, href: `/brands/${slug(b)}` })) },
      { title: 'Online Shops', links: ['Leila & Leila Shop', 'Bella Shop', 'Lensme Shop', 'Acuvue Shop'].map((l) => ({ label: l, href: `/brands/${slug(l.replace(' Shop', ''))}` })) },
    ],
    promo: { image: sanity('a3f30cb2946ad7e31d03298539e538177588477e-1920x1348.png', 'w=600&h=600&fit=crop&q=90&auto=format'), caption: "Bella's Colored Contact lenses", cta: 'Discover the new collection', href: '/brands/bella' },
  },
  {
    label: 'AI GLASSES',
    href: '/c/ai-glasses',
    columns: [
      { title: 'Shop by Brand', links: [{ label: 'Ray-Ban Meta', href: '/c/ai-glasses' }, { label: 'Oakley Meta', href: '/c/ai-glasses' }] },
      { title: 'Shop by Model', links: ['Meta Wayfarer', 'Meta Skyler', 'Meta Headliner', 'Meta Blayzer', 'Meta Scribers', 'Oakley Meta HSTN'].map((l) => ({ label: l, href: '/c/ai-glasses' })) },
    ],
    promo: { image: productImage('21005002', 0, 768), caption: 'Introducing Ray-Ban Meta Gen 3', cta: 'The Next Chapter of an Icon', href: '/c/ai-glasses' },
  },
  {
    label: 'ACCESSORIES',
    href: '/accessories',
    columns: [
      { title: 'By Type', links: [{ label: 'View all', href: '/c/accessories-all' }, { label: 'Chains', href: '/c/accessories-chains' }, { label: 'Cases', href: '/c/accessories-all' }, { label: 'Cords', href: '/c/accessories-all' }, { label: 'Lens Cleaning Cloths', href: '/c/accessories-all' }, { label: 'Ready Readers', href: '/c/accessories-readers' }] },
      { title: 'Collections', links: [{ label: 'Natural stones', href: '/c/accessories-chains' }, { label: 'Multicolored Selections', href: '/c/accessories-chains' }] },
      { title: 'New in Brands', links: [{ label: 'Melissa Devaux Bijoux', href: '/brands/melissa-devaux-bijoux' }] },
    ],
    promo: { image: productImage('196688', 0, 768).replace('196688_0', '196688_0'), caption: 'Un-Chained Elegance', cta: 'Discover Now', href: '/c/accessories-chains' },
  },
  {
    label: 'BRANDS',
    href: '/brands',
    columns: [
      { title: 'By Type', links: [{ label: 'View all', href: '/brands' }, { label: 'Sunglasses', href: '/sunglasses' }, { label: 'Eyeglasses', href: '/eyeglasses' }, { label: 'Clear Contact Lenses', href: '/c/clear-contact-lenses' }, { label: 'Color Contact Lenses', href: '/c/color-contact-lenses' }, { label: 'Accessories', href: '/accessories' }] },
      { title: 'Bestselling Brands', links: ['RAY-BAN', 'PRADA', 'DOLCE & GABBANA', 'VERSACE', 'BALENCIAGA', 'ETRO'].map((b) => ({ label: b, href: `/brands/${slug(b)}` })) },
      { title: 'Online Exclusive Brands', links: ['AFLE', 'AMARA', 'Leila & Leila', 'i-clinic'].map((b) => ({ label: b, href: `/brands/${slug(b)}` })) },
      { title: 'MAGRABi Exclusive Brands', links: ["Eye'M", 'Monostrom', 'SPIN ON8'].map((b) => ({ label: b, href: `/brands/${slug(b)}` })) },
    ],
  },
];

export const UTILITY_LINKS = [
  { label: 'M Blog', href: '/blogs' },
  { label: 'Book An Eye Test', href: '/book-eyetest' },
  { label: 'Find a Store', href: '/find-store' },
  { label: 'Virtual Try-On', href: '/vto' },
];

export const PROMO_MESSAGES = [
  { label: 'Free Shipping on all orders', href: '/shipping-and-delivery' },
  { label: 'Shop online, collect in-store!', href: '/static/click-and-collect' },
];

export const FOOTER_COLUMNS = [
  {
    title: 'Top Categories',
    links: [
      { label: "Men's Sunglasses", href: '/c/sunglasses-men' },
      { label: "Women's Sunglasses", href: '/c/sunglasses-women' },
      { label: "Kids' Sunglasses", href: '/c/sunglasses-kids' },
      { label: 'Clear Contact Lenses', href: '/c/clear-contact-lenses' },
      { label: 'Color Contact Lenses', href: '/c/color-contact-lenses' },
      { label: "Men's Eyeglasses", href: '/c/eyeglasses-men' },
      { label: "Women's Eyeglasses", href: '/c/eyeglasses-women' },
    ],
  },
  {
    title: 'Top Brands',
    links: ['Ray-Ban', 'PRADA', 'DOLCE & GABBANA', 'BURBERRY', 'BVLGARI', 'GIORGIO ARMANI'].map((b) => ({ label: b, href: `/brands/${slug(b)}` })),
  },
  {
    title: 'About MAGRABi',
    links: [
      { label: 'About MAGRABi', href: '/our-story' },
      { label: 'Find Us', href: '/find-store' },
      { label: 'Click and Collect', href: '/static/click-and-collect' },
      { label: 'M Blog', href: '/blogs' },
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Terms and Conditions', href: '/terms-and-conditions' },
      { label: 'Your Vision, Personalized by AKONI', href: '/guide/akoni-lens-personalization' },
    ],
  },
  {
    title: 'Customer Service',
    links: [
      { label: 'Help and FAQs', href: '/faqs' },
      { label: 'Contact Us', href: '/contact-us' },
      { label: 'Shipping and Delivery', href: '/shipping-and-delivery' },
      { label: 'Returns and Refunds', href: '/returns-and-refunds' },
      { label: 'Payment methods', href: '/payment-methods' },
      { label: 'Customer Service', href: '/customer-service' },
    ],
  },
];

export function slug(s: string) {
  return s.toLowerCase().replace(/&/g, '').replace(/'/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}
