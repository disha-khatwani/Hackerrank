'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import type { Product } from '@/data/types';
import { useStore } from '@/lib/store';

/** Sphere powers offered on live: -0.50 … -6.00 in 0.25 steps, -6.50 … -10.00 in 0.50, plus +0.50 … +6.00. */
export const POWERS = [
  ...Array.from({ length: 23 }, (_, i) => -(0.5 + i * 0.25)),
  ...Array.from({ length: 8 }, (_, i) => -(6.5 + i * 0.5)),
  0,
  ...Array.from({ length: 23 }, (_, i) => 0.5 + i * 0.25),
]
  .sort((a, b) => a - b)
  .map((n) => (n > 0 ? `+${n.toFixed(2)}` : n.toFixed(2)));

export function ContactLensForm({ product }: { product: Product }) {
  const { addToCart, notify } = useStore();
  const packs = product.lens?.packSizes ?? [30];
  const [pack, setPack] = useState(packs[0]);
  const [two, setTwo] = useState(false);
  const [right, setRight] = useState('');
  const [left, setLeft] = useState('');
  const [qtyR, setQtyR] = useState(1);
  const [qtyL, setQtyL] = useState(1);
  const [error, setError] = useState(false);

  const add = () => {
    if (!right || (two && !left)) {
      setError(true);
      notify('Please select your power');
      return;
    }
    setError(false);
    if (two) {
      addToCart({ sku: product.sku, qty: qtyR, power: { right, packSize: pack } });
      addToCart({ sku: product.sku, qty: qtyL, power: { right: left, packSize: pack } });
    } else {
      addToCart({ sku: product.sku, qty: qtyR, power: { right, packSize: pack } });
    }
  };

  const row = ({ label, value, onChange, qty, setQty }: { label: string; value: string; onChange: (v: string) => void; qty: number; setQty: (n: number) => void }) => (
    <div className="cl-row">
      <div className="cl-row__line">
        <span className="fs-13">{label}</span>
        <label className={`select select--sm cl-select ${error && !value ? 'has-error' : ''}`}>
          <select value={value} onChange={(e) => onChange(e.target.value)} aria-label={label}>
            <option value="">Select</option>
            {POWERS.map((p) => <option key={p}>{p}</option>)}
          </select>
          <Icon name="chevron-down" size={12} />
        </label>
      </div>
      <div className="cl-row__line">
        <span className="fs-13">No. of Boxes:</span>
        <div className="qty">
          <button onClick={() => setQty(Math.max(1, qty - 1))} disabled={qty <= 1} aria-label="Decrease"><Icon name="minus" size={14} /></button>
          <span>{qty}</span>
          <button onClick={() => setQty(Math.min(10, qty + 1))} aria-label="Increase"><Icon name="plus" size={14} /></button>
        </div>
      </div>
      <div className="fs-12 text-muted text-right">{product.lens?.lensesPerBox ?? pack} Lenses/Box</div>
    </div>
  );

  return (
    <div className="cl-form">
      {packs.length > 1 && (
        <div className="pdp__section">
          <div className="fs-13 fw-700 mb-12">Pack Size:</div>
          <div className="row-start gap-24">
            {packs.map((p) => (
              <label key={p} className="radio">
                <input type="radio" name="pack" checked={pack === p} onChange={() => setPack(p)} /> Pack of {p}
              </label>
            ))}
          </div>
        </div>
      )}
      <div className="pdp__section">
        <div className="fs-13 fw-700 mb-12 row-start">Enter Your Prescription <Icon name="info" size={14} /></div>
        {two ? (
          <>
            <div className="fs-12 fw-700 mb-8">Right Eye (OD)</div>
            {row({ label: "Sphere (Power):", value: right, onChange: setRight, qty: qtyR, setQty: setQtyR })}
            <div className="fs-12 fw-700 mb-8 mt-16">Left Eye (OS)</div>
            {row({ label: "Sphere (Power):", value: left, onChange: setLeft, qty: qtyL, setQty: setQtyL })}
          </>
        ) : (
          row({ label: 'Sphere (Power):', value: right, onChange: setRight, qty: qtyR, setQty: setQtyR })
        )}
        <label className="check mt-16">
          <input type="checkbox" checked={two} onChange={(e) => setTwo(e.target.checked)} /> I need two different powers
        </label>
      </div>
      <div className="pdp__eye-test fs-13">
        Don&apos;t know your prescription? <Link href="/book-eyetest" className="link-underline fw-700">Book an Eye Test</Link>
      </div>
      <div className="pdp__actions">
        <button className="btn btn-primary" onClick={add}>Add to Cart</button>
      </div>
    </div>
  );
}
