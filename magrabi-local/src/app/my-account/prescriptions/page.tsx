'use client';

import { useState } from 'react';
import { SimBadge } from '@/components/ui/Accordion';
import { fmtDate } from '@/lib/format';
import { useStore } from '@/lib/store';

const range = (from: number, to: number, step: number) => {
  const out: string[] = [];
  for (let v = from; v <= to + 1e-9; v += step) out.push(v > 0 ? `+${v.toFixed(2)}` : v.toFixed(2));
  return out;
};
const SPH = range(-10, 6, 0.25);
const CYL = range(-4, 0, 0.25);
const AXIS = Array.from({ length: 181 }, (_, i) => String(i));
const PD = Array.from({ length: 31 }, (_, i) => String(50 + i));

export default function PrescriptionsPage() {
  const { prescriptions, savePrescription, removePrescription } = useStore();
  const [adding, setAdding] = useState(false);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const g = (k: string) => String(f.get(k) || '');
    savePrescription({
      name: g('name') || 'My prescription',
      od: { sph: g('od_sph'), cyl: g('od_cyl'), axis: g('od_axis') },
      os: { sph: g('os_sph'), cyl: g('os_cyl'), axis: g('os_axis') },
      pd: g('pd'),
    });
    setAdding(false);
  };

  const sel = (name: string, opts: string[], def: string) => (
    <select name={name} defaultValue={def} aria-label={name}>{opts.map((o) => <option key={o}>{o}</option>)}</select>
  );

  return (
    <>
      <div className="row-between mb-24">
        <h1 className="page-title m-0">My Prescriptions</h1>
        {!adding && <button className="btn btn-primary btn-sm" onClick={() => setAdding(true)}>Add Prescription</button>}
      </div>
      {adding && (
        <form className="account-form rx-form" onSubmit={submit}>
          <p className="fs-12 text-muted mb-16"><SimBadge /> Stored only in this browser. Do not enter real medical data.</p>
          <label className="field"><span>Prescription name</span><input name="name" placeholder="e.g. Reading glasses 2026" /></label>
          <table className="table rx-table">
            <thead><tr><th /><th>SPH</th><th>CYL</th><th>AXIS</th></tr></thead>
            <tbody>
              <tr><th>Right (OD)</th><td>{sel('od_sph', SPH, '0.00')}</td><td>{sel('od_cyl', CYL, '0.00')}</td><td>{sel('od_axis', AXIS, '0')}</td></tr>
              <tr><th>Left (OS)</th><td>{sel('os_sph', SPH, '0.00')}</td><td>{sel('os_cyl', CYL, '0.00')}</td><td>{sel('os_axis', AXIS, '0')}</td></tr>
            </tbody>
          </table>
          <label className="field mt-16" style={{ maxWidth: 200 }}><span>PD (Pupillary Distance)</span>{sel('pd', PD, '63')}</label>
          <div className="row-start">
            <button type="button" className="btn btn-outline" onClick={() => setAdding(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary">Save Prescription</button>
          </div>
        </form>
      )}
      {!adding && prescriptions.length === 0 && (
        <div className="empty-state compact"><h3>No saved prescriptions</h3><p>Saved prescriptions can be used in the lens configurator.</p></div>
      )}
      {!adding && prescriptions.length > 0 && (
        <div className="card-grid">
          {prescriptions.map((p) => (
            <div key={p.id} className="info-card">
              <div className="row-between"><b>{p.name}</b><span className="fs-12 text-muted">{fmtDate(p.date)}</span></div>
              <table className="table mt-8">
                <thead><tr><th /><th>SPH</th><th>CYL</th><th>AXIS</th></tr></thead>
                <tbody>
                  <tr><th>OD</th><td>{p.od.sph}</td><td>{p.od.cyl}</td><td>{p.od.axis}</td></tr>
                  <tr><th>OS</th><td>{p.os.sph}</td><td>{p.os.cyl}</td><td>{p.os.axis}</td></tr>
                </tbody>
              </table>
              <div className="row-between mt-8"><span className="fs-13">PD {p.pd}</span><button className="link-underline fs-13" onClick={() => removePrescription(p.id)}>Delete</button></div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
