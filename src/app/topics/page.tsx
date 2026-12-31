import Link from "next/link";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { researchTopics } from "@/content/site-content";

export const metadata: Metadata = { title: "Research Topics" };

export default function TopicsPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Topics" }]} />
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-sage">Subject Index</p>
      <h1 className="mt-2 font-serif text-5xl text-porcelain">Research topics</h1>
      <p className="mt-2 mb-10 max-w-2xl text-base text-ink-muted">
        Select a topic to read its brief, inspect glossary terms and traverse directly to linked catalogue entries.
      </p>
      <div className="divide-y divide-rule border-y border-rule">
        {researchTopics.map((t) => (
          <Link key={t.slug} href={`/topics/${t.slug}`} className="group grid grid-cols-1 gap-4 py-8 sm:grid-cols-12 sm:items-center hover:bg-marine-soft/80/40 px-2">
            <span className="font-mono text-base text-sage sm:col-span-1">{t.index}</span>
            <div className="sm:col-span-5">
              <h2 className="font-serif text-2xl text-porcelain group-hover:underline underline-offset-4">{t.title}</h2>
            </div>
            <p className="text-base text-ink-muted sm:col-span-4">{t.summary}</p>
            <span className="font-mono text-xs text-sage sm:col-span-2 sm:text-right">{t.productSlugs.length} entries →</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
