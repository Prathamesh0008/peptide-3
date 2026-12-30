"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { researchTopics } from "@/content/site-content";
import { MOTION, gsap, useGSAP, usePrefersReducedMotion } from "@/lib/motion";
import { formatInr } from "@/lib/money";
import type { ProductRecord } from "@/server/queries";

export function TopicIndexSection({ products }: { products: ProductRecord[] }) {
  const [selectedSlug, setSelectedSlug] = useState(researchTopics[0]!.slug);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = usePrefersReducedMotion();

  const activeTopic =
    researchTopics.find((t) => t.slug === selectedSlug) ?? researchTopics[0]!;
  const relatedProducts = products.filter((p) =>
    activeTopic.productSlugs.includes(p.slug)
  );

  useGSAP(
    () => {
      if (prefersReduced || !panelRef.current) return;
      // Brief masked reveal on topic change; remains completely visible with reduced motion.
      gsap.fromTo(
        panelRef.current,
        { clipPath: "inset(0 0 12% 0)", opacity: 0.72, y: 10 },
        {
          clipPath: "inset(0 0 0% 0)",
          opacity: 1,
          y: 0,
          duration: 0.48,
          ease: MOTION.easeOut,
          clearProps: "clipPath,transform",
        }
      );
    },
    { scope: panelRef, dependencies: [selectedSlug, prefersReduced] }
  );

  return (
    <section id="topics" className="border-y border-rule bg-paper-sage/55 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-rule pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-sage">
              Interactive Subject Index
            </p>
            <h2 className="mt-2 font-serif text-3xl text-marine sm:text-4xl">
              Begin from a research topic
            </h2>
          </div>
          <Link href="/topics" className="text-sm font-medium text-marine underline underline-offset-4 hover:text-sage">
            View full topic directory
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Keyboard & touch topic list */}
          <div
            role="tablist"
            aria-label="Research topic index"
            aria-orientation="vertical"
            className="divide-y divide-rule border-y border-rule lg:col-span-4"
          >
            {researchTopics.map((topic, idx) => {
              const selected = topic.slug === activeTopic.slug;
              return (
                <button
                  key={topic.slug}
                  role="tab"
                  type="button"
                  id={`topic-tab-${topic.slug}`}
                  aria-selected={selected}
                  aria-controls={`topic-panel-${topic.slug}`}
                  onClick={() => setSelectedSlug(topic.slug)}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
                      e.preventDefault();
                      setSelectedSlug(
                        researchTopics[(idx + 1) % researchTopics.length]!.slug
                      );
                    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
                      e.preventDefault();
                      setSelectedSlug(
                        researchTopics[
                          (idx - 1 + researchTopics.length) % researchTopics.length
                        ]!.slug
                      );
                    }
                  }}
                  className={`flex w-full items-start gap-4 px-4 py-4 text-left transition-colors ${
                    selected
                      ? "bg-marine text-porcelain"
                      : "bg-transparent text-ink hover:bg-white/70"
                  }`}
                >
                  <span
                    className={`font-mono text-xs mt-1 ${
                      selected ? "text-paper-sage" : "text-sage"
                    }`}
                  >
                    {topic.index}
                  </span>
                  <span>
                    <span className="block font-serif text-lg leading-snug">
                      {topic.shortTitle}
                    </span>
                    <span
                      className={`mt-1 block text-xs line-clamp-2 ${
                        selected ? "text-porcelain/80" : "text-ink-muted"
                      }`}
                    >
                      {topic.summary}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Illustrated panel + related items */}
          <div
            ref={panelRef}
            role="tabpanel"
            id={`topic-panel-${activeTopic.slug}`}
            aria-labelledby={`topic-tab-${activeTopic.slug}`}
            className="grid grid-cols-1 gap-6 border border-rule bg-white p-6 md:grid-cols-12 lg:col-span-8 sm:p-8"
          >
            <div className="md:col-span-5">
              <div className="relative aspect-square w-full overflow-hidden border border-rule bg-paper-sage">
                <Image
                  src={activeTopic.image}
                  alt={activeTopic.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 320px"
                  className="object-cover"
                />
              </div>
              <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-rule pt-4 text-xs">
                {activeTopic.highlights.map((h) => (
                  <div key={h.label}>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                      {h.label}
                    </dt>
                    <dd className="mt-0.5 font-medium text-marine">{h.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="flex flex-col md:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-sage">
                Topic {activeTopic.index} · Monograph Brief
              </p>
              <h3 className="mt-2 font-serif text-3xl text-marine">
                {activeTopic.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {activeTopic.context}
              </p>

              <div className="mt-6 border-t border-rule pt-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                  Related catalogue entries
                </p>
                <ul className="mt-3 divide-y divide-rule">
                  {relatedProducts.map((p) => (
                    <li key={p.id}>
                      <Link
                        href={`/products/${p.slug}?topic=${encodeURIComponent(activeTopic.slug)}`}
                        className="group flex items-center justify-between gap-4 py-3 text-sm"
                      >
                        <div>
                          <p className="font-serif text-base text-marine group-hover:underline underline-offset-4">
                            {p.name}
                          </p>
                          <p className="font-mono text-[11px] text-ink-muted">
                            {p.shortCode} · {p.inStock ? "In stock" : "Restock alert"}
                          </p>
                        </div>
                        <span className="shrink-0 font-mono text-xs font-medium text-marine tabular-nums">
                          From {formatInr(p.minPricePaise)} →
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto pt-5">
                <Link
                  href={`/topics/${activeTopic.slug}`}
                  className="inline-flex items-center gap-2 bg-marine px-5 py-2.5 text-sm text-porcelain hover:bg-marine-soft"
                >
                  <span>Open topic folio</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
