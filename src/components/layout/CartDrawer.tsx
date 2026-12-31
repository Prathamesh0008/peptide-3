"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { Minus, Plus, Trash2, X } from "lucide-react";
import { useStore } from "@/components/providers/StoreProviders";
import { formatInr } from "@/lib/money";

export function CartDrawer() {
  const { items, itemCount, subtotalPaise, cartOpen, setCartOpen, updateQty, removeItem } = useStore();
  const closeRef = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    if (!cartOpen) return;
    closeRef.current?.focus();
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setCartOpen(false); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [cartOpen, setCartOpen]);
  if (!cartOpen) return null;

  return (
    <div className="fixed inset-0 z-[80] flex justify-end bg-marine/40 backdrop-blur-[2px]">
      <div className="flex-1" onClick={() => setCartOpen(false)} aria-hidden="true" />
      <aside role="dialog" aria-modal="true" aria-label="Reading folio cart" className="flex h-full w-full max-w-md flex-col border-l border-rule bg-marine text-porcelain shadow-2xl">
        <div className="flex items-center justify-between border-b border-rule bg-marine-soft/80 px-6 py-4">
          <div>
            <h2 className="font-serif text-2xl text-porcelain">Selected Entries ({itemCount})</h2>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-sage">Fictional Demo Totals · INR</p>
          </div>
          <button ref={closeRef} type="button" onClick={() => setCartOpen(false)} aria-label="Close cart" className="p-2 text-porcelain hover:text-sage">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="py-20 text-center">
              <p className="font-serif text-2xl text-porcelain">No folio entries selected</p>
              <Link href="/shop" onClick={() => setCartOpen(false)} className="mt-6 inline-block bg-sage px-6 py-2 text-base font-semibold text-marine hover:bg-porcelain">
                Open catalogue
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-rule">
              {items.map((item) => (
                <li key={item.variantId} className="flex gap-4 py-4">
                  <div className="relative h-20 w-20 shrink-0 border border-rule bg-marine-soft/80">
                    <Image src={item.imageUrl} alt={item.productName} fill sizes="80px" className="object-cover" />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <Link href={`/products/${item.productSlug}`} onClick={() => setCartOpen(false)} className="truncate font-serif text-base text-porcelain hover:underline">
                        {item.productName}
                      </Link>
                      <button type="button" onClick={() => removeItem(item.variantId)} aria-label={`Remove ${item.productName}`} className="text-ink-muted hover:text-red-300">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="text-xs text-ink-muted">{item.variantLabel} · <span className="font-mono">{item.sku}</span></p>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="inline-flex items-center border border-rule bg-marine-soft">
                        <button type="button" onClick={() => updateQty(item.variantId, item.qty - 1)} aria-label="Decrease quantity" className="p-2 hover:bg-marine-soft/80"><Minus className="h-3 w-3" /></button>
                        <span className="min-w-[2rem] text-center text-xs font-medium tabular-nums">{item.qty}</span>
                        <button type="button" onClick={() => updateQty(item.variantId, item.qty + 1)} aria-label="Increase quantity" className="p-2 hover:bg-marine-soft/80"><Plus className="h-3 w-3" /></button>
                      </div>
                      <span className="text-base font-semibold tabular-nums text-porcelain">{formatInr(item.unitPricePaise * item.qty)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        {items.length > 0 ? (
          <div className="border-t border-rule bg-marine-soft p-6">
            <div className="flex items-baseline justify-between">
              <span className="text-xs text-ink-muted">Estimated subtotal</span>
              <span className="font-serif text-2xl text-porcelain tabular-nums">{formatInr(subtotalPaise)}</span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <Link href="/cart" onClick={() => setCartOpen(false)} className="border border-rule bg-porcelain px-4 py-2 text-center text-base text-marine hover:border-marine">Cart</Link>
              <Link href="/checkout" onClick={() => setCartOpen(false)} className="bg-sage px-4 py-2 text-center text-base font-semibold text-marine hover:bg-porcelain">Checkout</Link>
            </div>
          </div>
        ) : null}
      </aside>
    </div>
  );
}
