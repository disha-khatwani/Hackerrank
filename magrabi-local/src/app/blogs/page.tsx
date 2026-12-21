import Link from 'next/link';
import { Breadcrumb } from '@/components/ui/Accordion';
import { BLOG_POSTS } from '@/data/content';
import { fmtDate } from '@/lib/format';

/** M Blog index. Live /ae-en/blogs was not inspected in detail; posts are placeholder content using live editorial images. */
export default function BlogsPage() {
  const [lead, ...rest] = BLOG_POSTS;
  return (
    <div className="container">
      <Breadcrumb items={[{ label: 'M Blog' }]} />
      <h1 className="plp__title">M Blog</h1>
      <Link href={`/blogs/${lead.slug}`} className="blog-lead">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={lead.image} alt="" />
        <div>
          <span className="chip">{lead.category}</span>
          <h2>{lead.title}</h2>
          <p className="text-muted">{lead.excerpt}</p>
          <span className="fs-13 text-muted">{fmtDate(lead.date)}</span>
        </div>
      </Link>
      <div className="blog-grid">
        {rest.map((p) => (
          <Link key={p.slug} href={`/blogs/${p.slug}`} className="blog-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.image} alt="" loading="lazy" />
            <span className="chip mt-16">{p.category}</span>
            <h3>{p.title}</h3>
            <p className="text-muted fs-13">{p.excerpt}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
