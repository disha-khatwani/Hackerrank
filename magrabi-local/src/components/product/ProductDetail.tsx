'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Breadcrumb } from '@/components/ui/Accordion';
import { Drawer } from '@/components/ui/Drawer';
import { Dirham, Icon } from '@/components/ui/Icon';
import { Price } from '@/components/ui/Price';
import { resize } from '@/data/assets';
import { STORES } from '@/data/content';
import { PRODUCTS, finalPrice, getVariants } from '@/data/products';
import type { Product } from '@/data/types';
import { money } from '@/lib/format';
import { useStore } from '@/lib/store';
import { ContactLensForm } from './ContactLensForm';
import { Gallery } from './Gallery';
import { LensConfigurator } from './LensConfigurator';
import { ProductCarousel } from './ProductCarousel';

const CRUMB: Record<Product['category'], { label: string; href: string }> = {
  sunglasses: { label: 'Sunglasses', href: '/sunglasses' },
  eyeglasses: { label: 'Eyeglasses', href: '/eyeglasses' },
  'contact-lenses': { label: 'Contact Lenses', href: '/contact-lenses' },
  accessories: { label: 'Accessories', href: '/accessories' },
};

const TABS = ["Editor's Note", 'Product Details', 'Size & Fit', 'Shipping & Returns', 'Gift & Packaging'] as const;

export function ProductDetail({ product }: { product: Product }) {
  const { addToCart, toggleFavorite, isFavorite, hydrated, notify } = useStore();
  const variants = getVariants(product);
  const [fit, setFit] = useState(product.fits?.[0]?.name);
  const [showAllVariants, setShowAllVariants] = useState(false);
  const [tab, setTab] = useState<(typeof TABS)[number]>("Editor's Note");
  const [lensOpen, setLensOpen] = useState(false);
  const [storeOpen, setStoreOpen] = useState(false);
  const [sizeGuide, setSizeGuide] = useState(false);
  const fav = hydrated && isFavorite(product.sku);
  const isEye = product.category === 'eyeglasses';
  const isCL = product.category === 'contact-lenses';
  const visibleVariants = showAllVariants ? variants : variants.slice(0, 4);
  const related = PRODUCTS.filter((p) => p.category === product.category && p.modelId !== product.modelId).slice(0, 10).map((p) => p.sku);

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      notify('Link copied to clipboard');
    } catch {
      notify('Copy the link from the address bar');
    }
  };

  return (
    <div className="pdp">
      <div className="container">
        <Breadcrumb items={[CRUMB[product.category], { label: product.name }]} />
        <div className="pdp__grid">
          <Gallery key={product.sku} product={product} />

          <div className="pdp__info">
            <Link href={`/brands/${product.brandSlug}`}>
              <h1 className="pdp__brand">{product.brand}</h1>
            </Link>
            <div className="product-title">{product.name}</div>
            {!isCL ? (
              <div className="pdp__attrs">
                <Link href={`/c/${product.category}-all`} className="link gray">{product.material}</Link>
                <span className="text-muted mx-1">-</span>
                <Link href={`/c/${product.category}-all?shape=${product.shape}`} className="link gray">{product.shape}</Link>
              </div>
            ) : (
              <div className="pdp__attrs">
                <span className="link gray">{product.lens?.replacement}</span>
                <span className="text-muted mx-1">-</span>
                <span className="link gray">{product.lens?.material}</span>
              </div>
            )}

            <div className="pdp__price-block">
              <div className="row-start">
                <Price product={product} size="lg" from={isCL} />
                {isEye && <span className="fs-13 text-muted">excl.lenses</span>}
              </div>
              <div className="fs-13 text-muted mt-4">(Incl VAT)</div>
              <div className="fs-13 text-muted mt-8 tabby-line">
                Interest-free instalments available <b className="text-black"><Dirham /> {money(finalPrice(product) / 4)} / month</b>
                <span className="tabby-chip">tabby</span>
              </div>
            </div>

            <div className="pdp__chips">
              {isEye && <span className="chip"><Icon name="info" size={14} /> Customized Eyeglasses Cannot Be Exchanged Or Returned.</span>}
              {isCL && <span className="chip"><Icon name="info" size={14} /> Non-Returnable &amp; Non-Exchangeable</span>}
              <button className="chip" onClick={() => setStoreOpen(true)}><Icon name="store" size={14} /> Click &amp; Collect</button>
            </div>

            {!isCL && variants.length > 1 && (
              <div className="pdp__section">
                <div className="fs-13"><b>{variants.length} Colors:</b> <span className="text-muted">{product.colorName}</span></div>
                <div className="variant-grid">
                  {visibleVariants.map((v) => (
                    <Link key={v.sku} href={`/p/${v.sku}`} className={`variant-item ${v.sku === product.sku ? 'is-active' : ''}`} aria-label={v.colorName} scroll={false}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={resize(v.images[0], 256)} alt="" />
                    </Link>
                  ))}
                  {!showAllVariants && variants.length > 4 && (
                    <button className="variant-item variant-item--more" onClick={() => setShowAllVariants(true)}>+{variants.length - 4}</button>
                  )}
                </div>
              </div>
            )}
            {!isCL && variants.length === 1 && (
              <div className="pdp__section fs-13"><b>Color:</b> <span className="text-muted">{product.colorName}</span></div>
            )}

            {product.fits && (
              <div className="pdp__section">
                <div className="fs-13 fw-700">Select Fit:</div>
                <div className="fit-options">
                  {product.fits.map((f) => (
                    <button key={f.name} className={`fit-option ${fit === f.name ? 'is-active' : ''}`} onClick={() => setFit(f.name)}>
                      <span className="title">{f.name}</span>
                      <span className="subtitle">{f.size}</span>
                    </button>
                  ))}
                </div>
                <button className="link fs-13 fw-700 link-underline mt-16" onClick={() => setSizeGuide(true)}>Size Guide</button>
              </div>
            )}

            {isCL ? (
              <ContactLensForm product={product} />
            ) : (
              <>
                {isEye && (
                  <div className="pdp__eye-test fs-13">
                    Don&apos;t know your prescription? <Link href="/book-eyetest" className="link-underline fw-700">Book an Eye Test</Link>
                  </div>
                )}
                <div className="pdp__actions">
                  {isEye ? (
                    <button className="btn btn-primary" onClick={() => setLensOpen(true)}>Select Lenses and Purchase</button>
                  ) : (
                    <button className="btn btn-primary" onClick={() => addToCart({ sku: product.sku, qty: 1 })}>Add to Cart</button>
                  )}
                  <button className={`btn-round ${fav ? 'is-active' : ''}`} onClick={() => toggleFavorite(product.sku)} aria-label="Add to favorites" aria-pressed={fav}>
                    <Icon name="heart" size={20} />
                  </button>
                  <button className="btn-round" onClick={share} aria-label="Share"><Icon name="share" size={20} /></button>
                </div>
              </>
            )}

            <div className="pdp__perks">
              <Link href="/shipping-and-delivery" className="item"><Icon name="truck" size={22} /> <span>Free shipping on all orders</span></Link>
              <Link href="/faqs" className="item"><Icon name="gift" size={22} /> <span>Gift wrapping and customization</span></Link>
            </div>
            <div className="pdp__help fs-13">
              <span className="fw-700">Need Help?</span>
              <Link href="/contact-us" className="link gray">Feel free to get in touch with us via WhatsApp</Link>
            </div>
          </div>
        </div>

        <div className="pdp__tabs">
          <div className="nav-pills" role="tablist">
            {TABS.map((t) => (
              <button key={t} role="tab" aria-selected={tab === t} className={`nav-pill ${tab === t ? 'is-active' : ''}`} onClick={() => setTab(t)}>{t}</button>
            ))}
          </div>
          <div className="pdp__tab-panel">
            {tab === "Editor's Note" && <p className="text">{product.description}</p>}
            {tab === 'Product Details' && (
              <dl className="spec-list">
                <dt>Brand</dt><dd>{product.brand}</dd>
                <dt>Model</dt><dd>{product.modelId}</dd>
                <dt>SKU</dt><dd>{product.sku}</dd>
                {!isCL && <><dt>Frame Material</dt><dd>{product.material}</dd><dt>Shape</dt><dd>{product.shape}</dd><dt>Color</dt><dd>{product.colorName}</dd><dt>Gender</dt><dd>{product.gender}</dd></>}
                {isCL && <><dt>Replacement</dt><dd>{product.lens?.replacement}</dd><dt>Material</dt><dd>{product.lens?.material}</dd><dt>Lenses per box</dt><dd>{product.lens?.lensesPerBox}</dd></>}
              </dl>
            )}
            {tab === 'Size & Fit' && <p className="text">{product.fits ? product.fits.map((f) => `${f.name}: ${f.size}`).join(' · ') : 'One size.'} Lens width, bridge and temple dimensions are shown on the inside of the temple.</p>}
            {tab === 'Shipping & Returns' && <p className="text">Free shipping on all orders. Order before 12:00 PM for Same-Day Delivery*. {isEye ? 'Customized eyeglasses cannot be exchanged or returned.' : isCL ? 'Contact lenses are non-returnable and non-exchangeable.' : 'See Returns and Refunds for eligibility.'}</p>}
            {tab === 'Gift & Packaging' && <p className="text">Every order arrives in MAGRABi packaging. Gift wrapping and a personalised message can be added at checkout.</p>}
          </div>
        </div>
      </div>

      <ProductCarousel title="You May Also Like" skus={related} />

      {isEye && <LensConfigurator product={product} open={lensOpen} onClose={() => setLensOpen(false)} />}

      <Drawer open={storeOpen} onClose={() => setStoreOpen(false)} title={<span className="offcanvas__heading">Find in Store</span>}>
        <p className="fs-13 text-muted mb-16">Availability of {product.brand} {product.name} ({product.colorName}). <span className="sim-badge">Simulated stock</span></p>
        <ul className="store-avail">
          {STORES.map((s, i) => {
            const inStock = (Number(product.sku.slice(-2)) + i) % 3 !== 0;
            return (
              <li key={s.id}>
                <div>
                  <div className="fw-700">{s.name}</div>
                  <div className="fs-13 text-muted">{s.city}</div>
                </div>
                <span className={`stock ${inStock ? 'in' : 'out'}`}>{inStock ? 'In Stock' : 'Out of Stock'}</span>
              </li>
            );
          })}
        </ul>
        <Link className="btn btn-outline w-100 mt-16" href="/find-store">View all stores</Link>
      </Drawer>

      <Drawer open={sizeGuide} onClose={() => setSizeGuide(false)} title={<span className="offcanvas__heading">Size Guide</span>}>
        <p className="mb-16">Find your frame size on the inside of the temple arm of a pair you already own: lens width – bridge – temple length (e.g. 52□18 145).</p>
        <table className="table">
          <thead><tr><th>Fit</th><th>Lens width</th></tr></thead>
          <tbody>
            <tr><td>Narrow</td><td>55mm and below</td></tr>
            <tr><td>Standard</td><td>51mm – 54mm</td></tr>
            <tr><td>Wide</td><td>56mm and above</td></tr>
          </tbody>
        </table>
      </Drawer>
    </div>
  );
}
