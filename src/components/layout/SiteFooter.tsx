import Link from "next/link";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-rule bg-paper-sage text-ink">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-serif text-2xl text-marine">{siteConfig.wordmark}</p>
            <p className="mt-2 max-w-sm text-sm text-ink-muted">{siteConfig.tagline}</p>
            <p className="mt-4 max-w-sm border-l-2 border-sage pl-3 text-xs leading-relaxed text-ink-muted">
              {siteConfig.demoDisclaimer}
            </p>
            <p className="mt-4 text-xs text-ink-muted">{siteConfig.contact.emailValue} · {siteConfig.contact.city}</p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            {siteConfig.footerColumns.map((col) => (
              <div key={col.heading}>
                <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-sage">{col.heading}</h2>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {col.links.map((l) => (
                    <li key={l.href}><Link href={l.href} className="text-ink-muted hover:text-marine hover:underline underline-offset-4">{l.label}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-6 text-xs text-ink-muted">
          <span>{siteConfig.legalLabel}</span>
          <div className="flex gap-4">
            <Link href="/account" className="hover:text-marine">Account</Link>
            <Link href="/admin" className="hover:text-marine">Admin</Link>
            <Link href="/track-order" className="hover:text-marine">Track Order</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
