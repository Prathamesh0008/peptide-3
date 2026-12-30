import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Accordion } from "@/components/ui/Accordion";
import {
  faqGroups,
  journalArticles,
  qualityStandards,
  researchTopics,
} from "@/content/site-content";
import { ProductCard } from "@/features/catalogue/ProductCard";
import { TopicIndexSection } from "@/features/home/TopicIndexSection";
import { getCategories, getProducts } from "@/server/queries";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const allProducts = getProducts();
  const featured = allProducts.filter((p) => p.featured).slice(0, 6);
  const categories = getCategories();

  return (
    <div>
      {/* Publication-style Cover Hero */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-sage">
              Research Library & Demo Storefront · INR
            </p>
            <h1 className="mt-4 font-serif text-4xl font-medium leading-[1.08] tracking-tight text-marine sm:text-5xl lg:text-[3.75rem]">
              From indexed research topic to traceable demo pack—and back.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
              Marin Folio pairs a quiet monograph index with fictional laboratory reference entries, linkable documentation sections and verified local checkout rules.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 bg-marine px-6 py-3 text-sm font-medium text-porcelain hover:bg-marine-soft"
              >
                <span>Browse catalogue</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/quality"
                className="inline-flex items-center border border-marine bg-transparent px-6 py-3 text-sm font-medium text-marine hover:bg-paper-sage"
              >
                Quality standards
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-rule pt-5 font-mono text-[11px] text-ink-muted">
              <span>5 indexed topics</span>
              <span>14 demo entries</span>
              <span>Watermarked sample PDFs</span>
              <span>Port 3002 · Isolated SQLite</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="border border-rule bg-white p-3">
              <div className="relative aspect-square w-full overflow-hidden bg-paper-sage">
                <Image
                  src="/images/folio-cover.webp"
                  alt="Marin Folio monograph cover illustration plate"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between px-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                <span>Plate I · Synthetic Monograph Cover</span>
                <Link href="/topics" className="text-marine underline underline-offset-4">
                  Subject index
                </Link>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Signature interactive topic index */}
      <TopicIndexSection products={allProducts} />

      {/* Curated collections — horizontal editorial rules */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-sage">
          Curated Collections
        </p>
        <h2 className="mt-2 font-serif text-3xl text-marine">
          Four numbered shelves
        </h2>
        <div className="mt-8 divide-y divide-rule border-y border-rule">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/collections/${cat.slug}`}
              className="group grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:items-center hover:bg-paper-sage/40 transition-colors px-2"
            >
              <span className="font-mono text-sm text-sage sm:col-span-1">{cat.code}</span>
              <h3 className="font-serif text-2xl text-marine sm:col-span-4 group-hover:underline underline-offset-4">
                {cat.name}
              </h3>
              <p className="text-sm text-ink-muted sm:col-span-5">{cat.description}</p>
              <span className="font-mono text-xs text-marine sm:col-span-2 sm:text-right tabular-nums">
                {cat.productCount} entries →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Selected products */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-sage">
              Selected Entries
            </p>
            <h2 className="mt-2 font-serif text-3xl text-marine">
              Featured monograph vials
            </h2>
          </div>
          <Link href="/shop" className="text-sm text-marine underline underline-offset-4 hover:text-sage">
            View all 14 entries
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
      </section>

      {/* Quality standards */}
      <section className="border-y border-rule bg-marine py-16 text-porcelain">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-paper-sage/80">
                Editorial & Technical Standards
              </p>
              <h2 className="mt-2 font-serif text-3xl">How Marin Folio documents each entry</h2>
            </div>
            <Link href="/quality" className="border border-porcelain/40 px-4 py-2 text-xs text-porcelain hover:bg-porcelain hover:text-marine">
              Read full standards
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {qualityStandards.map((st) => (
              <div key={st.num} className="border-t border-porcelain/25 pt-5">
                <p className="font-serif text-2xl text-paper-sage">{st.num}</p>
                <h3 className="mt-2 font-serif text-xl">{st.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-porcelain/75">{st.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Journal + FAQs + Request off-catalogue */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-sage">Journal</p>
            <h2 className="mt-2 font-serif text-3xl text-marine">Recent essays</h2>
            <div className="mt-6 divide-y divide-rule border-y border-rule">
              {journalArticles.map((art) => (
                <Link key={art.slug} href={`/journal/${art.slug}`} className="block py-5 group">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-sage">
                    {art.category} · {art.publishedAt}
                  </p>
                  <h3 className="mt-1 font-serif text-xl text-marine group-hover:underline underline-offset-4">
                    {art.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-ink-muted">{art.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-8 lg:col-span-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-sage">FAQs</p>
              <h2 className="mt-2 font-serif text-3xl text-marine">Index notes</h2>
              <div className="mt-6">
                <Accordion items={faqGroups.flatMap((g) => g.items)} idPrefix="mf-home-faq" />
              </div>
            </div>

            <div className="border border-rule bg-paper-sage p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-sage">Outside the catalogue</p>
              <h3 className="mt-2 font-serif text-2xl text-marine">Need an unindexed reference item?</h3>
              <p className="mt-2 text-sm text-ink-muted">
                Submit a demo request saved locally to SQLite and visible inside the admin desk.
              </p>
              <Link href="/request-item" className="mt-4 inline-block bg-marine px-5 py-2.5 text-sm text-porcelain hover:bg-marine-soft">
                Open request form
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
