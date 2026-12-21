'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Breadcrumb, SimBadge, Spinner } from '@/components/ui/Accordion';
import { useStore } from '@/lib/store';

const MENU = [
  { href: '/my-account', label: 'My Account' },
  { href: '/my-account/orders', label: 'My Orders' },
  { href: '/favorites', label: 'Favorites' },
  { href: '/my-account/addresses', label: 'Address Book' },
  { href: '/my-account/prescriptions', label: 'My Prescriptions' },
  { href: '/my-account/appointments', label: 'My Appointments' },
  { href: '/my-account/profile', label: 'Personal Information' },
];

/** Account area — requires the simulated sign-in. Live account pages were not inspected (login required): [I]. */
export default function AccountLayout({ children }: { children: React.ReactNode }) {
  const { hydrated, user, openDrawer, signOut } = useStore();
  const path = usePathname();
  if (!hydrated) return <Spinner />;
  if (!user)
    return (
      <div className="empty-state">
        <h3>Sign in to your account</h3>
        <p>Sign in or register to view your orders, addresses and saved prescriptions.</p>
        <button className="btn btn-primary" onClick={() => openDrawer('login')}>Sign-in/Register</button>
        <Link href="/track-order" className="link-underline fs-13 mt-16">Track an order as a guest</Link>
      </div>
    );
  return (
    <div className="container account">
      <Breadcrumb items={[{ label: 'My Account', href: '/my-account' }]} />
      <div className="account__layout">
        <aside className="account__nav">
          <div className="account__hello">Hi, {user.firstName} <SimBadge /></div>
          <nav>
            {MENU.map((m) => (
              <Link key={m.href} href={m.href} className={path === m.href ? 'is-active' : ''}>{m.label}</Link>
            ))}
            <button onClick={signOut}>Sign Out</button>
          </nav>
        </aside>
        <section className="account__main">{children}</section>
      </div>
    </div>
  );
}
