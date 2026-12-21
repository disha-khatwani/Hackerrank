'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { LOGO } from '@/data/assets';
import { NAV, PROMO_MESSAGES, UTILITY_LINKS } from '@/data/navigation';
import { useStore } from '@/lib/store';
import { MegaMenu } from './MegaMenu';

export function Logo({ className = 'logo' }: { className?: string }) {
  return (
    <Link href="/" className={className} aria-label="MAGRABi home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={LOGO} alt="magrabi-logo" width={156} height={33} />
    </Link>
  );
}

/** 40px mint bar + 40px black rotating promo ticker. */
export function AnnouncementBars() {
  const [closed, setClosed] = useState(false);
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % PROMO_MESSAGES.length), 5000);
    return () => clearInterval(t);
  }, []);
  const msg = PROMO_MESSAGES[i];
  return (
    <>
      {!closed && (
        <div className="header-notification">
          <Link href="/shipping-and-delivery">Order before 12:00 PM for Same-Day Delivery*</Link>
          <button className="header-notification__close" aria-label="Close" onClick={() => setClosed(true)}>
            <Icon name="close" size={16} stroke={2.2} />
          </button>
        </div>
      )}
      <div className="header-promo-text">
        <button aria-label="Previous" onClick={() => setI((n) => (n - 1 + PROMO_MESSAGES.length) % PROMO_MESSAGES.length)}>
          <Icon name="chevron-left" size={14} stroke={2.4} />
        </button>
        <Link key={i} href={msg.href} className="ticker-msg">
          {msg.label}
        </Link>
        <button aria-label="Next" onClick={() => setI((n) => (n + 1) % PROMO_MESSAGES.length)}>
          <Icon name="chevron-right" size={14} stroke={2.4} />
        </button>
      </div>
    </>
  );
}

export function Header() {
  const { cartCount, favorites, openDrawer, user, hydrated } = useStore();
  const pathname = usePathname();
  const [hover, setHover] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setHover(null), [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 80);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  const activeIndex = NAV.findIndex((n) => n.href !== '/' && pathname.startsWith(n.href));

  return (
    <div className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <header className="header">
        <div className="header__left">
          <button className="icon-btn d-xl-none" aria-label="Menu" onClick={() => openDrawer('menu')}>
            <Icon name="menu" />
          </button>
          <button className="icon-btn d-xl-none" aria-label="Search" onClick={() => openDrawer('search')}>
            <Icon name="search" />
          </button>
          <ul className="utility-links d-none d-xl-flex">
            {UTILITY_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <Logo />
        <ul className="header__right">
          <li className="d-none d-xl-block">
            <button className="icon-btn" aria-label="Search" onClick={() => openDrawer('search')}>
              <Icon name="search" />
            </button>
          </li>
          <li className="d-none d-xl-block">
            <Link className="btn btn-primary btn-sm" href={user ? '/my-account/orders?filter=reorder' : '/my-account/orders?filter=reorder'}>
              Reorder Contact Lenses
            </Link>
          </li>
          <li className="d-none d-xl-block">
            {user ? (
              <Link className="icon-btn" href="/my-account" aria-label="My Account">
                <Icon name="user" />
              </Link>
            ) : (
              <button className="icon-btn" aria-label="Sign-in/Register" onClick={() => openDrawer('login')}>
                <Icon name="user" />
              </button>
            )}
          </li>
          <li>
            <Link className="icon-btn" href="/favorites" aria-label="Favorites">
              <Icon name="heart" />
              {hydrated && favorites.length > 0 && <span className="count-badge">{favorites.length}</span>}
            </Link>
          </li>
          <li>
            <button className="icon-btn" aria-label="Cart" onClick={() => openDrawer('cart')}>
              <Icon name="bag" />
              {hydrated && cartCount > 0 && <span className="count-badge">{cartCount}</span>}
            </button>
          </li>
        </ul>
      </header>

      <nav className="navbar-panel" onMouseLeave={() => setHover(null)}>
        <ul className="navbar-nav">
          {NAV.map((item, i) => (
            <li key={item.label} className="nav-item" onMouseEnter={() => setHover(i)}>
              <Link
                href={item.href}
                className={`nav-link ${item.highlight ? 'nav-link--sale' : ''} ${i === activeIndex || i === hover ? 'is-active' : ''}`}
                onClick={() => setHover(null)}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        {hover !== null && <MegaMenu item={NAV[hover]} onNavigate={() => setHover(null)} />}
      </nav>
    </div>
  );
}
