'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense, useMemo, useState } from 'react';
import { Logo } from '@/components/layout/Header';
import { SimBadge } from '@/components/ui/Accordion';
import { Dirham, Icon } from '@/components/ui/Icon';
import { EYE_TEST_TYPES, STORES } from '@/data/content';
import { useStore, type Appointment } from '@/lib/store';

/** Step 1 (Test Type) verified on live; Store / Date & Time / My Info steps are [I] and simulated. */
const STEPS = ['Test Type', 'Store', 'Date & Time', 'My Info'];
const SLOTS = ['10:00', '10:30', '11:00', '11:30', '12:00', '13:00', '14:00', '15:30', '16:00', '17:00', '18:30', '19:00', '20:00', '21:00'];

function Booking() {
  const params = useSearchParams();
  const { user, bookAppointment } = useStore();
  const [step, setStep] = useState(0);
  const [type, setType] = useState<(typeof EYE_TEST_TYPES)[number] | null>(null);
  const [store, setStore] = useState<string | null>(params.get('store'));
  const [date, setDate] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [done, setDone] = useState<Appointment | null>(null);
  const [error, setError] = useState('');

  const days = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() + i);
        return d;
      }),
    [],
  );
  // Deterministic "booked" slots so availability looks realistic
  const taken = (t: string) => date && (t.charCodeAt(1) + Number(date.slice(-2))) % 4 === 0;

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get('name') || '').trim();
    if (!name || !String(f.get('phone') || '').trim()) return setError('Please complete all required fields.');
    setDone(bookAppointment({ type: type!.title, store: STORES.find((s) => s.id === store)!.name, date: new Date(date!).toLocaleDateString('en-GB', { weekday: 'short', day: '2-digit', month: 'short' }), time: time!, name }));
  };

  return (
    <>
      <header className="funnel-header">
        <Logo />
        <div className="stepper">
          {STEPS.map((s, i) => (
            <div key={s} className={`stepper__step ${done || i < step ? 'is-done' : i === step ? 'is-current' : ''}`}>{s}</div>
          ))}
        </div>
        <div className="funnel-header__right">
          <Link href="/" className="icon-btn" aria-label="Close"><Icon name="close" size={20} /></Link>
        </div>
      </header>

      <div className="booking">
        <aside className="booking__side">
          <h1 className="funnel-title mb-16">Book An Eye Test</h1>
          {step > 0 && !done && <button className="link-underline fs-13 mb-16" onClick={() => setStep(step - 1)}>← Back</button>}
          {type && <div className="booking__summary"><b>{type.title}</b>{store && <span>{STORES.find((s) => s.id === store)?.name}</span>}{date && time && <span>{new Date(date).toDateString()} · {time}</span>}</div>}
          {done ? null : step === 0 ? (
            <ul className="booking__list">
              {EYE_TEST_TYPES.map((t) => (
                <li key={t.id}>
                  <button className={`booking__option ${type?.id === t.id ? 'is-active' : ''}`} onClick={() => { setType(t); setStep(store ? 2 : 1); }}>
                    <span>
                      <b>{t.title} {t.price > 0 && <span className="text-sale fs-12"><Dirham /> {t.price}</span>}</b>
                      <small>{t.subtitle}</small>
                    </span>
                    <Icon name="chevron-right" size={16} />
                  </button>
                </li>
              ))}
            </ul>
          ) : step === 1 ? (
            <ul className="booking__list">
              {STORES.filter((s) => s.services.includes('Eye Test')).map((s) => (
                <li key={s.id}>
                  <button className={`booking__option ${store === s.id ? 'is-active' : ''}`} onClick={() => { setStore(s.id); setStep(2); }}>
                    <span><b>{s.name}</b><small>{s.address}</small></span>
                    <Icon name="chevron-right" size={16} />
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </aside>

        <section className="booking__main">
          {done ? (
            <div className="empty-state compact">
              <Icon name="check" size={40} stroke={2} />
              <h3>Your appointment is booked!</h3>
              <p>{done.type} at {done.store}<br />{done.date} · {done.time}<br />Reference #{done.id}</p>
              <p className="fs-12"><SimBadge /> Simulated — no booking was made with a real store.</p>
              <div className="row-start">
                <Link className="btn btn-primary" href={user ? '/my-account/appointments' : '/'}>{user ? 'View My Appointments' : 'Back to Home'}</Link>
              </div>
            </div>
          ) : step === 2 ? (
            <>
              <h2 className="checkout__h">Select Date &amp; Time</h2>
              <div className="date-strip">
                {days.map((d) => {
                  const iso = d.toISOString().slice(0, 10);
                  return (
                    <button key={iso} className={`date-chip ${date === iso ? 'is-active' : ''}`} onClick={() => { setDate(iso); setTime(null); }}>
                      <small>{d.toLocaleDateString('en-GB', { weekday: 'short' })}</small>
                      <b>{d.getDate()}</b>
                      <small>{d.toLocaleDateString('en-GB', { month: 'short' })}</small>
                    </button>
                  );
                })}
              </div>
              {date && (
                <div className="slot-grid">
                  {SLOTS.map((t) => (
                    <button key={t} disabled={!!taken(t)} className={`slot ${time === t ? 'is-active' : ''}`} onClick={() => setTime(t)}>{t}</button>
                  ))}
                </div>
              )}
              <button className="btn btn-primary mt-24" disabled={!date || !time} onClick={() => setStep(3)}>Continue</button>
            </>
          ) : step === 3 ? (
            <form className="account-form" onSubmit={submit}>
              <h2 className="checkout__h">My Info</h2>
              <p className="fs-12 text-muted mb-16"><SimBadge /> Use dummy data — nothing is sent anywhere.</p>
              <div className="grid-2">
                <label className="field"><span>Full name *</span><input name="name" defaultValue={user ? `${user.firstName} ${user.lastName}`.trim() : ''} autoComplete="off" /></label>
                <label className="field"><span>Mobile number *</span><input name="phone" placeholder="+971 5X XXX XXXX" autoComplete="off" /></label>
              </div>
              <label className="field"><span>E-mail</span><input name="email" type="email" defaultValue={user?.email} autoComplete="off" /></label>
              {error && <p className="form-error">{error}</p>}
              <button className="btn btn-primary" type="submit">Confirm Booking</button>
            </form>
          ) : (
            <div className="booking__placeholder" />
          )}
        </section>
      </div>
    </>
  );
}

export default function BookEyeTestPage() {
  return (
    <Suspense>
      <Booking />
    </Suspense>
  );
}
