import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { researchTopics } from "@/content/site-content";
import { ProductCard } from "@/features/catalogue/ProductCard";
import { getProducts } from "@/server/queries";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const topic = researchTopics.find((t) => t.slug === slug);
  return { title: topic?.title ?? "Topic" };
}

export default async function TopicDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const topic = researchTopics.find((t) => t.slug === slug);
  if (!topic) notFound();

  const related = getProducts().filter((p) => topic.productSlugs.includes(p.slug));

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Topics", href: "/topics" }, { label: topic.shortTitle }]} />
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-sage">Topic {topic.index}</p>
          <h1 className="mt-2 font-serif text-5xl text-porcelain">{topic.title}</h1>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">{topic.summary}</p>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">{topic.context}</p>
          <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-rule py-4 sm:grid-cols-4">
            {topic.highlights.map((h) => (
              <div key={h.label}>
                <dt className="font-mono text-xs uppercase text-ink-muted">{h.label}</dt>
                <dd className="mt-0.5 text-base font-semibold text-porcelain">{h.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="lg:col-span-5">
          <div className="relative aspect-square w-full overflow-hidden border border-rule bg-marine-soft/80">
            <Image src={topic.image} alt={topic.imageAlt} fill priority sizes="480px" className="object-cover" />
          </div>
        </div>
      </div>

      <h2 className="mt-16 font-serif text-2xl text-porcelain">Linked catalogue entries</h2>
      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {related.map((p) => (
          <ProductCard key={p.id} product={p} topicSlug={topic.slug} />
        ))}
      </div>
    </section>
  );
}
