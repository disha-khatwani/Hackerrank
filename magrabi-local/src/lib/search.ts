import { PRODUCTS } from '@/data/products';

/** Simple local search over brand/name/category/shape/colour — stands in for the live Algolia search. */
export function searchProducts(q: string) {
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  return PRODUCTS.map((p) => {
    const hay = `${p.brand} ${p.name} ${p.category.replace('-', ' ')} ${p.shape} ${p.colorName} ${p.gender} ${p.material}`.toLowerCase();
    const score = terms.reduce((s, t) => s + (hay.includes(t) ? (p.brand.toLowerCase().includes(t) ? 3 : 1) : -100), 0);
    return { p, score };
  })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || b.p.popularity - a.p.popularity)
    .map((x) => x.p);
}
