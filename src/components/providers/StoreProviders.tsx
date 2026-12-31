"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { siteConfig } from "@/config/site";

export interface CartItemLocal {
  variantId: string;
  productId: string;
  productSlug: string;
  productName: string;
  variantLabel: string;
  sku: string;
  imageUrl: string;
  unitPricePaise: number;
  qty: number;
}

export interface ClientUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  institution: string;
  role: "customer" | "admin";
}

interface StoreContextValue {
  items: CartItemLocal[];
  itemCount: number;
  subtotalPaise: number;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addItem: (item: Omit<CartItemLocal, "qty">, qty?: number, openDrawer?: boolean) => void;
  updateQty: (variantId: string, qty: number) => void;
  removeItem: (variantId: string) => void;
  clearCart: () => void;
  toast: string | null;
  notify: (msg: string) => void;
  user: ClientUser | null;
  setUser: (user: ClientUser | null) => void;
  hydrated: boolean;
}

const CART_KEY = `${siteConfig.storagePrefix}_cart`;
const LOCAL_EVENT = `${siteConfig.storagePrefix}_store_change`;
const EMPTY = "[]";

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(LOCAL_EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(LOCAL_EVENT, cb);
  };
}
function readRaw(key: string): string {
  try { return window.localStorage.getItem(key) ?? EMPTY; } catch { return EMPTY; }
}
function writeRaw(key: string, val: string) {
  try {
    window.localStorage.setItem(key, val);
    window.dispatchEvent(new Event(LOCAL_EVENT));
  } catch { /* ignore */ }
}
function parse(raw: string): CartItemLocal[] {
  try {
    const p = JSON.parse(raw);
    return Array.isArray(p) ? (p as CartItemLocal[]) : [];
  } catch { return []; }
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProviders({ initialUser, children }: { initialUser: ClientUser | null; children: React.ReactNode }) {
  const hydrated = useSyncExternalStore(() => () => {}, () => true, () => false);
  const rawCart = useSyncExternalStore(subscribe, () => readRaw(CART_KEY), () => EMPTY);
  const items = useMemo(() => parse(rawCart), [rawCart]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [user, setUser] = useState<ClientUser | null>(initialUser);

  const notify = useCallback((m: string) => setToast(m), []);
  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(t);
  }, [toast]);

  const addItem = useCallback((incoming: Omit<CartItemLocal, "qty">, qty = 1, openDrawer = true) => {
    const prev = parse(readRaw(CART_KEY));
    const idx = prev.findIndex((i) => i.variantId === incoming.variantId);
    const next = idx === -1
      ? [...prev, { ...incoming, qty: Math.max(1, qty) }]
      : prev.map((e, i) => (i === idx ? { ...e, ...incoming, qty: Math.min(50, e.qty + Math.max(1, qty)) } : e));
    writeRaw(CART_KEY, JSON.stringify(next));
    notify(`Added ${incoming.productName} (${incoming.variantLabel})`);
    if (openDrawer) setCartOpen(true);
  }, [notify]);

  const updateQty = useCallback((variantId: string, qty: number) => {
    const prev = parse(readRaw(CART_KEY));
    const next = qty <= 0
      ? prev.filter((i) => i.variantId !== variantId)
      : prev.map((i) => (i.variantId === variantId ? { ...i, qty: Math.min(50, Math.floor(qty)) } : i));
    writeRaw(CART_KEY, JSON.stringify(next));
  }, []);

  const removeItem = useCallback((variantId: string) => {
    writeRaw(CART_KEY, JSON.stringify(parse(readRaw(CART_KEY)).filter((i) => i.variantId !== variantId)));
  }, []);

  const clearCart = useCallback(() => writeRaw(CART_KEY, EMPTY), []);
  const itemCount = useMemo(() => items.reduce((s, i) => s + i.qty, 0), [items]);
  const subtotalPaise = useMemo(() => items.reduce((s, i) => s + i.unitPricePaise * i.qty, 0), [items]);

  const value = useMemo<StoreContextValue>(() => ({
    items, itemCount, subtotalPaise, cartOpen, setCartOpen, addItem, updateQty, removeItem, clearCart, toast, notify, user, setUser, hydrated,
  }), [items, itemCount, subtotalPaise, cartOpen, addItem, updateQty, removeItem, clearCart, toast, notify, user, hydrated]);

  return (
    <StoreContext.Provider value={value}>
      {children}
      {toast ? (
        <div role="status" aria-live="polite" className="fixed bottom-4 left-1/2 z-[90] -translate-x-1/2 border border-marine bg-sage px-4 py-2 text-base text-marine font-semibold shadow-lg">
          {toast}
        </div>
      ) : null}
    </StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProviders");
  return ctx;
}
