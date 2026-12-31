"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Download, FileWarning, Minus, Plus } from "lucide-react";
import { useStore } from "@/components/providers/StoreProviders";
import { faqGroups, type ResearchTopic } from "@/content/site-content";
import { formatInr, getTierForQty } from "@/lib/money";
import type { ProductRecord } from "@/server/queries";
import { ProductCard } from "@/features/catalogue/ProductCard";

const SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "specifications", label: "Specifications" },
  { id: "documents", label: "Documents" },
  { id: "glossary", label: "Glossary" },
  { id: "sources", label: "Sources" },
  { id: "faqs", label: "FAQs" },
] as const;

export function ProductDetailView({
  product,
  related,
  topic,
}: {
  product: ProductRecord;
  related: ProductRecord[];
  topic: ResearchTopic | null;
}) {
  const { addItem } = useStore();
  const initialVariant = product.variants.find((v) => v.stockQty > 0) ?? product.variants[0]!;
  const [selectedId, setSelectedId] = useState(initialVariant.id);
  const [qty, setQty] = useState(1);
  const [restockEmail, setRestockEmail] = useState("");
  const [restockMsg, setRestockMsg] = useState<string | null>(null);

  const variant = product.variants.find((v) => v.id === selectedId) ?? initialVariant;
  const soldOut = variant.stockQty === 0;
  const tier = getTierForQty(qty);
  const lineSub = variant.pricePaise * qty;
  const lineTotal = lineSub - Math.round((lineSub * tier.discountPercent) / 100);

  async function submitRestock(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "restock",
        email: restockEmail,
        variantId: variant.id,
        subject: `Restock: ${product.name} (${variant.label})`,
      }),
    });
    const d = await res.json();
    setRestockMsg(res.ok ? d.message : d.error || "Could not save alert.");
    if (res.ok) setRestockEmail("");
  }

  return (
    <div className="space-y-12 pb-20 lg:pb-0">
      {topic ? (
        <Link
          href={`/topics/${topic.slug}`}
          className="inline-flex items-center gap-2 border border-rule bg-marine-soft/80 px-4 py-2 text-xs font-medium text-porcelain hover:border-marine"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Return to topic {topic.index}: {topic.title}
        </Link>
      ) : null}

      {/* Top split: plate + buy controls */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="relative aspect-square w-full overflow-hidden border border-rule bg-marine-soft/80">
            <Image
              src={product.imageUrl}
              alt={`${product.name} plate illustration`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 480px"
              className="object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-sage">
            {product.shortCode} · {product.categoryName}
          </p>
          <h1 className="mt-2 font-serif text-5xl leading-tight text-porcelain sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted">
            {product.shortDescription}
          </p>

          <div className="mt-6 border border-rule bg-marine-soft p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <div className="flex items-baseline gap-4">
                <span className="font-serif text-2xl text-porcelain tabular-nums">
                  {formatInr(variant.pricePaise)}
                </span>
                {variant.compareAtPaise && variant.compareAtPaise > variant.pricePaise ? (
                  <span className="text-base text-ink-muted line-through tabular-nums">
                    {formatInr(variant.compareAtPaise)}
                  </span>
                ) : null}
              </div>
              <span className={`font-mono text-xs ${soldOut ? "text-red-300" : variant.stockQty <= variant.lowStockThreshold ? "text-amber-300" : "text-sage"}`}>
                {soldOut ? "Unavailable" : variant.stockQty <= variant.lowStockThreshold ? `Low stock (${variant.stockQty})` : `In stock (${variant.stockQty})`}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {product.variants.map((v) => {
                const active = v.id === variant.id;
                return (
                  <button
                    key={v.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => { setSelectedId(v.id); setQty(1); setRestockMsg(null); }}
                    className={`border px-4 py-2 text-xs transition-colors ${
                      active
                        ? "border-marine bg-marine text-porcelain"
                        : "border-rule bg-porcelain text-marine hover:border-marine"
                    }`}
                  >
                    {v.label} · {v.stockQty === 0 ? "Sold out" : formatInr(v.pricePaise)}
                  </button>
                );
              })}
            </div>

            {soldOut ? (
              <form onSubmit={submitRestock} className="mt-6 border border-rule bg-marine-soft/80 p-4">
                <p className="text-xs font-semibold text-porcelain">Request restock alert (demo)</p>
                <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                  <input type="email" required value={restockEmail} onChange={(e) => setRestockEmail(e.target.value)} placeholder="reader@example.com" className="flex-1 border border-rule bg-marine-soft px-4 py-2 text-base" />
                  <button type="submit" className="bg-sage px-4 py-2 text-xs font-medium text-marine font-semibold">Notify me</button>
                </div>
                {restockMsg ? <p role="status" className="mt-2 text-xs text-sage">{restockMsg}</p> : null}
              </form>
            ) : (
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <div className="inline-flex items-center border border-rule bg-marine-soft text-porcelain">
                  <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity" className="p-2 hover:bg-marine-soft/80"><Minus className="h-4 w-4" /></button>
                  <span className="min-w-[2.5rem] text-center text-base font-medium tabular-nums">{qty}</span>
                  <button type="button" onClick={() => setQty((q) => Math.min(variant.stockQty, q + 1))} aria-label="Increase quantity" className="p-2 hover:bg-marine-soft/80"><Plus className="h-4 w-4" /></button>
                </div>
                <button
                  type="button"
                  onClick={() => addItem({
                    variantId: variant.id, productId: product.id, productSlug: product.slug,
                    productName: product.name, variantLabel: variant.label, sku: variant.sku,
                    imageUrl: product.imageUrl, unitPricePaise: variant.pricePaise,
                  }, qty, true)}
                  className="flex-1 bg-sage px-6 py-4 text-base font-semibold text-marine hover:bg-porcelain"
                >
                  Add {qty} to folio cart · {formatInr(lineTotal)}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Accessible mobile contents menu */}
      <details className="border border-rule bg-marine-soft/80 p-4 lg:hidden">
        <summary className="cursor-pointer font-mono text-xs font-semibold uppercase tracking-[0.16em] text-porcelain">
          Contents index
        </summary>
        <ul className="mt-4 grid grid-cols-2 gap-2 text-base">
          {SECTIONS.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="text-porcelain underline underline-offset-4">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </details>

      {/* Desktop sticky section index + linkable monograph body */}
      <div className="grid grid-cols-1 gap-10 border-t border-rule pt-10 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">
          <nav aria-label="Product sections" className="sticky top-24 border-l border-rule pl-6">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-sage">Contents</p>
            <ul className="mt-4 space-y-2.5 text-base">
              {SECTIONS.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-ink-muted hover:text-porcelain hover:underline underline-offset-4">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <div className="space-y-12 lg:col-span-9">
          <section id="overview" className="scroll-mt-24">
            <h2 className="font-serif text-2xl text-porcelain">Overview</h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">{product.description}</p>
          </section>

          <section id="specifications" className="scroll-mt-24 border-t border-rule pt-8">
            <h2 className="font-serif text-2xl text-porcelain">Specifications</h2>
            <dl className="mt-4 divide-y divide-rule border-y border-rule text-base">
              {Object.entries(product.specs).map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 py-4">
                  <dt className="text-ink-muted">{k}</dt>
                  <dd className="font-medium text-porcelain">{v}</dd>
                </div>
              ))}
              <div className="flex justify-between gap-4 py-4">
                <dt className="text-ink-muted">Active Variant SKU</dt>
                <dd className="font-mono text-porcelain">{variant.sku}</dd>
              </div>
            </dl>
          </section>

          <section id="documents" className="scroll-mt-24 border-t border-rule pt-8">
            <h2 className="font-serif text-2xl text-porcelain">Documents</h2>
            {product.document?.status === "available" ? (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border border-rule bg-marine-soft/80 p-6">
                <div>
                  <p className="font-mono text-xs font-semibold text-porcelain">{product.document.batchCode}</p>
                  <p className="mt-1 text-xs text-ink-muted">
                    {product.document.purityDemoValue} · Issued {product.document.issuedDate} · Watermarked sample
                  </p>
                </div>
                <a href={`/api/documents/${product.document.id}/pdf`} className="inline-flex items-center gap-2 bg-sage px-4 py-2 text-xs font-medium text-marine font-semibold">
                  <Download className="h-3.5 w-3.5" />
                  Download Sample PDF
                </a>
              </div>
            ) : (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border border-amber-700/30 bg-amber-950/60 p-6 text-base text-amber-200">
                <div className="flex items-start gap-2">
                  <FileWarning className="mt-0.5 h-4 w-4 shrink-0" />
                  <p>Evidence omitted honestly: no downloadable sample PDF is currently attached for this entry.</p>
                </div>
                <Link href={`/documents?request=${encodeURIComponent(product.batchCode || product.shortCode)}`} className="text-xs font-semibold underline underline-offset-4">
                  Request document
                </Link>
              </div>
            )}
          </section>

          <section id="glossary" className="scroll-mt-24 border-t border-rule pt-8">
            <h2 className="font-serif text-2xl text-porcelain">Glossary</h2>
            <dl className="mt-4 space-y-4">
              {(topic?.glossaryTerms ?? [{ term: "Synthetic Placeholder", definition: "A fictional catalogue value created solely for local storefront demonstration." }]).map((g) => (
                <div key={g.term} className="border-l-2 border-sage pl-4">
                  <dt className="font-serif text-base text-porcelain">{g.term}</dt>
                  <dd className="mt-1 text-base text-ink-muted">{g.definition}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="sources" className="scroll-mt-24 border-t border-rule pt-8">
            <h2 className="font-serif text-2xl text-porcelain">Sources</h2>
            <p className="mt-4 text-base text-ink-muted">
              No external clinical or efficacy publications are cited for fictional demonstration entries.
            </p>
            <ul className="mt-4 space-y-2 text-xs text-ink-muted">
              {(topic?.sources ?? [{ code: "REF-INDEX", note: "Internal reference specification sheet (sample)." }]).map((s) => (
                <li key={s.code}>
                  <span className="font-mono font-semibold text-porcelain">{s.code}</span> — {s.note}
                </li>
              ))}
            </ul>
          </section>

          <section id="faqs" className="scroll-mt-24 border-t border-rule pt-8">
            <h2 className="font-serif text-2xl text-porcelain">FAQs</h2>
            <div className="mt-4 space-y-4">
              {faqGroups.flatMap((g) => g.items).map((item) => (
                <div key={item.q} className="border-b border-rule pb-4">
                  <h3 className="font-serif text-base text-porcelain">{item.q}</h3>
                  <p className="mt-1 text-base text-ink-muted">{item.a}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {related.length > 0 ? (
        <section className="border-t border-rule pt-12">
          <h2 className="font-serif text-2xl text-porcelain">Related folio entries</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r) => (
              <ProductCard key={r.id} product={r} topicSlug={topic?.slug} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
