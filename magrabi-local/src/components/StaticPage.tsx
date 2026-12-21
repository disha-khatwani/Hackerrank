import { notFound } from 'next/navigation';
import { Breadcrumb } from '@/components/ui/Accordion';
import { STATIC_PAGES } from '@/data/content';

/** Policy / information pages. Body text is placeholder — live legal copy is not reproduced. */
export function StaticPage({ id }: { id: string }) {
  const page = STATIC_PAGES[id];
  if (!page) notFound();
  return (
    <div className="container narrow static-page">
      <Breadcrumb items={[{ label: page.title }]} />
      <h1 className="faqs__title">{page.title}</h1>
      {page.body.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  );
}
