import { Suspense } from 'react';
import { ProductListing } from '@/components/product/ProductListing';
import { BRAND_LOGOS } from '@/data/assets';
import { NAV } from '@/data/navigation';
import { PRODUCTS } from '@/data/products';

const norm = (s: string) => s.replace(/-/g, '');

export default async function BrandPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const products = PRODUCTS.filter((p) => norm(p.brandSlug) === norm(slug));
  const navName = NAV.flatMap((n) => n.columns.flatMap((c) => c.links)).find((l) => l.href === `/brands/${slug}`)?.label;
  const name = products[0]?.brand ?? navName ?? slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  const logo = BRAND_LOGOS[slug];
  return (
    <>
      {logo && (
        <div className="brand-hero">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} alt={name} />
        </div>
      )}
      <Suspense>
        <ProductListing
          title={name}
          crumbs={[{ label: 'Brands', href: '/brands' }]}
          intro={`Discover ${name} eyewear at MAGRABi UAE — 100% authentic products, free shipping on all orders and Click & Collect in store.${products.length === 0 ? ' (No products for this brand in the local mock catalogue.)' : ''}`}
          products={products}
        />
      </Suspense>
    </>
  );
}
