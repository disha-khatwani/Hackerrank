import { Suspense } from 'react';
import { getListing, listingProducts } from '@/data/listings';
import { ProductListing } from './ProductListing';

/**
 * Top-level category routes (/sunglasses etc.). On live these resolve to the category's "all" listing
 * (breadcrumb "Sunglasses > Sunglasses"); the replica renders the same listing template.
 */
export function CategoryLanding({ listingSlug, title }: { listingSlug: string; title: string }) {
  const l = getListing(listingSlug)!;
  return (
    <Suspense>
      <ProductListing title={title} crumbs={l.crumbs} intro={l.intro} products={listingProducts(l)} />
    </Suspense>
  );
}
