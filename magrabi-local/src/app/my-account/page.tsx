'use client';

import Link from 'next/link';
import { Icon } from '@/components/ui/Icon';
import { useStore } from '@/lib/store';

export default function AccountOverview() {
  const { user, orders, addresses, prescriptions, favorites, appointments } = useStore();
  const tiles = [
    { href: '/my-account/orders', icon: 'bag', title: 'My Orders', sub: `${orders.length} orders` },
    { href: '/favorites', icon: 'heart', title: 'Favorites', sub: `${favorites.length} items` },
    { href: '/my-account/addresses', icon: 'pin', title: 'Address Book', sub: `${addresses.length} saved` },
    { href: '/my-account/prescriptions', icon: 'eye', title: 'My Prescriptions', sub: `${prescriptions.length} saved` },
    { href: '/my-account/appointments', icon: 'clock', title: 'My Appointments', sub: `${appointments.length} booked` },
    { href: '/my-account/profile', icon: 'user', title: 'Personal Information', sub: user?.email ?? '' },
  ];
  return (
    <>
      <h1 className="page-title">My Account</h1>
      <div className="account-tiles">
        {tiles.map((t) => (
          <Link key={t.href} href={t.href} className="account-tile">
            <Icon name={t.icon} size={28} />
            <b>{t.title}</b>
            <span className="text-muted fs-13">{t.sub}</span>
          </Link>
        ))}
      </div>
    </>
  );
}
