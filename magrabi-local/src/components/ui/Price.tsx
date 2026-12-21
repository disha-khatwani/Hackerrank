import { Dirham } from './Icon';
import { money, pct } from '@/lib/format';
import { discountPct } from '@/data/products';
import type { Product } from '@/data/types';

export function Amount({ value, className }: { value: number; className?: string }) {
  return (
    <span className={`amount ${className ?? ''}`}>
      <Dirham /> <span>{money(value)}</span>
    </span>
  );
}

/** Price row used on product cards (size="sm") and PDP (size="lg"). Mirrors live: old / sale (red) / -x.xx% */
export function Price({ product, size = 'sm', from }: { product: Product; size?: 'sm' | 'lg'; from?: boolean }) {
  const d = discountPct(product);
  return (
    <div className={`price price--${size}`}>
      {from && <span className="price__from">From </span>}
      {product.salePrice ? (
        <>
          <Amount value={product.price} className="price__old" />
          <Amount value={product.salePrice} className="price__sale" />
          <span className="price-off">{pct(d)}</span>
        </>
      ) : (
        <Amount value={product.price} className="price__regular" />
      )}
    </div>
  );
}
