'use client';

import { useState } from 'react';
import { Accordion, Breadcrumb } from '@/components/ui/Accordion';
import { FAQ_GROUPS } from '@/data/content';

/** Live /ae-en/faqs: large title, "Expand All", one accordion per topic. */
export default function FaqsPage() {
  const [open, setOpen] = useState<Set<number>>(new Set());
  const all = open.size === FAQ_GROUPS.length;
  const toggle = (i: number) => setOpen((s) => { const n = new Set(s); if (n.has(i)) n.delete(i); else n.add(i); return n; });
  return (
    <div className="container">
      <Breadcrumb items={[{ label: 'FAQs' }]} />
      <div className="faqs">
        <h1 className="faqs__title">Frequently Asked Questions</h1>
        <div className="faqs__list">
          <div className="text-right mb-16">
            <button className="link-underline fs-13" onClick={() => setOpen(all ? new Set() : new Set(FAQ_GROUPS.map((_, i) => i)))}>{all ? 'Collapse All' : 'Expand All'}</button>
          </div>
          {FAQ_GROUPS.map((g, i) => (
            <Accordion key={g.title} title={g.title} open={open.has(i)} onToggle={() => toggle(i)}>
              {g.items.map((it) => (
                <div key={it.q} className="faq-item">
                  <b>{it.q}</b>
                  <p>{it.a}</p>
                </div>
              ))}
            </Accordion>
          ))}
        </div>
      </div>
    </div>
  );
}
