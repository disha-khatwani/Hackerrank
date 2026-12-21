'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { Amount } from '@/components/ui/Price';
import { resize } from '@/data/assets';
import { getProduct } from '@/data/products';
import { fmtDate } from '@/lib/format';
import { orderStatus, useStore } from '@/lib/store';

function Orders() {
  const { orders, addToCart } = useStore();
  const reorder = useSearchParams().get('filter') === 'reorder';
  const list = reorder ? orders.filter((o) => o.lines.some((l) => getProduct(l.sku)?.category === 'contact-lenses')) : orders;
  return (
    <>
      <h1 className="page-title">{reorder ? 'Reorder Contact Lenses' : 'My Orders'}</h1>
      <div className="pill-toggle mb-24">
        <Link href="/my-account/orders" className={!reorder ? 'is-active' : ''}>All Orders</Link>
        <Link href="/my-account/orders?filter=reorder" className={reorder ? 'is-active' : ''}>Contact Lenses</Link>
      </div>
      {list.length === 0 ? (
        <div className="empty-state compact">
          <h3>{reorder ? 'No contact lens orders yet' : 'You have no orders yet'}</h3>
          <Link href={reorder ? '/contact-lenses' : '/'} className="btn btn-primary">{reorder ? 'Shop Contact Lenses' : 'Start Shopping'}</Link>
        </div>
      ) : (
        <ul className="order-list">
          {list.map((o) => (
            <li key={o.id} className="order-card">
              <div className="order-card__head">
                <div><b>Order #{o.id}</b><div className="fs-13 text-muted">{fmtDate(o.date)}</div></div>
                <span className={`status status--${orderStatus(o).replace(/\s/g, '-').toLowerCase()}`}>{orderStatus(o)}</span>
              </div>
              <div className="order-card__items">
                {o.lines.map((l) => {
                  const p = getProduct(l.sku);
                  // eslint-disable-next-line @next/next/no-img-element
                  return p ? <img key={l.id} src={resize(p.images[0], 256)} alt={p.name} /> : null;
                })}
              </div>
              <div className="order-card__foot">
                <Amount value={o.total} className="fw-700" />
                <div className="row-start">
                  {reorder && <button className="btn btn-outline btn-sm" onClick={() => o.lines.forEach((l) => addToCart({ sku: l.sku, qty: l.qty, power: l.power }))}>Reorder</button>}
                  <Link href={`/my-account/orders/${o.id}`} className="btn btn-primary btn-sm">Track Order</Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default function OrdersPage() {
  return (
    <Suspense>
      <Orders />
    </Suspense>
  );
}
