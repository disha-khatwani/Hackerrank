'use client';

import { useEffect } from 'react';
import { Icon } from './Icon';

/** Bootstrap-style offcanvas (live: `.offcanvas.offcanvas-end`, 430px). */
export function Drawer({
  open,
  onClose,
  side = 'end',
  width = 430,
  title,
  children,
  footer,
  className = '',
}: {
  open: boolean;
  onClose: () => void;
  side?: 'start' | 'end';
  width?: number;
  title?: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <>
      <div className={`backdrop ${open ? 'is-open' : ''}`} onClick={onClose} aria-hidden="true" />
      <aside
        className={`offcanvas offcanvas--${side} ${open ? 'is-open' : ''} ${className}`}
        style={{ width }}
        role="dialog"
        aria-modal="true"
        aria-hidden={!open}
      >
        <div className="offcanvas__header">
          <div className="offcanvas__title">{title}</div>
          <button className="icon-btn" onClick={onClose} aria-label="Close">
            <Icon name="close" size={20} />
          </button>
        </div>
        <div className="offcanvas__body">{children}</div>
        {footer && <div className="offcanvas__footer">{footer}</div>}
      </aside>
    </>
  );
}

export function Modal({ open, onClose, children, className = '', closable = true }: { open: boolean; onClose: () => void; children: React.ReactNode; className?: string; closable?: boolean }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closable && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose, closable]);
  if (!open) return null;
  return (
    <div className="modal" role="dialog" aria-modal="true">
      <div className="modal__backdrop" onClick={() => closable && onClose()} />
      <div className={`modal__dialog ${className}`}>
        {closable && (
          <button className="icon-btn modal__close" onClick={onClose} aria-label="Close">
            <Icon name="close" size={20} />
          </button>
        )}
        {children}
      </div>
    </div>
  );
}
