"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useStore } from "@/components/providers/StoreProviders";
import { siteConfig } from "@/config/site";
import { CartDrawer } from "./CartDrawer";

export function SiteHeader() {
  const pathname = usePathname();
  const { itemCount, setCartOpen, user } = useStore();
  const [openAtPath, setOpenAtPath] = useState<string | null>(null);
  const mobileOpen = openAtPath === pathname;
  const menuRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpenAtPath(null); menuRef.current?.focus(); } };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [mobileOpen]);

  return (
    <>
      <div className="bg-paper-sage text-marine">
        <div className="mx-auto flex h-8 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest truncate">
            {siteConfig.demoBadge}
          </span>
          <span className="hidden text-xs font-medium text-marine/80 sm:inline">
            Simulated dispatch · Watermarked batch PDFs · INR
          </span>
        </div>
      </div>

      <header className="glass-nav sticky top-0 z-50">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex shrink-0 items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-sage/60 bg-marine-soft font-serif text-base font-bold text-porcelain">
              M
            </span>
            <span className="font-serif text-2xl font-medium tracking-tight text-porcelain">
              {siteConfig.wordmark}
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
            {siteConfig.nav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-base transition-colors ${active ? "font-semibold text-sage" : "text-ink-muted hover:text-porcelain"}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/search" aria-label="Search index" className="glass-pill flex h-10 w-10 items-center justify-center rounded-full text-porcelain hover:border-sage">
              <Search className="h-4 w-4" />
            </Link>
            <Link href={user ? "/account" : "/account/login"} aria-label="Account" className="glass-pill hidden h-10 w-10 items-center justify-center rounded-full text-porcelain hover:border-sage sm:flex">
              <User className="h-4 w-4" />
            </Link>
            <button type="button" onClick={() => setCartOpen(true)} aria-label={`Open cart (${itemCount})`} className="inline-flex h-10 items-center gap-2 rounded-full bg-porcelain px-4 text-xs font-semibold text-marine hover:bg-sage">
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span className="tabular-nums">{itemCount}</span>
            </button>
            <button
              ref={menuRef}
              type="button"
              aria-expanded={mobileOpen}
              aria-controls="mf-mobile-nav"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setOpenAtPath((cur) => (cur === pathname ? null : pathname))}
              className="glass-pill flex h-10 w-10 items-center justify-center rounded-full text-porcelain lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileOpen ? (
          <nav id="mf-mobile-nav" aria-label="Mobile navigation" className="absolute inset-x-0 top-full z-50 border-b border-rule bg-marine text-porcelain p-6 shadow-2xl lg:hidden">
            <ul className="divide-y divide-rule">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} onClick={() => setOpenAtPath(null)} className="block py-4 font-serif text-base text-porcelain hover:text-sage">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={user ? "/account" : "/account/login"} onClick={() => setOpenAtPath(null)} className="block py-4 text-base text-sage">
                  {user ? `Account (${user.name})` : "Sign in / Register"}
                </Link>
              </li>
            </ul>
          </nav>
        ) : null}
      </header>
      <CartDrawer />
    </>
  );
}
