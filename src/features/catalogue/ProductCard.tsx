"use client";

import Image from "next/image";
import Link from "next/link";
import { useStore } from "@/components/providers/StoreProviders";
import { formatInr } from "@/lib/money";
import type { ProductRecord } from "@/server/queries";

export function ProductCard({ product, topicSlug }: { product: ProductRecord; topicSlug?: string }) {
  const { addItem } = useStore();
  const primary = product.variants.find((v) => v.stockQty > 0) ?? product.variants[0];
  if (!primary) return null;
  const href = topicSlug ? `/products/${product.slug}?topic=${encodeURIComponent(topicSlug)}` : `/products/${product.slug}`;

  return (
    <article className="glass-card group flex h-full flex-col overflow-hidden rounded-2xl transition-all hover:border-sage">
      <Link href={href} className="relative aspect-square w-full overflow-hidden bg-marine-soft">
        <Image
          src={product.imageUrl}
          alt={`${product.name} studio photograph`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-marine/90 px-4 py-2 font-mono text-xs font-semibold uppercase text-porcelain backdrop-blur-md">
          {product.shortCode}
        </span>
      </Link>
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-sage">
            {product.categoryName} · {product.document?.status === "available" ? "Sample PDF" : "Pending"}
          </p>
          <h3 className="font-serif text-2xl text-porcelain">
            <Link href={href} className="hover:text-sage">{product.name}</Link>
          </h3>
          <p className="line-clamp-2 text-base text-ink-muted">{product.shortDescription}</p>
        </div>
        <div className="mt-auto flex items-end justify-between gap-4 border-t border-rule pt-4">
          <div>
            <span className="block font-serif text-2xl text-porcelain tabular-nums">{formatInr(primary.pricePaise)}</span>
            <span className={`text-xs ${product.inStock ? "text-sage" : "text-amber-300"}`}>
              {product.inStock ? primary.label : "Unavailable"}
            </span>
          </div>
          {product.inStock ? (
            <button
              type="button"
              onClick={() => addItem({
                variantId: primary.id, productId: product.id, productSlug: product.slug,
                productName: product.name, variantLabel: primary.label, sku: primary.sku,
                imageUrl: product.imageUrl, unitPricePaise: primary.pricePaise,
              })}
              className="rounded-full bg-porcelain px-6 py-2 text-xs font-semibold text-marine transition-colors hover:bg-sage"
            >
              Quick add
            </button>
          ) : (
            <Link href={`${href}#documents`} className="text-xs font-semibold text-sage underline underline-offset-4">
              View status
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
