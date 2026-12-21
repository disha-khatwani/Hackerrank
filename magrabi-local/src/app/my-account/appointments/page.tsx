'use client';

import Link from 'next/link';
import { useStore } from '@/lib/store';

export default function AppointmentsPage() {
  const { appointments } = useStore();
  return (
    <>
      <div className="row-between mb-24">
        <h1 className="page-title m-0">My Appointments</h1>
        <Link href="/book-eyetest" className="btn btn-primary btn-sm">Book An Eye Test</Link>
      </div>
      {appointments.length === 0 ? (
        <div className="empty-state compact"><h3>No upcoming appointments</h3></div>
      ) : (
        <div className="card-grid">
          {appointments.map((a) => (
            <div key={a.id} className="info-card">
              <div className="row-between"><b>{a.type}</b><span className="chip">#{a.id}</span></div>
              <p className="mt-8">{a.store}<br />{a.date} · {a.time}</p>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
