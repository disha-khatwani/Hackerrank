'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense, useState } from 'react';
import { OrderTracking } from '@/components/account/OrderTracking';
import { Breadcrumb } from '@/components/ui/Accordion';
import { Icon } from '@/components/ui/Icon';
import { useStore } from '@/lib/store';

function Track() {
  const params = useSearchParams();
  const { orders } = useStore();
  const [id, setId] = useState(params.get('id') ?? '');
  const [query, setQuery] = useState(params.get('id') ?? '');
  const order = orders.find((o) => o.id.toLowerCase() === query.trim().toLowerCase());
  return (
    <div className="container narrow">
      <Breadcrumb items={[{ label: 'Track Order' }]} />
      {params.get('placed') && order && (
        <div className="success-banner"><Icon name="check" size={20} stroke={2.4} /><div><b>Thank you! Your order has been placed.</b><p className="fs-13">Simulated order — nothing was charged or shipped.</p></div></div>
      )}
      <h1 className="page-title">Track Your Order</h1>
      <form className="row-start mb-24" onSubmit={(e) => { e.preventDefault(); setQuery(id); }}>
        <label className="field m-0 flex-1"><span>Order number</span><input value={id} onChange={(e) => setId(e.target.value)} placeholder="e.g. AE12345678" /></label>
        <button className="btn btn-primary align-end">Track</button>
      </form>
      {query && !order && <p className="form-error">No order found with that number in this browser.</p>}
      {order && <OrderTracking order={order} />}
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <Suspense>
      <Track />
    </Suspense>
  );
}
