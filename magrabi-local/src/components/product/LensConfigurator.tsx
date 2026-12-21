'use client';

import { useEffect, useState } from 'react';
import { Logo } from '@/components/layout/Header';
import { Spinner } from '@/components/ui/Accordion';
import { Icon } from '@/components/ui/Icon';
import { Amount } from '@/components/ui/Price';
import { resize, sanity } from '@/data/assets';
import { finalPrice } from '@/data/products';
import type { Product } from '@/data/types';
import { vatOf } from '@/lib/format';
import { useStore } from '@/lib/store';

/** Lens options verified on the live configurator (Tiffany 98000, 18 Dec 2026). */
const LENS_TYPES = [
  { id: 'single', title: 'Single Vision Lenses', sub: 'Recommended for prescriptions only', bullets: ['Targeted Vision Correction —near, intermediate, or distance', 'Crystal-Clear Clarity', 'All-Day Comfort'], from: 661.5, needsRx: true, img: sanity('03f5b8ff00336cd69792f4d65e371ca2391032f8-1920x1348.jpg', 'w=480&h=300&fit=crop&q=85&auto=format') },
  { id: 'computer', title: 'Computer Lenses', sub: 'No prescriptions required', bullets: ['Blue Light Filtering', 'Enhanced Visual Comfort', 'Relaxed vision while using digital devices'], from: 819, needsRx: false, img: sanity('c7e32fa2e70f5f81152955b3b650583969c72ed9-1920x1348.png', 'w=480&h=300&fit=crop&q=85&auto=format') },
  { id: 'frame', title: 'Frame Only', sub: 'No prescriptions required', bullets: ['Modern and trendy frames', 'Constructed from high-quality materials', 'Available in various shapes and colors'], from: 0, needsRx: false, img: sanity('011737903fc5175e7eeac0198d9d887d8ae3c7a7-1440x1011.png', 'w=480&h=300&fit=crop&q=85&auto=format') },
] as const;

const LENSES = [
  { id: 'economical', title: 'Economical', sub: 'Practical Lens Choice', recommended: true, features: ['For Clarity & Harmony', 'Perfect for everyday use', 'UV Protection', 'Reflection, Water & Smudge Resistance'], text: 'Lighter and safer than standard glass lenses, these lenses are a great choice for everyday wear. Their lightweight materials not only enhance comfort, but also offer impact resistance for an active lifestyle.', price: 661.5 },
  { id: 'computer', title: 'Computer', sub: 'Optimized for Screens', recommended: false, features: ['Blue Light Filtering', 'Perfect for long hours using digital devices', 'Eye Strain Relief', 'Improves focus and productivity'], text: 'Designed to be lighter and safer than standard glass lenses, these specialized lenses for computer use provide exceptional wearability, making them perfect for long hours in front of screens.', price: 819 },
];

type Step = 0 | 1 | 2;

export function LensConfigurator({ product, open, onClose }: { product: Product; open: boolean; onClose: () => void }) {
  const { user, openDrawer, addToCart, prescriptions } = useStore();
  const [step, setStep] = useState<Step>(0);
  const [type, setType] = useState<(typeof LENS_TYPES)[number] | null>(null);
  const [lens, setLens] = useState<(typeof LENSES)[number] | null>(null);
  const [rx, setRx] = useState<null | 'upload' | 'later' | 'saved'>(null);
  const [fileName, setFileName] = useState('');
  const [loading, setLoading] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setStep(0); setType(null); setLens(null); setRx(null); setFileName('');
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 600); // live shows an eye loader while lens data loads
    document.body.style.overflow = 'hidden';
    return () => { clearTimeout(t); document.body.style.overflow = ''; };
  }, [open]);

  if (!open) return null;

  const frame = finalPrice(product);
  const lensPrice = lens?.price ?? 0;
  const total = frame + lensPrice;

  const chooseType = (t: (typeof LENS_TYPES)[number]) => {
    setType(t);
    if (t.id === 'frame') { setLens(null); setStep(2); return; }
    if (t.id === 'computer') { setLens(LENSES[1]); setStep(2); return; }
    setStep(1);
  };
  const back = () => setStep((s) => (s === 2 && type?.id === 'single' ? 1 : 0) as Step);
  const canAdd = type?.id === 'frame' || type?.id === 'computer' || !!rx;
  const finish = () => {
    if (!type || !canAdd) return;
    addToCart({ sku: product.sku, qty: 1, lens: { type: type.title, lens: lens?.title, lensPrice, prescription: type.id === 'single' ? rx ?? 'later' : 'none' } });
    onClose();
  };

  return (
    <div className="lens-config" role="dialog" aria-modal="true" aria-label="Lens configurator">
      <header className="funnel-header">
        <Logo />
        <div className="stepper">
          {['Lens Type', 'Lens', 'Review'].map((l, i) => (
            <div key={l} className={`stepper__step ${i < step ? 'is-done' : i === step ? 'is-current' : ''}`}>{l}</div>
          ))}
        </div>
        <div className="funnel-header__right">
          <span className="help-pill"><Icon name="whatsapp" size={18} /> <span>Need help?<br /><b>Chat with us on Whatsapp</b></span></span>
          <button className="icon-btn" onClick={onClose} aria-label="Close lens configurator"><Icon name="close" size={20} /></button>
        </div>
      </header>

      <div className="lens-config__body">
        <aside className="lens-config__summary">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="lens-config__frame" src={resize(product.images[0], 768)} alt={product.name} />
          <dl className="summary-list">
            <div><dt>Model</dt><dd><Amount value={frame} /></dd></div>
            <div className="sub">{product.brand} {product.modelId}</div>
            {type && <><div><dt>Lens Type</dt></div><div className="sub">{type.title}</div></>}
            {lens && <><div><dt>Lens</dt><dd><Amount value={lens.price} /></dd></div><div className="sub">{lens.title}</div></>}
            <div className="total"><dt>Total</dt><dd><Amount value={total} /></dd></div>
            <div className="vat"><span>Include VAT</span><Amount value={vatOf(total)} /></div>
          </dl>
        </aside>

        <section className="lens-config__main">
          {loading ? (
            <Spinner />
          ) : step === 0 ? (
            <>
              {!user && (
                <div className="notice">
                  Please sign in or register to access your saved prescriptions for purchasing eyeglasses with power lenses.{' '}
                  <button className="link-underline fw-700" onClick={() => openDrawer('login')}>Sign in</button>
                </div>
              )}
              <h3 className="lens-config__heading">LENS TYPE</h3>
              <div className="lens-type-grid">
                {LENS_TYPES.map((t) => (
                  <div key={t.id} className={`lens-type ${type?.id === t.id ? 'is-active' : ''}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={t.img} alt="" />
                    <div className="lens-type__body">
                      <h4>{t.title}</h4>
                      <p className="fs-12 text-muted">{t.sub}</p>
                      <ul>{t.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
                      <div className="row-between mt-auto">
                        {t.from ? <span className="fs-13">From <Amount value={t.from} /></span> : <span />}
                        <button className="btn btn-primary btn-xs" onClick={() => chooseType(t)}>Select</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : step === 1 ? (
            <>
              <div className="lens-config__heading row-start">
                <button className="icon-btn" onClick={back} aria-label="Back"><Icon name="chevron-left" size={18} /></button>
                LENS <span className="chip">Powered By <b>&nbsp;essilor</b></span>
              </div>
              <p className="fs-12 mb-16"><b>Please Note:</b> If it&apos;s a new prescription or you currently don&apos;t have one, click Skip. (Bundle Page)</p>
              <div className="lens-list">
                {LENSES.map((l, i) => (
                  <div key={l.id} className={`lens-card ${lens?.id === l.id ? 'is-active' : ''}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={LENS_TYPES[i].img} alt="" />
                    <div className="lens-card__body">
                      {l.recommended && <span className="lens-card__tag">Recommended</span>}
                      <h4>{l.title}</h4>
                      <p className="fs-12 text-muted mb-12">{l.sub}</p>
                      <ul className="lens-card__features">{l.features.map((f) => <li key={f}><Icon name="check" size={12} /> {f}</li>)}</ul>
                      <p className={`fs-12 ${expanded === l.id ? '' : 'clamp-2'}`}>{l.text}</p>
                      <button className="link-underline fs-12 fw-700" onClick={() => setExpanded(expanded === l.id ? null : l.id)}>{expanded === l.id ? 'Read Less' : 'Read More'}</button>
                      <div className="row-end gap-12 mt-8">
                        <Amount value={l.price} className="fw-700" />
                        <button className="btn btn-primary btn-xs" onClick={() => { setLens(l); setStep(2); }}>Select</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="lens-config__heading row-start">
                <button className="icon-btn" onClick={back} aria-label="Back"><Icon name="chevron-left" size={18} /></button>
                Review
              </div>
              {type?.id === 'single' ? (
                <>
                  <p className="fs-12 mb-16"><b>Please note:</b> Not all options will be applicable, depending on your given prescription.</p>
                  <div className="rx-options">
                    {user && prescriptions.length > 0 && (
                      <button className={`rx-option ${rx === 'saved' ? 'is-active' : ''}`} onClick={() => setRx('saved')}>
                        <Icon name="check" /><span><b>Use a saved prescription</b><small>{prescriptions[0].name}</small></span>
                      </button>
                    )}
                    <label className={`rx-option ${rx === 'upload' ? 'is-active' : ''}`}>
                      <Icon name="camera" />
                      <span><b>Take or Upload Prescription Photo</b><small>{fileName || 'Taking a photo is avaiable for mobile only'}</small></span>
                      <input type="file" accept="image/*,.pdf" hidden onChange={(e) => { setFileName(e.target.files?.[0]?.name ?? ''); setRx('upload'); }} />
                    </label>
                    <button className={`rx-option ${rx === 'later' ? 'is-active' : ''}`} onClick={() => setRx('later')}>
                      <Icon name="send" /><span><b>Send it later</b><small>Send Prescription Later</small></span>
                    </button>
                  </div>
                  <p className="fs-12 text-muted mt-8">Uploaded files stay in your browser — nothing is sent. <span className="sim-badge">Simulated</span></p>
                </>
              ) : (
                <p className="fs-13 mb-16">No prescription required for {type?.title}.</p>
              )}
              <button className="btn btn-primary lens-config__cta" disabled={!canAdd} onClick={finish}>Add to cart and exit lens configurator</button>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
