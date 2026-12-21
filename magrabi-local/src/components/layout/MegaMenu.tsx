'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { Drawer } from '@/components/ui/Drawer';
import { NAV, UTILITY_LINKS } from '@/data/navigation';
import type { NavItem } from '@/data/types';
import { useStore } from '@/lib/store';

/** Desktop hover panel: up to 4 link columns + promo card on the right (live: `.dropdown-menu`). */
export function MegaMenu({ item, onNavigate }: { item: NavItem; onNavigate: () => void }) {
  return (
    <div className="mega-menu" role="menu">
      <div className="mega-menu__inner">
        <div className="mega-menu__cols">
          {item.columns.map((col) => (
            <div key={col.title} className="mega-menu__col">
              <h5 className="mega-menu__title">{col.title}</h5>
              <ul>
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} onClick={onNavigate}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {item.promo && (
          <Link href={item.promo.href} className="mega-menu__promo" onClick={onNavigate}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.promo.image} alt={item.promo.caption} />
            <div className="mega-menu__promo-caption">
              <span>{item.promo.caption}</span>
              <span className="link-underline">{item.promo.cta}</span>
            </div>
          </Link>
        )}
      </div>
    </div>
  );
}

/** Mobile hamburger drawer: drill-down levels like the live mobile menu. */
export function MobileMenu() {
  const { drawer, openDrawer, user, locale } = useStore();
  const [level, setLevel] = useState<number | null>(null);
  const close = () => {
    openDrawer(null);
    setLevel(null);
  };
  const item = level !== null ? NAV[level] : null;

  return (
    <Drawer
      open={drawer === 'menu'}
      onClose={close}
      side="start"
      width={360}
      className="mobile-menu"
      title={
        item ? (
          <button className="mobile-menu__back" onClick={() => setLevel(null)}>
            <Icon name="chevron-left" size={18} /> {item.label}
          </button>
        ) : user ? (
          <Link href="/my-account" onClick={close} className="fw-600">Hi, {user.firstName}</Link>
        ) : (
          <button className="fw-600" onClick={() => openDrawer('login')}>Sign-in/Register</button>
        )
      }
    >
      {!item ? (
        <>
          <ul className="mobile-menu__list">
            {NAV.map((n, i) => (
              <li key={n.label}>
                <button className={n.highlight ? 'text-sale' : ''} onClick={() => setLevel(i)}>
                  {n.label}
                  <Icon name="chevron-right" size={16} />
                </button>
              </li>
            ))}
          </ul>
          <ul className="mobile-menu__utility">
            <li><Link href="/my-account/orders?filter=reorder" onClick={close}>Reorder Contact Lenses</Link></li>
            {UTILITY_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={close}>{l.label}</Link>
              </li>
            ))}
          </ul>
          <div className="mobile-menu__locale">
            <span>{locale.country}</span>
            <span>{locale.language}</span>
          </div>
        </>
      ) : (
        <div className="mobile-menu__sub">
          <Link href={item.href} onClick={close} className="mobile-menu__viewall">Shop all {item.label.toLowerCase()}</Link>
          {item.columns.map((col) => (
            <div key={col.title} className="mobile-menu__group">
              <h5>{col.title}</h5>
              {col.links.map((l) => (
                <Link key={l.label} href={l.href} onClick={close}>{l.label}</Link>
              ))}
            </div>
          ))}
        </div>
      )}
    </Drawer>
  );
}
