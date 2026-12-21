import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ProductCarousel } from '@/components/product/ProductCarousel';
import { Breadcrumb } from '@/components/ui/Accordion';
import { BLOG_POSTS } from '@/data/content';
import { HOME_RAILS } from '@/data/products';
import { fmtDate } from '@/lib/format';

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();
  return (
    <>
      <div className="container narrow article">
        <Breadcrumb items={[{ label: 'M Blog', href: '/blogs' }, { label: post.title }]} />
        <span className="chip">{post.category}</span>
        <h1 className="article__title">{post.title}</h1>
        <p className="text-muted fs-13 mb-24">{fmtDate(post.date)} · 4 min read</p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="article__hero" src={post.image} alt="" />
        <p className="article__lead">{post.excerpt}</p>
        <p>Placeholder article body for the local replica. The live M Blog article text is not reproduced; replace this with licensed content or lorem ipsum as needed for UX testing.</p>
        <h2>Find the right fit</h2>
        <p>Visit any MAGRABi store for a free frame fitting, or book an eye test online in a few steps.</p>
        <div className="row-start mt-24">
          <Link href="/book-eyetest" className="btn btn-primary">Book an Eye Test</Link>
          <Link href="/blogs" className="btn btn-outline">Back to M Blog</Link>
        </div>
      </div>
      <ProductCarousel title="Shop the Story" skus={HOME_RAILS.popular} />
    </>
  );
}
