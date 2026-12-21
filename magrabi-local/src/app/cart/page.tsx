'use client';

import Link from 'next/link';
import { useState } from 'react';
import { CartSummary } from '@/components/cart/CartSummary';
import { Breadcrumb, Spinner } from '@/components/ui/Accordion';
import { Icon } from '@/components/ui/Icon';
import { Amount } from '@/components/ui/Price';
import { resize } from '@/data/assets';
import { getProduct } from '@/data/products';
import { useStore } from '@/lib/store';

/** Empty state verified on live; populated layout follows the live mini-cart + summary pattern ([I]). */
export default function CartPage() {
  const { hydrated, cart, updateQty, removeLine, lineTotal, toggleFavorite, notify } = useStore();
  const [code, setCode] = useState('');
  const [discount, setDiscount] = useState(0);

  if (!hydrated) return <Spinner />;
  if (cart.length === 0)
    return (
      <div className="empty-state cart-empty">
        <h3>Your Cart is Empty!</h3>
        <p>Start shopping and fill your cart with your favorite items.</p>
        <Link href="/" className="btn btn-primary">Continue Shopping</Link>
      </div>
    );

  const apply = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.trim().toUpperCase() === 'LOCAL10') {
      setDiscount(10);
      notify('Promo code applied (simulated)');
    } else notify('Invalid promo code — try LOCAL10 (simulated)');
  };

  return (
    <div className="container cart-page">
      <Breadcrumb items={[{ label: 'Cart' }]} />
      <h1 className="page-title">My Cart</h1>
      <div className="cart-layout">
        <ul className="cart-lines">
          {cart.map((l) => {
            const p = getProduct(l.sku);
            if (!p) return null;
            return (
              <li key={l.id} className="cart-line">
                <Link href={`/p/${p.sku}`} className="cart-line__img">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={resize(p.images[0], 384)} alt="" />
                </Link>
                <div className="cart-line__info">
                  <div className="product-brand">{p.brand}</div>
                  <Link href={`/p/${p.sku}`} className="product-name">{p.name}</Link>
                  <dl className="cart-line__meta">
                    {p.category !== 'contact-lenses' && <><dt>Color:</dt><dd>{p.colorName}</dd></>}
                    {l.lens && <><dt>Lens Type:</dt><dd>{l.lens.type}</dd>{l.lens.lens && <><dt>Lens:</dt><dd>{l.lens.lens} (+<Amount value={l.lens.lensPrice} />)</dd></>}<dt>Prescription:</dt><dd>{{ upload: 'Uploaded', later: 'Send it later', saved: 'Saved prescription', none: 'Not required' }[l.lens.prescription]}</dd></>}
                    {l.power && <><dt>Power:</dt><dd>{l.power.right}</dd><dt>Pack:</dt><dd>{l.power.packSize} lenses</dd></>}
                  </dl>
                  <div className="cart-line__actions">
                    <button className="link-underline fs-13" onClick={() => { toggleFavorite(p.sku); removeLine(l.id); }}>Move to Favorites</button>
                    <button className="link-underline fs-13" onClick={() => removeLine(l.id)}><Icon name="trash" size={14} /> Remove</button>
                  </div>
                </div>
                <div className="cart-line__right">
                  <div className="qty">
                    <button onClick={() => updateQty(l.id, l.qty - 1)} disabled={l.qty <= 1} aria-label="Decrease"><Icon name="minus" size={14} /></button>
                    <span>{l.qty}</span>
                    <button onClick={() => updateQty(l.id, l.qty + 1)} disabled={l.qty >= 10} aria-label="Increase"><Icon name="plus" size={14} /></button>
                  </div>
                  <Amount value={lineTotal(l)} className="fw-700" />
                </div>
              </li>
            );
          })}
        </ul>
        <CartSummary discount={discount}>
          <form className="promo-form" onSubmit={apply}>
            <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Promo code" aria-label="Promo code" />
            <button className="btn btn-outline btn-sm" type="submit">Apply</button>
          </form>
          <Link href="/checkout" className="btn btn-primary w-100">Proceed to Checkout</Link>
          <p className="fs-12 text-muted mt-16"><Icon name="truck" size={14} /> Free shipping on all orders</p>
        </CartSummary>
      </div>
    </div>
  );
}
