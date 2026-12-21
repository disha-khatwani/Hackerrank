'use client';

import { useState } from 'react';
import { SimBadge } from '@/components/ui/Accordion';
import type { Address } from '@/lib/store';
import { useStore } from '@/lib/store';

export default function AddressBookPage() {
  const { addresses, saveAddress, removeAddress } = useStore();
  const [editing, setEditing] = useState<Address | 'new' | null>(null);
  const [error, setError] = useState('');

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) || '').trim();
    if (!v('name') || !v('line1') || !v('city') || !v('phone')) return setError('Please complete all required fields.');
    saveAddress({ id: editing !== 'new' ? editing?.id : undefined, label: v('label') || 'Home', name: v('name'), line1: v('line1'), city: v('city'), phone: v('phone'), isDefault: f.get('default') === 'on' });
    setEditing(null);
    setError('');
  };

  const current = editing && editing !== 'new' ? editing : undefined;
  return (
    <>
      <div className="row-between mb-24">
        <h1 className="page-title m-0">Address Book</h1>
        {!editing && <button className="btn btn-primary btn-sm" onClick={() => setEditing('new')}>Add New Address</button>}
      </div>
      {editing ? (
        <form className="account-form" onSubmit={submit} key={current?.id ?? 'new'}>
          <p className="fs-12 text-muted mb-16"><SimBadge /> Use dummy data — saved only in this browser.</p>
          <div className="grid-2">
            <label className="field"><span>Label</span><input name="label" defaultValue={current?.label ?? 'Home'} /></label>
            <label className="field"><span>Full name *</span><input name="name" defaultValue={current?.name} /></label>
          </div>
          <label className="field"><span>Address *</span><input name="line1" defaultValue={current?.line1} /></label>
          <div className="grid-2">
            <label className="field"><span>City *</span><input name="city" defaultValue={current?.city ?? 'Dubai'} /></label>
            <label className="field"><span>Mobile number *</span><input name="phone" defaultValue={current?.phone} placeholder="+971 5X XXX XXXX" /></label>
          </div>
          <label className="check mb-16"><input type="checkbox" name="default" defaultChecked={current?.isDefault} /> Set as default address</label>
          {error && <p className="form-error">{error}</p>}
          <div className="row-start">
            <button type="button" className="btn btn-outline" onClick={() => setEditing(null)}>Cancel</button>
            <button type="submit" className="btn btn-primary">Save Address</button>
          </div>
        </form>
      ) : addresses.length === 0 ? (
        <div className="empty-state compact"><h3>No saved addresses</h3><p>Add an address for faster checkout.</p></div>
      ) : (
        <div className="card-grid">
          {addresses.map((a) => (
            <div key={a.id} className="info-card">
              <div className="row-between"><b>{a.label}</b>{a.isDefault && <span className="chip">Default</span>}</div>
              <p className="mt-8">{a.name}<br />{a.line1}<br />{a.city}<br />{a.phone}</p>
              <div className="row-start mt-16">
                <button className="link-underline fs-13" onClick={() => setEditing(a)}>Edit</button>
                <button className="link-underline fs-13" onClick={() => removeAddress(a.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
