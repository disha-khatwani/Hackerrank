'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Icon } from './Icon';

export function Accordion({ title, children, open: controlled, onToggle, className = '' }: { title: React.ReactNode; children: React.ReactNode; open?: boolean; onToggle?: () => void; className?: string }) {
  const [inner, setInner] = useState(false);
  const open = controlled ?? inner;
  const toggle = onToggle ?? (() => setInner((v) => !v));
  return (
    <div className={`accordion ${open ? 'is-open' : ''} ${className}`}>
      <button className="accordion__head" onClick={toggle} aria-expanded={open}>
        <span>{title}</span>
        <Icon name={open ? 'minus' : 'plus'} size={16} />
      </button>
      <div className="accordion__body" hidden={!open}>
        {children}
      </div>
    </div>
  );
}

export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav className="breadcrumb" aria-label="breadcrumb">
      <Link href="/" aria-label="Home">
        <Icon name="home" size={16} />
      </Link>
      {items.map((c, i) => (
        <span key={i} className="breadcrumb__item">
          <Icon name="chevron-right" size={10} stroke={2} />
          {c.href ? <Link href={c.href}>{c.label}</Link> : <span>{c.label}</span>}
        </span>
      ))}
    </nav>
  );
}

export function Spinner() {
  return (
    <div className="spinner" role="status" aria-label="Loading">
      <Icon name="eye" size={40} stroke={1.8} />
    </div>
  );
}

export function SimBadge({ children = 'Simulated' }: { children?: React.ReactNode }) {
  return <span className="sim-badge" title="This feature is simulated locally — no real data is sent anywhere.">{children}</span>;
}
