import { notFound } from 'next/navigation';
import { ProductDetail } from '@/components/product/ProductDetail';
import { getProduct, PRODUCTS } from '@/data/products';

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ sku: p.sku }));
}

export async function generateMetadata({ params }: { params: Promise<{ sku: string }> }) {
  const p = getProduct((await params).sku);
  return { title: p ? `Buy ${p.brand} ${p.name} Online | MAGRABi local` : 'Product not found' };
}

export default async function ProductPage({ params }: { params: Promise<{ sku: string }> }) {
  const product = getProduct((await params).sku);
  if (!product) notFound();
  return <ProductDetail product={product} />;
}
