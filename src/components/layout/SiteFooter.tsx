import Link from "next/link";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-rule bg-marine text-porcelain">
      <div className="ambient-sage pointer-events-none absolute -top-24 right-8 h-80 w-80 rounded-full opacity-40" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <p className="font-serif text-2xl text-porcelain">{siteConfig.wordmark}</p>
            <p className="max-w-sm text-base text-ink-muted">{siteConfig.tagline}</p>
            <p className="max-w-sm border-l-2 border-sage pl-4 text-xs text-ink-muted">
              {siteConfig.demoDisclaimer}
            </p>
            <p className="text-xs text-ink-muted">{siteConfig.contact.emailValue} · {siteConfig.contact.city}</p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            {siteConfig.footerColumns.map((col) => (
              <div key={col.heading} className="space-y-4">
                <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-sage">{col.heading}</h2>
                <ul className="space-y-2 text-base">
                  {col.links.map((l) => (
                    <li key={l.href}><Link href={l.href} className="text-ink-muted hover:text-porcelain">{l.label}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-8 text-xs text-ink-muted">
          <span>{siteConfig.legalLabel}</span>
          <div className="flex gap-6">
            <Link href="/account" className="hover:text-porcelain">Account</Link>
            <Link href="/admin" className="hover:text-porcelain">Admin</Link>
            <Link href="/track-order" className="hover:text-porcelain">Track Order</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
