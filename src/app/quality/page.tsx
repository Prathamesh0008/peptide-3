import Link from "next/link";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { qualityStandards } from "@/content/site-content";

export const metadata: Metadata = { title: "Quality Standards" };

export default function QualityPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Quality standards" }]} />
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-sage">Documentation Integrity</p>
      <h1 className="mt-2 font-serif text-4xl text-marine sm:text-5xl">Quality standards (demo)</h1>
      <p className="mt-3 max-w-2xl text-base text-ink-muted">
        Principles governing how Marin Folio displays sample records, omitted evidence and local commerce state.
      </p>
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {qualityStandards.map((s) => (
          <div key={s.num} className="border border-rule bg-white p-6">
            <p className="font-serif text-3xl text-sage">{s.num}</p>
            <h2 className="mt-2 font-serif text-2xl text-marine">{s.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{s.body}</p>
          </div>
        ))}
      </div>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/documents" className="bg-marine px-5 py-2.5 text-sm text-porcelain">Inspect sample PDFs</Link>
        <Link href="/shop" className="border border-marine px-5 py-2.5 text-sm text-marine">Browse catalogue</Link>
      </div>
    </section>
  );
}
