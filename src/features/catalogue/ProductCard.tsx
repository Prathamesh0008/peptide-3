"use client";

import Image from "next/image";
import Link from "next/link";
import { useStore } from "@/components/providers/StoreProviders";
import { formatInr } from "@/lib/money";
import type { ProductRecord } from "@/server/queries";

export function ProductCard({
  product,
  topicSlug,
}: {
  product: ProductRecord;
  topicSlug?: string;
}) {
  const { addItem } = useStore();
  const primary = product.variants.find((v) => v.stockQty > 0) ?? product.variants[0];
  if (!primary) return null;
  const href = topicSlug
    ? `/products/${product.slug}?topic=${encodeURIComponent(topicSlug)}`
    : `/products/${product.slug}`;

  return (
    <article className="group flex h-full flex-col border border-rule bg-white transition-colors hover:border-marine">
      <Link href={href} className="relative aspect-[4/5] w-full overflow-hidden border-b border-rule bg-paper-sage">
        <Image
          src={product.imageUrl}
          alt={`${product.name} editorial plate`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
        <span className="absolute left-3 top-3 bg-porcelain/95 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-marine border border-rule">
          {product.shortCode}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-sage">
          {product.categoryName} · {product.document?.status === "available" ? "Sample PDF" : "Doc pending"}
        </p>
        <h3 className="mt-1.5 font-serif text-xl leading-snug text-marine">
          <Link href={href} className="hover:underline underline-offset-4">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ink-muted">
          {product.shortDescription}
        </p>
        <div className="mt-auto flex items-end justify-between gap-3 border-t border-rule pt-4 mt-5">
          <div>
            <span className="block font-serif text-xl text-marine tabular-nums">
              {formatInr(primary.pricePaise)}
            </span>
            <span className={`text-[11px] ${product.inStock ? "text-sage" : "text-amber-800"}`}>
              {product.inStock ? `${primary.label} · In stock` : "Currently unavailable"}
            </span>
          </div>
          {product.inStock ? (
            <button
              type="button"
              onClick={() =>
                addItem({
                  variantId: primary.id,
                  productId: product.id,
                  productSlug: product.slug,
                  productName: product.name,
                  variantLabel: primary.label,
                  sku: primary.sku,
                  imageUrl: product.imageUrl,
                  unitPricePaise: primary.pricePaise,
                })
              }
              className="border border-marine px-3 py-1.5 text-xs font-medium text-marine hover:bg-marine hover:text-porcelain transition-colors"
            >
              Add entry
            </button>
          ) : (
            <Link href={`${href}#documents`} className="text-xs font-medium text-marine underline underline-offset-4">
              View status
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
