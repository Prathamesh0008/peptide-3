"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { researchTopics } from "@/content/site-content";
import { MOTION, gsap, useGSAP, usePrefersReducedMotion } from "@/lib/motion";
import { formatInr } from "@/lib/money";
import type { ProductRecord } from "@/server/queries";

/* Interactive "Research Snapshots" module matching primepeptide.in radial 4-callout vial layout */
export function TopicIndexSection({ products }: { products: ProductRecord[] }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = usePrefersReducedMotion();

  const activeTopic = researchTopics[selectedIdx] ?? researchTopics[0]!;
  const relatedProducts = products.filter((p) => activeTopic.productSlugs.includes(p.slug));

  useGSAP(
    () => {
      if (prefersReduced || !panelRef.current) return;
      gsap.fromTo(
        panelRef.current,
        { opacity: 0.55, y: 12 },
        { opacity: 1, y: 0, duration: 0.45, ease: MOTION.easeOut, clearProps: "transform,opacity" }
      );
    },
    { scope: panelRef, dependencies: [selectedIdx, prefersReduced] }
  );

  return (
    <section id="topics" className="relative overflow-hidden border-y border-rule bg-marine text-porcelain py-16 lg:py-24">
      <div className="ambient-marine pointer-events-none absolute left-1/2 top-1/2 h-[32rem] w-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <span className="glass-pill rounded-full px-4 py-2 font-mono text-xs uppercase tracking-widest text-sage">
            Research Snapshots · Topic Index
          </span>
          <h2 className="font-serif text-5xl font-medium text-porcelain">
            Explore by research topic
          </h2>
          <p className="max-w-xl text-base text-ink-muted">
            Select a topic pill to update the central studio vial and four structured monograph callouts.
          </p>

          {/* Selector tabs + prev/next arrows */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              aria-label="Previous topic"
              onClick={() => setSelectedIdx((i) => (i - 1 + researchTopics.length) % researchTopics.length)}
              className="glass-pill flex h-10 w-10 items-center justify-center rounded-full text-porcelain hover:border-sage"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <div role="tablist" aria-label="Research topics" className="flex flex-wrap justify-center gap-2">
              {researchTopics.map((topic, idx) => (
                <button
                  key={topic.slug}
                  role="tab"
                  type="button"
                  aria-selected={idx === selectedIdx}
                  onClick={() => setSelectedIdx(idx)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                    idx === selectedIdx ? "bg-porcelain text-marine" : "glass-pill text-ink-muted hover:text-porcelain"
                  }`}
                >
                  {topic.index} · {topic.shortTitle}
                </button>
              ))}
            </div>
            <button
              type="button"
              aria-label="Next topic"
              onClick={() => setSelectedIdx((i) => (i + 1) % researchTopics.length)}
              className="glass-pill flex h-10 w-10 items-center justify-center rounded-full text-porcelain hover:border-sage"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Central studio vial flanked by 4 layered-glass snapshot callout cards */}
        <div ref={panelRef} role="tabpanel" className="mt-12 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-4">
            {activeTopic.highlights.slice(0, 2).map((h) => (
              <div key={h.label} className="glass-surface rounded-2xl p-6">
                <p className="font-mono text-xs uppercase tracking-widest text-sage">{h.label}</p>
                <p className="mt-2 font-serif text-2xl text-porcelain">{h.value}</p>
              </div>
            ))}
          </div>

          <div className="lg:col-span-4">
            <div className="glass-surface rounded-3xl p-4">
              <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-marine-soft">
                <Image
                  src="/images/vial-center.webp"
                  alt={activeTopic.imageAlt}
                  fill
                  sizes="400px"
                  className="object-cover"
                />
              </div>
              <div className="mt-4 flex items-center justify-between px-2">
                <span className="font-serif text-base text-porcelain">{activeTopic.shortTitle}</span>
                <Link href={`/topics/${activeTopic.slug}`} className="text-xs font-semibold text-sage underline underline-offset-4">
                  Open folio →
                </Link>
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-4">
            {activeTopic.highlights.slice(2, 4).map((h) => (
              <div key={h.label} className="glass-surface rounded-2xl p-6">
                <p className="font-mono text-xs uppercase tracking-widest text-sage">{h.label}</p>
                <p className="mt-2 font-serif text-2xl text-porcelain">{h.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Linked products row */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {relatedProducts.map((p) => (
            <Link
              key={p.id}
              href={`/products/${p.slug}?topic=${encodeURIComponent(activeTopic.slug)}`}
              className="glass-card flex items-center justify-between gap-4 rounded-2xl p-6 transition-all hover:border-sage"
            >
              <div>
                <p className="font-mono text-xs text-sage">{p.shortCode}</p>
                <p className="mt-2 font-serif text-base text-porcelain">{p.name}</p>
              </div>
              <span className="shrink-0 font-mono text-xs font-semibold text-porcelain tabular-nums">
                {formatInr(p.minPricePaise)} →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
