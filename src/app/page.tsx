import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, FileText, PackageCheck } from "lucide-react";
import { Accordion } from "@/components/ui/Accordion";
import { faqGroups, journalArticles, qualityStandards, researchTopics } from "@/content/site-content";
import { ProductCard } from "@/features/catalogue/ProductCard";
import { TopicIndexSection } from "@/features/home/TopicIndexSection";
import { getCategories, getProducts } from "@/server/queries";

export const dynamic = "force-dynamic";

const HIGHLIGHTS = [
  { icon: Clock, title: "Rapid Dispatch", sub: "12h processing window" },
  { icon: CheckCircle2, title: "Structured Specs", sub: "Clear pack descriptors" },
  { icon: FileText, title: "Batch Documentation", sub: "Downloadable sample PDFs" },
  { icon: PackageCheck, title: "Topic Traceability", sub: "Cross-linked records" },
];

export default function HomePage() {
  const allProducts = getProducts();
  const featured = allProducts.filter((p) => p.featured).slice(0, 6);
  const categories = getCategories();

  return (
    <div>
      {/* Full-width cinematic dark marine hero banner matching primepeptide.in */}
      <section className="relative overflow-hidden border-b border-rule">
        <Image
          src="/images/folio-cover.webp?v=3"
          unoptimized
          alt="Deep marine laboratory vial banner with layered architectural glass panes"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-marine/95 via-marine/75 to-marine/30" aria-hidden="true" />
        <div className="ambient-marine pointer-events-none absolute -bottom-24 left-16 h-96 w-96 rounded-full opacity-55" aria-hidden="true" />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-2xl space-y-6">
            <span className="glass-pill inline-flex rounded-full px-4 py-2 font-mono text-xs uppercase tracking-widest text-sage">
              Research Monograph & Storefront · INR
            </span>
            <h1 className="font-serif text-5xl font-medium text-porcelain">
              From research topic to traceable reference pack.
            </h1>
            <p className="text-base text-ink-muted">
              Marin Folio pairs a publication-style subject index with laboratory reference packs, structured specification dossiers, and traceable batch records.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link href="/shop" className="inline-flex items-center gap-2 rounded-full bg-porcelain px-8 py-4 text-base font-semibold text-marine hover:bg-sage">
                <span>Explore catalogue</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/quality" className="glass-pill inline-flex items-center rounded-full px-8 py-4 text-base font-semibold text-porcelain hover:border-sage">
                Quality standards
              </Link>
            </div>
          </div>

          {/* 4-item operational/quality glass highlight bar */}
          <div className="glass-surface mt-16 grid grid-cols-1 gap-6 rounded-2xl p-6 sm:grid-cols-2 lg:grid-cols-4">
            {HIGHLIGHTS.map(({ icon: Icon, title, sub }) => (
              <div key={title} className="flex items-center gap-4">
                <span className="glass-pill flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-sage">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-base font-semibold text-porcelain">{title}</p>
                  <p className="text-xs text-ink-muted">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Signature Scientific Snapshots radial module */}
      <TopicIndexSection products={allProducts} />

      {/* Featured catalog grid */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-widest text-sage">Featured Entries</p>
            <h2 className="font-serif text-2xl text-porcelain">Selected monograph vials</h2>
          </div>
          <Link href="/shop" className="text-base font-semibold text-sage underline underline-offset-4 hover:text-porcelain">
            View all 14 entries →
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              topicSlug={researchTopics.find((t) => t.productSlugs.includes(p.slug))?.slug}
            />
          ))}
        </div>

        {/* Curated shelves */}
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat) => (
            <Link key={cat.id} href={`/collections/${cat.slug}`} className="glass-card rounded-2xl p-6 transition-all hover:border-sage">
              <p className="font-mono text-xs text-sage">{cat.code} · {cat.productCount} entries</p>
              <h3 className="mt-2 font-serif text-2xl text-porcelain">{cat.name}</h3>
              <p className="mt-2 text-base text-ink-muted">{cat.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Standards + Journal + FAQs */}
      <section className="border-t border-rule bg-marine-soft/60 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {qualityStandards.map((st) => (
              <div key={st.num} className="glass-card rounded-2xl p-6">
                <p className="font-serif text-2xl text-sage">{st.num}</p>
                <h3 className="mt-2 font-serif text-2xl text-porcelain">{st.title}</h3>
                <p className="mt-2 text-base text-ink-muted">{st.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              <h2 className="font-serif text-2xl text-porcelain">Recent journal essays</h2>
              <div className="space-y-4">
                {journalArticles.map((art) => (
                  <Link key={art.slug} href={`/journal/${art.slug}`} className="glass-card block rounded-2xl p-6 hover:border-sage">
                    <p className="font-mono text-xs uppercase tracking-widest text-sage">{art.category} · {art.publishedAt}</p>
                    <h3 className="mt-2 font-serif text-2xl text-porcelain">{art.title}</h3>
                  </Link>
                ))}
              </div>
            </div>
            <div className="space-y-6 lg:col-span-6">
              <h2 className="font-serif text-2xl text-porcelain">Index FAQs</h2>
              <div className="glass-surface rounded-2xl p-6">
                <Accordion items={faqGroups.flatMap((g) => g.items)} idPrefix="mf-home-faq" />
              </div>
              <div className="glass-card flex flex-wrap items-center justify-between gap-4 rounded-2xl p-6">
                <div>
                  <h3 className="font-serif text-2xl text-porcelain">Need an unlisted item?</h3>
                  <p className="text-base text-ink-muted">Submit a custom sourcing brief for desk review.</p>
                </div>
                <Link href="/request-item" className="rounded-full bg-porcelain px-6 py-4 text-xs font-semibold uppercase tracking-wider text-marine hover:bg-sage">
                  Request item
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
