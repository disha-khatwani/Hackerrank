'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { CartSummary } from '@/components/cart/CartSummary';
import { Logo } from '@/components/layout/Header';
import { SimBadge, Spinner } from '@/components/ui/Accordion';
import { Icon } from '@/components/ui/Icon';
import { Amount } from '@/components/ui/Price';
import { resize } from '@/data/assets';
import { STORES } from '@/data/content';
import { getProduct } from '@/data/products';
import { useStore } from '@/lib/store';

/**
 * SIMULATED checkout. The live checkout was not exercised (no real orders were placed).
 * No card numbers are accepted — payment methods are selectable labels only.
 */
const STEPS = ['Delivery', 'Payment', 'Review'];
const PAYMENTS = [
  { id: 'card', label: 'Credit / Debit Card', note: 'Card entry is disabled in the local replica.' },
  { id: 'applepay', label: 'Apple Pay', note: 'Not connected in the local replica.' },
  { id: 'tabby', label: 'tabby — Pay in 4 interest-free', note: 'Not connected in the local replica.' },
  { id: 'cod', label: 'Cash on Delivery', note: 'Pay when your order arrives.' },
];

export default function CheckoutPage() {
  const { hydrated, cart, user, openDrawer, addresses, saveAddress, placeOrder, cartTotal, lineTotal } = useStore();
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [mode, setMode] = useState<'home' | 'collect'>('home');
  const [store, setStore] = useState(STORES[0].id);
  const [addrId, setAddrId] = useState<string | null>(null);
  const [payment, setPayment] = useState('cod');
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!addrId && addresses.length) setAddrId((addresses.find((a) => a.isDefault) ?? addresses[0]).id);
  }, [addresses, addrId]);

  if (!hydrated) return <Spinner />;
  if (cart.length === 0)
    return (
      <>
        <CheckoutHeader step={0} />
        <div className="empty-state">
          <h3>Your Cart is Empty!</h3>
          <p>Start shopping and fill your cart with your favorite items.</p>
          <Link className="btn btn-primary" href="/">Continue Shopping</Link>
        </div>
      </>
    );

  /** Saves the address form; returns the new id, or null if the form is invalid. */
  const commitForm = (form: HTMLFormElement): string | null => {
    const f = new FormData(form);
    const req = ['name', 'line1', 'city', 'phone'];
    if (req.some((k) => !String(f.get(k) || '').trim())) {
      setError('Please complete all required fields.');
      return null;
    }
    setError('');
    const id = saveAddress({ label: 'Home', name: String(f.get('name')), line1: String(f.get('line1')), city: String(f.get('city')), phone: String(f.get('phone')) });
    setAddrId(id);
    form.reset();
    return id;
  };

  const addAddress = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    commitForm(e.currentTarget);
  };

  const continueDelivery = () => {
    if (mode === 'home') {
      const form = document.getElementById('checkout-address') as HTMLFormElement | null;
      const typed = form && ['name', 'phone', 'line1'].some((k) => String(new FormData(form).get(k) || '').trim());
      // A filled-in form counts as the delivery address, as on most checkouts
      if (typed && !commitForm(form)) return;
      if (!typed && !addrId) return setError('Please add or select a delivery address.');
    }
    setError('');
    setStep(1);
  };

  const place = () => {
    setPlacing(true);
    setTimeout(() => {
      const a = addresses.find((x) => x.id === addrId);
      const order = placeOrder({
        delivery: mode,
        store: mode === 'collect' ? STORES.find((s) => s.id === store)?.name : undefined,
        address: mode === 'home' && a ? `${a.name}, ${a.line1}, ${a.city}` : undefined,
        payment: PAYMENTS.find((p) => p.id === payment)!.label,
      });
      router.push(user ? `/my-account/orders/${order.id}?placed=1` : `/track-order?id=${order.id}&placed=1`);
    }, 1200);
  };

  return (
    <>
      <CheckoutHeader step={step} />
      <div className="container checkout">
        <div className="checkout__main">
          {!user && (
            <div className="notice mb-24">
              Have an account? <button className="link-underline fw-700" onClick={() => openDrawer('login')}>Sign in</button> for faster checkout, or continue as a guest.
            </div>
          )}

          {step === 0 && (
            <section>
              <h2 className="checkout__h">Delivery Method</h2>
              <div className="option-cards">
                <button className={`option-card ${mode === 'home' ? 'is-active' : ''}`} onClick={() => setMode('home')}>
                  <Icon name="truck" /> <span><b>Home Delivery</b><small>Free · Same-day if ordered before 12:00 PM*</small></span>
                </button>
                <button className={`option-card ${mode === 'collect' ? 'is-active' : ''}`} onClick={() => setMode('collect')}>
                  <Icon name="store" /> <span><b>Click &amp; Collect</b><small>Collect from a MAGRABi store</small></span>
                </button>
              </div>

              {mode === 'home' ? (
                <>
                  <h2 className="checkout__h mt-40">Delivery Address</h2>
                  {addresses.map((a) => (
                    <label key={a.id} className={`address-card ${addrId === a.id ? 'is-active' : ''}`}>
                      <input type="radio" name="addr" checked={addrId === a.id} onChange={() => setAddrId(a.id)} />
                      <span><b>{a.name}</b><br />{a.line1}, {a.city}<br />{a.phone}</span>
                    </label>
                  ))}
                  <form id="checkout-address" className="address-form" onSubmit={addAddress}>
                    <h3 className="fs-13 fw-700 mb-12">{addresses.length ? 'Add a new address' : 'Enter your address'} <SimBadge>Use dummy data</SimBadge></h3>
                    <div className="grid-2">
                      <label className="field"><span>Full name *</span><input name="name" autoComplete="off" /></label>
                      <label className="field"><span>Mobile number *</span><input name="phone" autoComplete="off" placeholder="+971 5X XXX XXXX" /></label>
                    </div>
                    <label className="field"><span>Address *</span><input name="line1" autoComplete="off" placeholder="Building, street, area" /></label>
                    <label className="field"><span>City *</span><select name="city" defaultValue="Dubai"><option>Dubai</option><option>Abu Dhabi</option><option>Sharjah</option><option>Al Ain</option><option>Ajman</option></select></label>
                    <button className="btn btn-outline btn-sm" type="submit">Save Address</button>
                  </form>
                </>
              ) : (
                <>
                  <h2 className="checkout__h mt-40">Select Store</h2>
                  <div className="store-select">
                    {STORES.map((s) => (
                      <label key={s.id} className={`address-card ${store === s.id ? 'is-active' : ''}`}>
                        <input type="radio" name="store" checked={store === s.id} onChange={() => setStore(s.id)} />
                        <span><b>{s.name}</b><br /><span className="text-muted fs-13">{s.address}</span></span>
                      </label>
                    ))}
                  </div>
                </>
              )}
              {error && <p className="form-error mt-16">{error}</p>}
              <button className="btn btn-primary checkout__next" onClick={continueDelivery}>Continue to Payment</button>
            </section>
          )}

          {step === 1 && (
            <section>
              <h2 className="checkout__h">Payment Method</h2>
              {PAYMENTS.map((p) => (
                <label key={p.id} className={`address-card ${payment === p.id ? 'is-active' : ''}`}>
                  <input type="radio" name="pay" checked={payment === p.id} onChange={() => setPayment(p.id)} disabled={p.id !== 'cod'} />
                  <span><b>{p.label}</b><br /><span className="text-muted fs-13">{p.note}</span></span>
                </label>
              ))}
              <p className="sim-note"><SimBadge /> Payments are never processed. Only “Cash on Delivery” can be selected so that no payment details are ever entered.</p>
              <div className="row-start mt-24">
                <button className="btn btn-outline" onClick={() => setStep(0)}>Back</button>
                <button className="btn btn-primary" onClick={() => setStep(2)}>Review Order</button>
              </div>
            </section>
          )}

          {step === 2 && (
            <section>
              <h2 className="checkout__h">Review Your Order</h2>
              <ul className="review-lines">
                {cart.map((l) => {
                  const p = getProduct(l.sku)!;
                  return (
                    <li key={l.id}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={resize(p.images[0], 256)} alt="" />
                      <span><b>{p.brand}</b> {p.name}<br /><span className="text-muted fs-13">Qty {l.qty}{l.lens ? ` · ${l.lens.type}` : ''}{l.power ? ` · Power ${l.power.right}` : ''}</span></span>
                      <Amount value={lineTotal(l)} className="fw-700" />
                    </li>
                  );
                })}
              </ul>
              <dl className="review-meta">
                <dt>Delivery</dt><dd>{mode === 'home' ? addresses.find((a) => a.id === addrId)?.line1 : `Click & Collect — ${STORES.find((s) => s.id === store)?.name}`}</dd>
                <dt>Payment</dt><dd>{PAYMENTS.find((p) => p.id === payment)?.label}</dd>
              </dl>
              <div className="row-start mt-24">
                <button className="btn btn-outline" onClick={() => setStep(1)}>Back</button>
                <button className="btn btn-primary" onClick={place} disabled={placing}>{placing ? 'Placing order…' : <>Place Order · <Amount value={cartTotal} /></>}</button>
              </div>
            </section>
          )}
        </div>
        <CartSummary />
      </div>
    </>
  );
}

function CheckoutHeader({ step }: { step: number }) {
  return (
    <header className="funnel-header">
      <Logo />
      <div className="stepper">
        {STEPS.map((s, i) => (
          <div key={s} className={`stepper__step ${i < step ? 'is-done' : i === step ? 'is-current' : ''}`}>{s}</div>
        ))}
      </div>
      <div className="funnel-header__right">
        <span className="fs-12 text-muted row-start"><Icon name="check" size={14} /> Secure Checkout</span>
        <Link className="icon-btn" href="/cart" aria-label="Back to cart"><Icon name="close" size={20} /></Link>
      </div>
    </header>
  );
}
