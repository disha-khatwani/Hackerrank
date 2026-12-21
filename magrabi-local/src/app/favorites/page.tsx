'use client';

import Link from 'next/link';
import { ProductCard } from '@/components/product/ProductCard';
import { Breadcrumb, Spinner } from '@/components/ui/Accordion';
import { bySkus } from '@/data/products';
import { useStore } from '@/lib/store';

export default function FavoritesPage() {
  const { hydrated, favorites } = useStore();
  if (!hydrated) return <Spinner />;
  const products = bySkus(favorites);
  return (
    <div className="container">
      <Breadcrumb items={[{ label: 'Favorites' }]} />
      <h1 className="plp__title">Favorites</h1>
      {products.length === 0 ? (
        <div className="empty-state">
          <h3>Your Favorites list is empty</h3>
          <p>Tap the heart on any product to save it here.</p>
          <Link href="/" className="btn btn-primary">Continue Shopping</Link>
        </div>
      ) : (
        <>
          <div className="row-between mb-24"><span className="products-count">{products.length} Products</span></div>
          <div className="product-grid">
            {products.map((p) => <ProductCard key={p.sku} product={p} />)}
          </div>
        </>
      )}
    </div>
  );
}
