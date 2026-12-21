'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Accordion } from '@/components/ui/Accordion';
import { Icon } from '@/components/ui/Icon';
import { LOGO, USP_ICONS } from '@/data/assets';
import { FOOTER_COLUMNS } from '@/data/navigation';
import { useStore } from '@/lib/store';

export function UspPanel() {
  const items = ['100% Authentic Products', 'Secure Payment', 'Extended Warranty', 'Trusted Since 1927'];
  return (
    <section className="usp-panel">
      <h2 className="usp-panel__title">Start Enjoying MAGRABi Benefits</h2>
      <ul>
        {items.map((t, i) => (
          <li key={t}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={USP_ICONS[i]} alt="" width={32} height={32} />
            <span>{t}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

const PAYMENTS = ['VISA', 'Mastercard', 'AMEX', 'Apple Pay', 'tabby', 'COD'];

export function Footer() {
  const { notify, locale, setLocale } = useStore();
  const [email, setEmail] = useState('');
  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return notify('Please enter a valid e-mail address');
    setEmail('');
    notify('Thanks for subscribing! (simulated)');
  };
  return (
    <footer className="footer">
      <div className="footer-panel">
        <div className="footer__grid">
          <div className="footer__newsletter">
            <Link href="/" className="footer__logo" aria-label="MAGRABi">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={LOGO} alt="" width={128} height={27} />
            </Link>
            <h5 className="footer__title">Newsletter</h5>
            <p className="text-muted">Stay up to date with the latest MAGRABi collections, events, campaigns and exclusive benefits.</p>
            <form className="newsletter" onSubmit={subscribe}>
              <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your e-mail" aria-label="E-mail" />
              <button type="submit" aria-label="Subscribe">
                <Icon name="chevron-right" size={18} />
              </button>
            </form>
          </div>
          <div className="footer__cols d-none d-lg-grid">
            {FOOTER_COLUMNS.map((c) => (
              <div key={c.title}>
                <h5 className="footer__title">{c.title}</h5>
                <ul>
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href}>{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="footer__accordions d-lg-none">
            {FOOTER_COLUMNS.map((c) => (
              <Accordion key={c.title} title={c.title}>
                <ul>
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href}>{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </Accordion>
            ))}
          </div>
        </div>
        <div className="footer__bottom">
          <div className="footer__payments">
            <h5 className="footer__title">Payment Methods</h5>
            <ul>
              {PAYMENTS.map((p) => (
                <li key={p} className="pay-badge">{p}</li>
              ))}
            </ul>
          </div>
          <div className="footer__legal">
            <span>© Copyright 2026 MAGRABi, All Rights Reserved.</span>
            <div className="footer__locale">
              <label className="select select--sm">
                <select value={locale.country} onChange={(e) => setLocale({ country: e.target.value })} aria-label="Country">
                  <option value="UAE">UAE</option>
                </select>
                <Icon name="chevron-down" size={12} />
              </label>
              <label className="select select--sm">
                <select value={locale.language} onChange={(e) => setLocale({ language: e.target.value })} aria-label="Language">
                  <option>English</option>
                </select>
                <Icon name="chevron-down" size={12} />
              </label>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
