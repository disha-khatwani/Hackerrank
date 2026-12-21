'use client';

import { Icon } from '@/components/ui/Icon';
import { Amount } from '@/components/ui/Price';
import { SimBadge } from '@/components/ui/Accordion';
import { resize } from '@/data/assets';
import { getProduct } from '@/data/products';
import { fmtDate } from '@/lib/format';
import { orderStatus, type Order } from '@/lib/store';

const STAGES: Order['status'][] = ['Processing', 'Shipped', 'Out for Delivery', 'Delivered'];

/** Simulated tracking timeline — status advances with order age (2 / 10 / 30 minutes). */
export function OrderTracking({ order }: { order: Order }) {
  const status = orderStatus(order);
  const idx = STAGES.indexOf(status);
  const stages = order.delivery === 'collect' ? (['Processing', 'Shipped', 'Out for Delivery', 'Delivered'] as const).map((s) => (s === 'Out for Delivery' ? 'Ready for Collection' : s === 'Delivered' ? 'Collected' : s)) : STAGES;
  return (
    <div className="tracking">
      <div className="row-between mb-24">
        <div>
          <h2 className="checkout__h">Order #{order.id}</h2>
          <div className="fs-13 text-muted">Placed on {fmtDate(order.date)} · {order.payment}</div>
        </div>
        <SimBadge>Simulated tracking</SimBadge>
      </div>
      <ol className="timeline">
        {stages.map((s, i) => (
          <li key={s} className={i < idx ? 'is-done' : i === idx ? 'is-current' : ''}>
            <span className="timeline__dot">{i <= idx && <Icon name="check" size={12} stroke={2.4} />}</span>
            <span>{s}</span>
          </li>
        ))}
      </ol>
      <div className="tracking__meta">
        <div><b>{order.delivery === 'collect' ? 'Click & Collect' : 'Delivery address'}</b><p className="text-muted fs-13">{order.store ?? order.address}</p></div>
        <div><b>Total</b><p><Amount value={order.total} /></p></div>
      </div>
      <ul className="review-lines">
        {order.lines.map((l) => {
          const p = getProduct(l.sku);
          if (!p) return null;
          return (
            <li key={l.id}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={resize(p.images[0], 256)} alt="" />
              <span><b>{p.brand}</b> {p.name}<br /><span className="text-muted fs-13">Qty {l.qty}</span></span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
