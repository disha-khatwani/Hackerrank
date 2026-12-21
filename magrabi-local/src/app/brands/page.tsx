import Link from 'next/link';
import { Breadcrumb } from '@/components/ui/Accordion';
import { BRAND_LOGOS } from '@/data/assets';
import { NAV, slug } from '@/data/navigation';
import { PRODUCTS } from '@/data/products';

/** A–Z brand index. Live /ae-en/brands was not fully inspected; layout follows the site's grid/title conventions. */
export default function BrandsPage() {
  const names = new Map<string, string>();
  PRODUCTS.forEach((p) => names.set(p.brandSlug, p.brand));
  NAV.flatMap((n) => n.columns.flatMap((c) => c.links)).filter((l) => l.href.startsWith('/brands/')).forEach((l) => names.set(l.href.split('/')[2], l.label));
  const sorted = [...names.entries()].sort((a, b) => a[1].localeCompare(b[1], 'en', { sensitivity: 'base' }));
  const groups = sorted.reduce<Record<string, [string, string][]>>((g, e) => {
    const k = /[a-z]/i.test(e[1][0]) ? e[1][0].toUpperCase() : '#';
    (g[k] ||= []).push(e);
    return g;
  }, {});
  const letters = Object.keys(groups).sort();
  const featured = Object.entries(BRAND_LOGOS);

  return (
    <div className="container brands-index">
      <Breadcrumb items={[{ label: 'Brands' }]} />
      <h1 className="plp__title">Brands</h1>
      <div className="brands-index__featured">
        {featured.map(([s, src]) => (
          <Link key={s} href={`/brands/${s}`} className="brands-panel__logo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={s} loading="lazy" />
          </Link>
        ))}
      </div>
      <nav className="az-nav">
        {letters.map((l) => (
          <a key={l} href={`#brand-${l}`}>{l}</a>
        ))}
      </nav>
      {letters.map((l) => (
        <section key={l} id={`brand-${l}`} className="az-group">
          <h2>{l}</h2>
          <ul>
            {groups[l].map(([s, n]) => (
              <li key={s}><Link href={`/brands/${slug(s)}`}>{n}</Link></li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
