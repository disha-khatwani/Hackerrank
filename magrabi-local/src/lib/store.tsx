'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { finalPrice, getProduct } from '@/data/products';
import type { CartLine } from '@/data/types';

/**
 * SIMULATED state. Everything lives in localStorage under `magrabi-local:*`.
 * No network calls, no real auth, no payments.
 */

export interface User { firstName: string; lastName: string; email: string }
export interface Address { id: string; label: string; name: string; line1: string; city: string; phone: string; isDefault?: boolean }
export interface Prescription { id: string; name: string; date: string; od: { sph: string; cyl: string; axis: string }; os: { sph: string; cyl: string; axis: string }; pd: string }
export interface Order { id: string; date: string; status: 'Processing' | 'Shipped' | 'Out for Delivery' | 'Delivered'; lines: CartLine[]; total: number; delivery: 'home' | 'collect'; store?: string; address?: string; payment: string }
export interface Appointment { id: string; type: string; store: string; date: string; time: string; name: string }

type Drawer = null | 'login' | 'cart' | 'menu' | 'search';

interface State {
  cart: CartLine[];
  favorites: string[];
  user: User | null;
  addresses: Address[];
  prescriptions: Prescription[];
  orders: Order[];
  appointments: Appointment[];
  locale: { country: string; language: string; chosen: boolean };
  cookies: null | 'accepted' | 'rejected';
}

const initial: State = {
  cart: [],
  favorites: [],
  user: null,
  addresses: [],
  prescriptions: [],
  orders: [],
  appointments: [],
  locale: { country: 'UAE', language: 'English', chosen: false },
  cookies: null,
};

const KEY = 'magrabi-local:v1';

interface Ctx extends State {
  hydrated: boolean;
  drawer: Drawer;
  openDrawer: (d: Drawer) => void;
  toast: string | null;
  notify: (msg: string) => void;
  addToCart: (line: Omit<CartLine, 'id'>) => void;
  updateQty: (id: string, qty: number) => void;
  removeLine: (id: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
  lineTotal: (l: CartLine) => number;
  toggleFavorite: (sku: string) => void;
  isFavorite: (sku: string) => boolean;
  signIn: (email: string, name?: { firstName: string; lastName: string }) => void;
  signOut: () => void;
  saveAddress: (a: Omit<Address, 'id'> & { id?: string }) => string;
  removeAddress: (id: string) => void;
  savePrescription: (p: Omit<Prescription, 'id' | 'date'>) => void;
  removePrescription: (id: string) => void;
  placeOrder: (o: Omit<Order, 'id' | 'date' | 'status' | 'lines' | 'total'>) => Order;
  bookAppointment: (a: Omit<Appointment, 'id'>) => Appointment;
  setLocale: (l: Partial<State['locale']>) => void;
  setCookies: (v: 'accepted' | 'rejected') => void;
}

const StoreContext = createContext<Ctx | null>(null);

const uid = () => Math.random().toString(36).slice(2, 10);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<State>(initial);
  const [hydrated, setHydrated] = useState(false);
  const [drawer, setDrawer] = useState<Drawer>(null);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setState({ ...initial, ...JSON.parse(raw) });
    } catch {
      /* ignore corrupt storage */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem(KEY, JSON.stringify(state));
  }, [state, hydrated]);

  useEffect(() => {
    document.body.style.overflow = drawer ? 'hidden' : '';
  }, [drawer]);

  const patch = useCallback((fn: (s: State) => Partial<State>) => setState((s) => ({ ...s, ...fn(s) })), []);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2800);
  }, []);

  const lineTotal = useCallback((l: CartLine) => {
    const p = getProduct(l.sku);
    if (!p) return 0;
    return (finalPrice(p) + (l.lens?.lensPrice ?? 0)) * l.qty;
  }, []);

  const value = useMemo<Ctx>(() => {
    const cartCount = state.cart.reduce((n, l) => n + l.qty, 0);
    const cartTotal = state.cart.reduce((n, l) => n + lineTotal(l), 0);
    return {
      ...state,
      hydrated,
      drawer,
      openDrawer: setDrawer,
      toast,
      notify,
      cartCount,
      cartTotal,
      lineTotal,
      addToCart: (line) => {
        patch((s) => {
          const same = !line.lens && !line.power && s.cart.find((l) => l.sku === line.sku && !l.lens && !l.power);
          if (same) return { cart: s.cart.map((l) => (l === same ? { ...l, qty: l.qty + line.qty } : l)) };
          return { cart: [...s.cart, { ...line, id: uid() }] };
        });
        setDrawer('cart');
      },
      updateQty: (id, qty) => patch((s) => ({ cart: s.cart.map((l) => (l.id === id ? { ...l, qty: Math.max(1, Math.min(10, qty)) } : l)) })),
      removeLine: (id) => {
        patch((s) => ({ cart: s.cart.filter((l) => l.id !== id) }));
        notify('Item removed from your cart');
      },
      clearCart: () => patch(() => ({ cart: [] })),
      toggleFavorite: (sku) => {
        const has = state.favorites.includes(sku);
        patch((s) => ({ favorites: has ? s.favorites.filter((x) => x !== sku) : [...s.favorites, sku] }));
        notify(has ? 'Removed from Favorites' : 'Added to Favorites');
      },
      isFavorite: (sku) => state.favorites.includes(sku),
      signIn: (email, name) => {
        const local = email.split('@')[0] || 'Guest';
        patch(() => ({ user: { email, firstName: name?.firstName || local.charAt(0).toUpperCase() + local.slice(1), lastName: name?.lastName || '' } }));
        setDrawer(null);
        notify('Signed in (simulated)');
      },
      signOut: () => {
        patch(() => ({ user: null }));
        notify('Signed out');
      },
      saveAddress: (a) => {
        const id = a.id || uid();
        patch((s) => {
          const list = s.addresses.filter((x) => x.id !== id).map((x) => (a.isDefault ? { ...x, isDefault: false } : x));
          return { addresses: [...list, { ...a, id, isDefault: a.isDefault || list.length === 0 }] };
        });
        return id;
      },
      removeAddress: (id) => patch((s) => ({ addresses: s.addresses.filter((x) => x.id !== id) })),
      savePrescription: (p) => patch((s) => ({ prescriptions: [...s.prescriptions, { ...p, id: uid(), date: new Date().toISOString() }] })),
      removePrescription: (id) => patch((s) => ({ prescriptions: s.prescriptions.filter((x) => x.id !== id) })),
      placeOrder: (o) => {
        const order: Order = { ...o, id: `AE${Date.now().toString().slice(-8)}`, date: new Date().toISOString(), status: 'Processing', lines: state.cart, total: cartTotal };
        patch((s) => ({ orders: [order, ...s.orders], cart: [] }));
        return order;
      },
      bookAppointment: (a) => {
        const appt = { ...a, id: `ET${Date.now().toString().slice(-6)}` };
        patch((s) => ({ appointments: [appt, ...s.appointments] }));
        return appt;
      },
      setLocale: (l) => patch((s) => ({ locale: { ...s.locale, ...l } })),
      setCookies: (v) => patch(() => ({ cookies: v })),
    };
  }, [state, hydrated, drawer, toast, notify, patch, lineTotal]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside <StoreProvider>');
  return ctx;
}

/** Simulated order status derived from order age, so tracking "progresses" locally. */
export function orderStatus(o: Order): Order['status'] {
  const mins = (Date.now() - new Date(o.date).getTime()) / 60000;
  if (mins > 30) return 'Delivered';
  if (mins > 10) return 'Out for Delivery';
  if (mins > 2) return 'Shipped';
  return 'Processing';
}
