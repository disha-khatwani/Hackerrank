import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { ProductListing } from '@/components/product/ProductListing';
import { getListing, LISTINGS, listingProducts } from '@/data/listings';

export function generateStaticParams() {
  return LISTINGS.map((l) => ({ slug: l.slug }));
}

export default async function ListingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const listing = getListing(slug);
  if (!listing) notFound();
  return (
    <Suspense>
      <ProductListing title={listing.title} crumbs={listing.crumbs} intro={listing.intro} products={listingProducts(listing)} />
    </Suspense>
  );
}
