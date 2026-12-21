'use client';

import Link from 'next/link';
import { useParams, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { OrderTracking } from '@/components/account/OrderTracking';
import { Icon } from '@/components/ui/Icon';
import { useStore } from '@/lib/store';

function Detail() {
  const { id } = useParams<{ id: string }>();
  const placed = useSearchParams().get('placed');
  const { orders } = useStore();
  const order = orders.find((o) => o.id === id);
  if (!order)
    return (
      <div className="empty-state compact">
        <h3>Order not found</h3>
        <Link href="/my-account/orders" className="btn btn-primary">Back to My Orders</Link>
      </div>
    );
  return (
    <>
      {placed && (
        <div className="success-banner">
          <Icon name="check" size={20} stroke={2.4} />
          <div><b>Thank you! Your order has been placed.</b><p className="fs-13">This is a simulated order — nothing was charged or shipped.</p></div>
        </div>
      )}
      <OrderTracking order={order} />
      <Link href="/my-account/orders" className="link-underline fs-13">← Back to My Orders</Link>
    </>
  );
}

export default function OrderDetailPage() {
  return (
    <Suspense>
      <Detail />
    </Suspense>
  );
}
