'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { Breadcrumb } from '@/components/ui/Accordion';
import { Icon } from '@/components/ui/Icon';
import { STORES } from '@/data/content';
import { useStore } from '@/lib/store';

/** Live /ae-en/find-store: 420px list panel (search, use my location, store cards) + map. Map is a static placeholder. */
export default function FindStorePage() {
  const { notify } = useStore();
  const [q, setQ] = useState('');
  const [active, setActive] = useState<string | null>(null);
  const [sortByDistance, setSortByDistance] = useState(false);

  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    let l = STORES.filter((s) => !t || `${s.name} ${s.address} ${s.city}`.toLowerCase().includes(t));
    // Simulated "my location": central Dubai
    if (sortByDistance) l = [...l].sort((a, b) => Math.hypot(a.lat - 25.2, a.lng - 55.27) - Math.hypot(b.lat - 25.2, b.lng - 55.27));
    return l;
  }, [q, sortByDistance]);

  const isOpen = (closes: string) => {
    const now = new Date();
    const mins = now.getHours() * 60 + now.getMinutes();
    const [h, m] = closes.split(':').map(Number);
    return mins >= 600 && mins < h * 60 + m;
  };

  const lats = STORES.map((s) => s.lat);
  const lngs = STORES.map((s) => s.lng);
  const pos = (lat: number, lng: number) => ({
    left: `${8 + ((lng - Math.min(...lngs)) / (Math.max(...lngs) - Math.min(...lngs))) * 84}%`,
    top: `${8 + (1 - (lat - Math.min(...lats)) / (Math.max(...lats) - Math.min(...lats))) * 84}%`,
  });

  return (
    <div className="container">
      <Breadcrumb items={[{ label: 'Find Us' }]} />
      <div className="store-locator">
        <aside className="store-locator__panel">
          <h1 className="page-title">Find Us</h1>
          <label className="store-search">
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Enter city, country or location" aria-label="Search stores" />
            <Icon name="search" size={18} />
          </label>
          <button className="store-locate" onClick={() => { setSortByDistance(true); notify('Using a simulated location (Downtown Dubai)'); }}>
            <Icon name="locate" size={18} /> Use my location
          </button>
          <p className="fs-13 text-muted store-count">{list.length} stores found</p>
          <ul className="store-list">
            {list.map((s) => {
              const open = isOpen(s.closes);
              return (
                <li key={s.id} className={`store-card ${active === s.id ? 'is-active' : ''}`} onMouseEnter={() => setActive(s.id)}>
                  <h3>{s.name}</h3>
                  <p className="fs-13">{s.address}</p>
                  <p className="fs-13">Contact <span className="link-underline">{s.phone}</span></p>
                  <div className="row-between mt-16">
                    <span className="fs-13 row-start"><Icon name="clock" size={14} /> {open ? `Closes at • ${s.closes}` : `Opens at • ${s.opens}`}</span>
                    <span className={`fw-700 fs-13 ${open ? 'text-success' : 'text-muted'}`}>{open ? 'Open Now' : 'Closed'}</span>
                  </div>
                  <div className="row-start mt-16">
                    <a className="btn btn-outline btn-sm" href={`https://www.google.com/maps/search/?api=1&query=${s.lat},${s.lng}`} target="_blank" rel="noreferrer">Get Directions</a>
                    <Link className="btn btn-primary btn-sm" href={`/book-eyetest?store=${s.id}`}>Book an Eye Test</Link>
                  </div>
                </li>
              );
            })}
          </ul>
        </aside>
        <div className="store-map" aria-label="Store map (placeholder)">
          <span className="store-map__note">Map placeholder — the live site embeds Google Maps</span>
          {list.map((s) => (
            <button key={s.id} className={`store-pin ${active === s.id ? 'is-active' : ''}`} style={pos(s.lat, s.lng)} onClick={() => setActive(s.id)} title={s.name}>
              <Icon name="pin" size={active === s.id ? 34 : 26} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
