'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { ProductListing } from '@/components/product/ProductListing';
import { searchProducts } from '@/lib/search';

function Results() {
  const q = useSearchParams().get('q') ?? '';
  const results = q ? searchProducts(q) : [];
  return <ProductListing key={q} title={`Search results for “${q}”`} crumbs={[{ label: 'Search' }]} products={results} />;
}

export default function SearchPage() {
  return (
    <Suspense>
      <Results />
    </Suspense>
  );
}
