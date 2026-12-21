'use client';

import { Amount } from '@/components/ui/Price';
import { vatOf } from '@/lib/format';
import { useStore } from '@/lib/store';

export function CartSummary({ children, shipping = 0, discount = 0 }: { children?: React.ReactNode; shipping?: number; discount?: number }) {
  const { cartTotal, cartCount } = useStore();
  const total = Math.max(0, cartTotal - discount + shipping);
  return (
    <aside className="order-summary">
      <h3 className="order-summary__title">Order Summary</h3>
      <dl>
        <div><dt>Subtotal ({cartCount} items)</dt><dd><Amount value={cartTotal} /></dd></div>
        {discount > 0 && <div><dt>Discount</dt><dd className="text-sale">- <Amount value={discount} /></dd></div>}
        <div><dt>Shipping</dt><dd>{shipping ? <Amount value={shipping} /> : 'Free'}</dd></div>
        <div className="order-summary__total"><dt>Total</dt><dd><Amount value={total} /></dd></div>
        <div className="text-muted fs-12"><dt>Includes VAT</dt><dd><Amount value={vatOf(total)} /></dd></div>
      </dl>
      {children}
    </aside>
  );
}
