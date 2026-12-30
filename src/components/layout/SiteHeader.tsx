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
      <div className="border-b border-rule bg-paper-sage text-marine">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] sm:px-6 lg:px-8">
          <span>{siteConfig.demoBadge}</span>
          <span className="hidden text-sage sm:inline">Issue 2026 · INR · Local SQLite</span>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-rule bg-porcelain">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <span className="flex h-7 w-7 items-center justify-center bg-marine font-serif text-base font-semibold text-porcelain">M</span>
            <span className="font-serif text-xl font-medium tracking-tight text-marine">{siteConfig.wordmark}</span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
            {siteConfig.nav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm transition-colors ${active ? "font-semibold text-marine underline underline-offset-8 decoration-sage decoration-2" : "text-ink-muted hover:text-marine"}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/search" aria-label="Search index" className="flex h-10 w-10 items-center justify-center text-marine hover:text-sage">
              <Search className="h-[18px] w-[18px]" />
            </Link>
            <Link href={user ? "/account" : "/account/login"} aria-label={user ? "Account" : "Sign in"} className="hidden h-10 w-10 items-center justify-center text-marine hover:text-sage sm:flex">
              <User className="h-[18px] w-[18px]" />
            </Link>
            <button type="button" onClick={() => setCartOpen(true)} aria-label={`Open cart (${itemCount})`} className="inline-flex h-10 items-center gap-2 border border-marine bg-porcelain px-3 text-xs font-medium text-marine hover:bg-marine hover:text-porcelain transition-colors">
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
              className="flex h-10 w-10 items-center justify-center text-marine lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen ? (
          <nav id="mf-mobile-nav" aria-label="Mobile navigation" className="absolute inset-x-0 top-full z-50 border-b border-rule bg-porcelain px-4 py-3 shadow-xl lg:hidden">
            <ul className="divide-y divide-rule">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} onClick={() => setOpenAtPath(null)} className="block py-3 font-serif text-lg text-marine hover:text-sage">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={user ? "/account" : "/account/login"} onClick={() => setOpenAtPath(null)} className="block py-3 text-sm text-ink-muted hover:text-marine">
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
