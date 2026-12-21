'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Breadcrumb } from '@/components/ui/Accordion';
import { Drawer } from '@/components/ui/Drawer';
import { Icon } from '@/components/ui/Icon';
import { finalPrice, discountPct } from '@/data/products';
import type { Product } from '@/data/types';
import { money } from '@/lib/format';
import { ProductCard } from './ProductCard';

type FacetKey = 'brand' | 'frameColor' | 'gender' | 'shape' | 'material' | 'lensColor';
const FACETS: { key: FacetKey; label: string }[] = [
  { key: 'brand', label: 'Brands' },
  { key: 'frameColor', label: 'Frame Color' },
  { key: 'lensColor', label: 'Lens Color' },
  { key: 'material', label: 'Material' },
  { key: 'gender', label: 'Gender' },
  { key: 'shape', label: 'Shape' },
];
const SORTS = [
  { id: 'popular', label: 'Popular' },
  { id: 'new', label: 'New Arrivals' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' },
  { id: 'discount', label: 'Discount' },
] as const;
type SortId = (typeof SORTS)[number]['id'];
const PAGE = 24;

/** Simplify "Gold" style colour facets (live uses normalised colour families). */
const family = (c?: string) => {
  if (!c) return '';
  const k = c.toLowerCase();
  for (const f of ['Black', 'Gold', 'Silver', 'Brown', 'Tortoise', 'Havana', 'Grey', 'Green', 'Blue', 'Pink', 'Red', 'Purple', 'Violet', 'Beige', 'Gunmetal'])
    if (k.includes(f.toLowerCase())) return f === 'Havana' ? 'Tortoise' : f === 'Violet' ? 'Purple' : f;
  return 'Other';
};
const facetValue = (p: Product, k: FacetKey) => (k === 'frameColor' || k === 'lensColor' ? family(p[k]) : String(p[k] ?? ''));

export function ProductListing({ title, products, crumbs, intro }: { title: string; products: Product[]; crumbs: { label: string; href?: string }[]; intro?: string }) {
  const params = useSearchParams();
  const [sel, setSel] = useState<Partial<Record<FacetKey, string[]>>>({});
  const [sort, setSort] = useState<SortId>((params.get('sort') as SortId) || 'popular');
  const [open, setOpen] = useState<null | FacetKey | 'sort' | 'price'>(null);
  const [drawer, setDrawer] = useState(false);
  const [drawerTab, setDrawerTab] = useState<FacetKey | 'price'>('price');
  const [readMore, setReadMore] = useState(false);
  const [shown, setShown] = useState(PAGE);
  const bar = useRef<HTMLDivElement>(null);

  const prices = products.map(finalPrice);
  const lo = prices.length ? Math.floor(Math.min(...prices)) : 0;
  const hi = prices.length ? Math.ceil(Math.max(...prices)) : 0;
  const [range, setRange] = useState<[number, number]>([lo, hi]);

  // Seed filters from query string (mega-menu links use ?brand=/color=/shape=/gender=)
  useEffect(() => {
    const s: Partial<Record<FacetKey, string[]>> = {};
    const b = params.get('brand');
    const c = params.get('color');
    const sh = params.get('shape');
    const g = params.get('gender');
    if (b) s.brand = [b];
    if (c) s.frameColor = [c];
    if (sh) s.shape = [sh];
    if (g) s.gender = [g];
    setSel(s);
    setRange([lo, hi]);
    setShown(PAGE);
  }, [params, lo, hi]);

  useEffect(() => {
    const close = (e: MouseEvent) => bar.current && !bar.current.contains(e.target as Node) && setOpen(null);
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  const options = useMemo(() => {
    const o = {} as Record<FacetKey, [string, number][]>;
    for (const f of FACETS) {
      const m = new Map<string, number>();
      products.forEach((p) => {
        const v = facetValue(p, f.key);
        if (v) m.set(v, (m.get(v) ?? 0) + 1);
      });
      o[f.key] = [...m.entries()].sort((a, b) => a[0].localeCompare(b[0]));
    }
    return o;
  }, [products]);

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      const price = finalPrice(p);
      if (price < range[0] || price > range[1]) return false;
      return FACETS.every((f) => !sel[f.key]?.length || sel[f.key]!.some((v) => v.toLowerCase() === facetValue(p, f.key).toLowerCase()));
    });
    list = [...list];
    if (sort === 'price-asc') list.sort((a, b) => finalPrice(a) - finalPrice(b));
    if (sort === 'price-desc') list.sort((a, b) => finalPrice(b) - finalPrice(a));
    if (sort === 'new') list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    if (sort === 'discount') list.sort((a, b) => discountPct(b) - discountPct(a));
    if (sort === 'popular') list.sort((a, b) => b.popularity - a.popularity);
    return list;
  }, [products, sel, range, sort]);

  const toggle = (k: FacetKey, v: string) =>
    setSel((s) => {
      const cur = s[k] ?? [];
      return { ...s, [k]: cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v] };
    });
  const reset = () => {
    setSel({});
    setRange([lo, hi]);
  };
  const activeCount = Object.values(sel).reduce((n, v) => n + (v?.length ?? 0), 0) + (range[0] !== lo || range[1] !== hi ? 1 : 0);
  const quick: FacetKey[] = ['brand', 'frameColor'];

  return (
    <div className="plp">
      <div className="container">
        <Breadcrumb items={[...crumbs, { label: title }]} />
        <h1 className="plp__title">{title}</h1>
      </div>
      {intro && (
        <div className="plp__intro">
          <p className={readMore ? '' : 'is-clamped'}>{intro}</p>
          <button className="link" onClick={() => setReadMore((v) => !v)}>{readMore ? 'Read Less' : 'Read More'}</button>
        </div>
      )}

      <div className="filter-bar" ref={bar}>
        <div className="container filter-bar__inner">
          <div className="filter-bar__left">
            <button className="btn-filter btn-filter--all" onClick={() => setDrawer(true)}>
              <Icon name="filter" size={18} /> All Filters {activeCount > 0 && <span className="count-badge static">{activeCount}</span>}
            </button>
            {quick.map((k) => (
              <div key={k} className="dropdown d-none d-lg-block">
                <button className={`btn-filter ${open === k ? 'is-open' : ''}`} onClick={() => setOpen(open === k ? null : k)}>
                  {FACETS.find((f) => f.key === k)!.label} {sel[k]?.length ? `(${sel[k]!.length})` : ''}
                  <Icon name="chevron-down" size={12} stroke={2.2} />
                </button>
                {open === k && (
                  <div className="dropdown-menu">
                    {options[k].map(([v, n]) => (
                      <label key={v} className="check dropdown-item">
                        <input type="checkbox" checked={!!sel[k]?.includes(v)} onChange={() => toggle(k, v)} /> {v} <span className="text-muted">({n})</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="dropdown d-none d-lg-block">
              <button className={`btn-filter ${open === 'price' ? 'is-open' : ''}`} onClick={() => setOpen(open === 'price' ? null : 'price')}>
                Price <Icon name="chevron-down" size={12} stroke={2.2} />
              </button>
              {open === 'price' && (
                <div className="dropdown-menu dropdown-menu--wide">
                  <PriceRange lo={lo} hi={hi} value={range} onChange={setRange} />
                </div>
              )}
            </div>
            <div className="dropdown">
              <button className={`btn-filter ${open === 'sort' ? 'is-open' : ''}`} onClick={() => setOpen(open === 'sort' ? null : 'sort')}>
                Sort By: {SORTS.find((s) => s.id === sort)!.label} <Icon name="chevron-down" size={12} stroke={2.2} />
              </button>
              {open === 'sort' && (
                <div className="dropdown-menu">
                  {SORTS.map((s) => (
                    <button key={s.id} className={`dropdown-item ${s.id === sort ? 'is-active' : ''}`} onClick={() => { setSort(s.id); setOpen(null); }}>
                      {s.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="products-count">{filtered.length} Products</div>
        </div>
      </div>

      <div className="container">
        {filtered.length === 0 ? (
          <div className="empty-state">
            <h3>No products found</h3>
            <p>Try removing some filters.</p>
            <button className="btn btn-primary" onClick={reset}>Reset All Filters</button>
          </div>
        ) : (
          <>
            <div className="product-grid">
              {filtered.slice(0, shown).map((p) => (
                <ProductCard key={p.sku} product={p} />
              ))}
            </div>
            {shown < filtered.length && (
              <div className="plp__more">
                <p className="text-muted">You&apos;ve viewed {shown} of {filtered.length} products</p>
                <div className="progress"><span style={{ width: `${(shown / filtered.length) * 100}%` }} /></div>
                <button className="btn btn-outline" onClick={() => setShown((n) => n + PAGE)}>Load More</button>
              </div>
            )}
          </>
        )}
      </div>

      <Drawer
        open={drawer}
        onClose={() => setDrawer(false)}
        side="start"
        width={560}
        className="filter-drawer"
        title={<span className="offcanvas__heading">Filters</span>}
        footer={
          <div className="grid-2">
            <button className="btn btn-outline" onClick={reset}>Reset All Filters</button>
            <button className="btn btn-primary" onClick={() => setDrawer(false)}>See {filtered.length} Items</button>
          </div>
        }
      >
        <div className="filter-drawer__layout">
          <nav className="filter-drawer__tabs">
            <button className={drawerTab === 'price' ? 'is-active' : ''} onClick={() => setDrawerTab('price')}>Price</button>
            {FACETS.filter((f) => options[f.key].length > 0).map((f) => (
              <button key={f.key} className={drawerTab === f.key ? 'is-active' : ''} onClick={() => setDrawerTab(f.key)}>
                {f.label} {sel[f.key]?.length ? <span className="count-badge static">{sel[f.key]!.length}</span> : null}
              </button>
            ))}
          </nav>
          <div className="filter-drawer__panel">
            {drawerTab === 'price' ? (
              <PriceRange lo={lo} hi={hi} value={range} onChange={setRange} />
            ) : (
              options[drawerTab].map(([v, n]) => (
                <label key={v} className="check filter-option">
                  <input type="checkbox" checked={!!sel[drawerTab]?.includes(v)} onChange={() => toggle(drawerTab, v)} /> {v} <span className="text-muted">({n})</span>
                </label>
              ))
            )}
          </div>
        </div>
      </Drawer>
    </div>
  );
}

function PriceRange({ lo, hi, value, onChange }: { lo: number; hi: number; value: [number, number]; onChange: (v: [number, number]) => void }) {
  const pct = (n: number) => ((n - lo) / Math.max(1, hi - lo)) * 100;
  return (
    <div className="price-range">
      <div className="price-range__labels">
        <span>{money(value[0])}</span>
        <span>{money(value[1])}</span>
      </div>
      <div className="price-range__track">
        <span className="price-range__fill" style={{ left: `${pct(value[0])}%`, right: `${100 - pct(value[1])}%` }} />
        <input type="range" min={lo} max={hi} value={value[0]} onChange={(e) => onChange([Math.min(+e.target.value, value[1]), value[1]])} aria-label="Minimum price" />
        <input type="range" min={lo} max={hi} value={value[1]} onChange={(e) => onChange([value[0], Math.max(+e.target.value, value[0])])} aria-label="Maximum price" />
      </div>
    </div>
  );
}
