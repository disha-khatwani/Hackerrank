'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { Price } from '@/components/ui/Price';
import { resize } from '@/data/assets';
import { getVariants } from '@/data/products';
import type { Product } from '@/data/types';
import { useStore } from '@/lib/store';

/** Live `.product-image-panel` card: #fafafa image box, badge, favourite, "Try Them On", quick-add; hover shows image _1. */
export function ProductCard({ product, imgWidth = 512 }: { product: Product; imgWidth?: number }) {
  const { toggleFavorite, isFavorite, addToCart, notify, hydrated } = useStore();
  const [hover, setHover] = useState(false);
  const [broken, setBroken] = useState<Record<number, boolean>>({});
  const variants = getVariants(product);
  const href = `/p/${product.sku}`;
  const second = product.images[1] && !broken[1] ? 1 : 0;
  const fav = hydrated && isFavorite(product.sku);
  const idx = hover ? second : 0;
  const ref = useRef<HTMLDivElement>(null);

  const quickAdd = () => {
    if (product.category === 'eyeglasses' || product.category === 'contact-lenses') {
      notify('Select your options on the product page');
      window.location.href = href;
      return;
    }
    addToCart({ sku: product.sku, qty: 1 });
  };

  return (
    <div className="product-card" ref={ref}>
      <div className="product-image-panel" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
        <Link href={href} className="product-image-panel__link" aria-label={`${product.brand} ${product.name}`}>
          {!broken[idx] ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={resize(product.images[idx], imgWidth)}
              alt={`${product.brand} ${product.name}`}
              loading="lazy"
              onError={() => setBroken((b) => ({ ...b, [idx]: true }))}
            />
          ) : (
            <span className="product-image-panel__fallback">{product.brand}</span>
          )}
        </Link>
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <button className={`btn-light btn-favourite ${fav ? 'is-active' : ''}`} onClick={() => toggleFavorite(product.sku)} aria-label={fav ? 'Remove from favorites' : 'Add to favorites'} aria-pressed={fav}>
          <Icon name="heart" size={16} stroke={1.8} />
        </button>
        {product.tryOn && <span className="btn-light btn-try">Try Them On</span>}
        <button className="btn-quick" onClick={quickAdd} aria-label="Quick add to cart">
          <Icon name="plus" size={16} stroke={1.8} />
        </button>
      </div>
      <Link href={href} className="product-info">
        <div className="product-brand">{product.brand}</div>
        <div className="product-name">{product.name}</div>
        <div className="product-price">
          <Price product={product} from={product.category === 'contact-lenses'} />
        </div>
      </Link>
      {variants.length > 1 && (
        <div className="product-colors">
          <span className="product-colors__dots">
            {variants.slice(0, 3).map((v) => (
              <Link key={v.sku} href={`/p/${v.sku}`} className={`dot ${v.sku === product.sku ? 'is-active' : ''}`} style={{ background: v.swatch }} aria-label={v.colorName} />
            ))}
            {variants.length > 3 && <span className="fs-12">+{variants.length - 3}</span>}
          </span>
          <Link href={href} className="link-underline fs-13">{variants.length} Colors</Link>
        </div>
      )}
    </div>
  );
}
