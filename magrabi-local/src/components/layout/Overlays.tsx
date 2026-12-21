'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Drawer, Modal } from '@/components/ui/Drawer';
import { Icon } from '@/components/ui/Icon';
import { Amount, Price } from '@/components/ui/Price';
import { SimBadge } from '@/components/ui/Accordion';
import { LOGO, PROMO_BANNERS, resize } from '@/data/assets';
import { getProduct, PRODUCTS } from '@/data/products';
import { useStore } from '@/lib/store';
import { searchProducts } from '@/lib/search';

/* ----------------------------------------------------------------- Search */
const TRENDING = ['Ray-Ban', 'PRADA', 'Aviator', 'Contact lenses', 'MIU MIU', 'Kids'];

export function SearchOverlay() {
  const { drawer, openDrawer } = useStore();
  const [q, setQ] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const open = drawer === 'search';
  useEffect(() => {
    if (open) setTimeout(() => input.current?.focus(), 50);
  }, [open]);
  const results = useMemo(() => (q.trim().length > 1 ? searchProducts(q).slice(0, 8) : []), [q]);
  const close = () => openDrawer(null);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!q.trim()) return;
    close();
    router.push(`/search?q=${encodeURIComponent(q.trim())}`);
  };
  if (!open) return null;
  return (
    <div className="search-overlay" role="dialog" aria-modal="true">
      <div className="search-overlay__backdrop" onClick={close} />
      <div className="search-overlay__panel">
        <form className="search-overlay__bar" onSubmit={submit}>
          <Icon name="search" />
          <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search for products, brands and more" aria-label="Search" />
          {q && (
            <button type="button" className="link" onClick={() => setQ('')}>
              Clear
            </button>
          )}
          <button type="button" className="icon-btn" onClick={close} aria-label="Close search">
            <Icon name="close" size={20} />
          </button>
        </form>
        <div className="search-overlay__content">
          {results.length === 0 ? (
            <div className="search-overlay__suggest">
              <h5 className="title">{q.trim().length > 1 ? `No results for “${q}”` : 'Trending Searches'}</h5>
              <div className="chips">
                {TRENDING.map((t) => (
                  <button key={t} className="chip" onClick={() => setQ(t)}>
                    {t}
                  </button>
                ))}
              </div>
              <h5 className="title mt-24">Popular Products</h5>
              <div className="search-results">
                {PRODUCTS.filter((p) => p.badge === 'Bestseller').slice(0, 4).map((p) => (
                  <SearchHit key={p.sku} sku={p.sku} onClick={close} />
                ))}
              </div>
            </div>
          ) : (
            <>
              <h5 className="title">Products</h5>
              <div className="search-results">
                {results.map((p) => (
                  <SearchHit key={p.sku} sku={p.sku} onClick={close} />
                ))}
              </div>
              <button className="btn btn-outline mt-24" onClick={submit}>
                View all results
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function SearchHit({ sku, onClick }: { sku: string; onClick: () => void }) {
  const p = getProduct(sku)!;
  return (
    <Link href={`/p/${p.sku}`} className="search-hit" onClick={onClick}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={resize(p.images[0], 256)} alt="" />
      <div>
        <div className="product-brand">{p.brand}</div>
        <div className="product-name">{p.name}</div>
        <Price product={p} />
      </div>
    </Link>
  );
}

/* ------------------------------------------------------------------ Login */
export function LoginDrawer() {
  const { drawer, openDrawer, signIn } = useStore();
  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [mode, setMode] = useState<'email' | 'mobile'>('email');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');

  const onLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const id = String(f.get('id') || '').trim();
    if (!id || !String(f.get('pw') || '')) return setError('Please fill in all required fields.');
    if (mode === 'email' && !/^\S+@\S+\.\S+$/.test(id)) return setError('Please enter a valid e-mail address.');
    setError('');
    // SIMULATED: the password is discarded immediately; nothing leaves the browser.
    signIn(mode === 'email' ? id : `${id.replace(/\D/g, '')}@mobile.local`);
  };
  const onRegister = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const email = String(f.get('email') || '');
    if (!f.get('first') || !/^\S+@\S+\.\S+$/.test(email) || !f.get('pw')) return setError('Please fill in all required fields.');
    setError('');
    signIn(email, { firstName: String(f.get('first')), lastName: String(f.get('last') || '') });
  };

  return (
    <Drawer
      open={drawer === 'login'}
      onClose={() => openDrawer(null)}
      className="login-panel"
      title={
        <div className="tabs-underline">
          <button className={tab === 'login' ? 'is-active' : ''} onClick={() => setTab('login')}>Login</button>
          <button className={tab === 'register' ? 'is-active' : ''} onClick={() => setTab('register')}>Register</button>
        </div>
      }
    >
      <p className="fw-600 mb-12">{tab === 'login' ? 'Log in with:' : 'Register with:'}</p>
      <div className="social-row">
        <button className="btn-social" type="button" onClick={() => signIn('google.user@example.com')} aria-label="Continue with Google (simulated)">
          <svg width="20" height="20" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>
        </button>
        <button className="btn-social" type="button" onClick={() => signIn('apple.user@example.com')} aria-label="Continue with Apple (simulated)">
          <svg width="18" height="20" viewBox="0 0 17 20" fill="currentColor"><path d="M14.1 10.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.3-.9C3.700 4.800 2.100 5.800 1.200 7.300c-1.800 3.100-.5 7.700 1.300 10.300.9 1.200 1.900 2.600 3.200 2.600 1.300-.1 1.800-.8 3.300-.8 1.600 0 2 .8 3.400.8 1.400 0 2.300-1.300 3.100-2.500 1-1.400 1.400-2.800 1.400-2.900 0 0-2.700-1-2.800-4.200zM11.600 3c.7-.9 1.200-2 1-3.200-1 0-2.200.7-2.900 1.500-.6.700-1.200 1.900-1 3.100 1.100.1 2.200-.6 2.900-1.400z"/></svg>
        </button>
      </div>
      <p className="fw-600 mt-24 mb-12">{tab === 'login' ? 'Or log in using your credentials:' : 'Or register using your e-mail:'}</p>
      {tab === 'login' ? (
        <form onSubmit={onLogin} noValidate>
          <div className="pill-toggle mb-16">
            <button type="button" className={mode === 'email' ? 'is-active' : ''} onClick={() => setMode('email')}>E-mail</button>
            <button type="button" className={mode === 'mobile' ? 'is-active' : ''} onClick={() => setMode('mobile')}>Mobile number</button>
          </div>
          <label className="field">
            <span>{mode === 'email' ? 'E-mail' : 'Mobile number'} *</span>
            <input name="id" type={mode === 'email' ? 'email' : 'tel'} placeholder={mode === 'email' ? 'Enter your e-mail' : '+971 5X XXX XXXX'} autoComplete="off" />
          </label>
          <label className="field">
            <span>Password *</span>
            <div className="field__with-icon">
              <input name="pw" type={showPw ? 'text' : 'password'} placeholder="Enter your password" autoComplete="off" />
              <button type="button" className="icon-btn" onClick={() => setShowPw((v) => !v)} aria-label="Show password">
                <Icon name="eye" size={18} />
              </button>
            </div>
          </label>
          <div className="row-between mb-16">
            <label className="check"><input type="checkbox" /> Remember me</label>
            <button type="button" className="link-underline fs-13">Forgot your password?</button>
          </div>
          {error && <p className="form-error">{error}</p>}
          <button className="btn btn-primary w-100" type="submit">Login</button>
        </form>
      ) : (
        <form onSubmit={onRegister} noValidate>
          <div className="grid-2">
            <label className="field"><span>First name *</span><input name="first" /></label>
            <label className="field"><span>Last name</span><input name="last" /></label>
          </div>
          <label className="field"><span>E-mail *</span><input name="email" type="email" autoComplete="off" /></label>
          <label className="field"><span>Password *</span><input name="pw" type="password" autoComplete="new-password" /></label>
          <label className="check mb-16"><input type="checkbox" /> Subscribe to newsletter</label>
          {error && <p className="form-error">{error}</p>}
          <button className="btn btn-primary w-100" type="submit">Register</button>
        </form>
      )}
      <p className="sim-note"><SimBadge /> Local demo only — any e-mail works and passwords are never stored or sent.</p>
    </Drawer>
  );
}

/* -------------------------------------------------------------- Mini cart */
export function MiniCart() {
  const { drawer, openDrawer, cart, cartTotal, removeLine, updateQty, lineTotal } = useStore();
  const close = () => openDrawer(null);
  return (
    <Drawer
      open={drawer === 'cart'}
      onClose={close}
      title={<span className="offcanvas__heading">My Cart ({cart.reduce((n, l) => n + l.qty, 0)})</span>}
      footer={
        cart.length > 0 && (
          <>
            <div className="row-between mb-16">
              <span className="fw-700">Subtotal</span>
              <Amount value={cartTotal} className="fw-700" />
            </div>
            <Link className="btn btn-primary w-100 mb-8" href="/checkout" onClick={close}>Checkout</Link>
            <Link className="btn btn-outline w-100" href="/cart" onClick={close}>View Cart</Link>
          </>
        )
      }
    >
      {cart.length === 0 ? (
        <div className="empty-state">
          <h3>Your Cart is Empty!</h3>
          <p>Start shopping and fill your cart with your favorite items.</p>
          <Link className="btn btn-primary" href="/" onClick={close}>Continue Shopping</Link>
        </div>
      ) : (
        <ul className="mini-cart">
          {cart.map((l) => {
            const p = getProduct(l.sku);
            if (!p) return null;
            return (
              <li key={l.id} className="mini-cart__line">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={resize(p.images[0], 256)} alt="" />
                <div className="mini-cart__info">
                  <div className="product-brand">{p.brand}</div>
                  <div className="product-name">{p.name}</div>
                  <div className="text-muted fs-13">{p.colorName}</div>
                  {l.lens && <div className="text-muted fs-13">{l.lens.type}{l.lens.lens ? ` · ${l.lens.lens}` : ''}</div>}
                  {l.power && <div className="text-muted fs-13">Power: {l.power.right}{l.power.left ? ` / ${l.power.left}` : ''}</div>}
                  <div className="row-between mt-8">
                    <div className="qty">
                      <button onClick={() => updateQty(l.id, l.qty - 1)} aria-label="Decrease"><Icon name="minus" size={14} /></button>
                      <span>{l.qty}</span>
                      <button onClick={() => updateQty(l.id, l.qty + 1)} aria-label="Increase"><Icon name="plus" size={14} /></button>
                    </div>
                    <Amount value={lineTotal(l)} className="fw-600" />
                  </div>
                  <button className="link-underline fs-13 mt-8" onClick={() => removeLine(l.id)}>Remove</button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </Drawer>
  );
}

/* ---------------------------------------------- Country & language modal */
export function LocaleModal() {
  const { hydrated, locale, setLocale } = useStore();
  const [country, setCountry] = useState(locale.country);
  const [language, setLanguage] = useState(locale.language);
  useEffect(() => {
    setCountry(locale.country);
    setLanguage(locale.language);
  }, [locale.country, locale.language]);
  const open = hydrated && !locale.chosen;
  return (
    <Modal open={open} onClose={() => setLocale({ chosen: true })} className="locale-modal">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="locale-modal__img" src={PROMO_BANNERS.localeModal} alt="" />
      <div className="locale-modal__body">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={LOGO} alt="MAGRABi" width={128} height={27} />
        <h4>Select your Preferred Language &amp; Location</h4>
        <label className="select">
          <span className="flag">🇦🇪</span>
          <select value={country} onChange={(e) => setCountry(e.target.value)} aria-label="Country">
            <option value="UAE">United Arab Emirates</option>
            <option value="KSA">Saudi Arabia (not replicated)</option>
          </select>
          <Icon name="chevron-down" size={14} />
        </label>
        <label className="select">
          <select value={language} onChange={(e) => setLanguage(e.target.value)} aria-label="Language">
            <option>English</option>
            <option value="العربية">العربية (not replicated)</option>
          </select>
          <Icon name="chevron-down" size={14} />
        </label>
        <button className="btn btn-primary w-100" onClick={() => setLocale({ country, language, chosen: true })}>Shop Now</button>
      </div>
    </Modal>
  );
}

/* --------------------------------------------------------- Cookie banner */
export function CookieConsent() {
  const { hydrated, cookies, setCookies, locale } = useStore();
  // Not observed on the live ae-en site during inspection — kept minimal and clearly labelled.
  if (!hydrated || cookies || !locale.chosen) return null;
  return (
    <div className="cookie-banner" role="region" aria-label="Cookie consent">
      <p>
        We use cookies to improve your experience. <Link href="/privacy-policy" className="link-underline">Privacy Policy</Link> <SimBadge>Replica only</SimBadge>
      </p>
      <div className="cookie-banner__actions">
        <button className="btn btn-outline btn-sm" onClick={() => setCookies('rejected')}>Reject non-essential</button>
        <button className="btn btn-primary btn-sm" onClick={() => setCookies('accepted')}>Accept</button>
      </div>
    </div>
  );
}

/* ---------------------------------------------------- Toast + chat button */
export function Toast() {
  const { toast } = useStore();
  return (
    <div className={`toast ${toast ? 'is-visible' : ''}`} role="status" aria-live="polite">
      <Icon name="check" size={16} stroke={2.2} /> {toast}
    </div>
  );
}

export function ChatLauncher() {
  const { notify } = useStore();
  return (
    <button className="chat-launcher" aria-label="Chat with us" onClick={() => notify('Chat is not available in the local replica')}>
      <span>M</span>
    </button>
  );
}
