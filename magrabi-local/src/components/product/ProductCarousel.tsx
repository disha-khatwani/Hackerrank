'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { bySkus } from '@/data/products';
import { ProductCard } from './ProductCard';

/** Swiper-like horizontal rail: 253px slides + 20px gap at 1440 (5 visible), 2 visible on mobile. */
export function ProductCarousel({ title, skus }: { title: string; skus: string[] }) {
  const products = bySkus(skus);
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft <= 2, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 });
  }, []);
  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [update]);

  const page = (dir: 1 | -1) => track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.8, behavior: 'smooth' });

  return (
    <section className="rail">
      <h2 className="section-title">{title}</h2>
      <div className="rail__wrap">
        <button className="rail__arrow rail__arrow--prev" onClick={() => page(-1)} disabled={edges.start} aria-label="Previous">
          <Icon name="chevron-left" size={16} stroke={2} />
        </button>
        <div className="rail__track" ref={track} onScroll={update}>
          {products.map((p) => (
            <div className="rail__slide" key={p.sku}>
              <ProductCard product={p} />
            </div>
          ))}
        </div>
        <button className="rail__arrow rail__arrow--next" onClick={() => page(1)} disabled={edges.end} aria-label="Next">
          <Icon name="chevron-right" size={16} stroke={2} />
        </button>
      </div>
    </section>
  );
}
