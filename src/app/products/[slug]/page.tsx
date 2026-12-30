import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { researchTopics } from "@/content/site-content";
import { ProductDetailView } from "@/features/product/ProductDetailView";
import { getProductBySlug, getRelatedProducts } from "@/server/queries";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getProductBySlug(slug);
  return { title: p?.name ?? "Entry not found" };
}

export default async function ProductPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { slug } = await params;
  const sp = await searchParams;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const topicParam = typeof sp.topic === "string" ? sp.topic : "";
  const topic =
    researchTopics.find((t) => t.slug === topicParam) ??
    researchTopics.find((t) => t.productSlugs.includes(product.slug)) ??
    null;

  const related = getRelatedProducts(product, 4);

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          ...(topic ? [{ label: topic.shortTitle, href: `/topics/${topic.slug}` }] : [{ label: "Catalogue", href: "/shop" }]),
          { label: product.shortCode },
        ]}
      />
      <ProductDetailView product={product} related={related} topic={topic} />
    </section>
  );
}
