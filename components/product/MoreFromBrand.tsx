"use client";

import Link from "next/link";
import { useRef } from "react";
import { useProducts, type Product } from "@/hooks/useProducts";
import { ProductCard } from "@/components/shared/ProductCard";
import { useDragScroll } from "@/hooks/useDragScroll";
import { RELATED_LIMIT as SHOWN, otherBrandProducts } from "@/lib/relatedProducts";

/**
 * "More from {brand}" on the product page (client report #9): other products of the same brand from the products
 * API (`brand_id`). Cards follow the account's price rules (prices only for approved buyers). No brand: no section.
 */
export function MoreFromBrand({ product }: { product: Product }) {
  const brand = product.brand;
  const trackRef = useRef<HTMLUListElement>(null);
  const dragTrackRef = useDragScroll(trackRef);
  const { data, isLoading, isError } = useProducts(
    { brand_id: brand?.id, per_page: SHOWN + 2 },
    { enabled: !!brand }
  );

  if (!brand || isError) return null;
  const title = `More from ${brand.name}`;
  const others = isLoading ? [] : otherBrandProducts(data?.data ?? [], product);
  const total = data?.meta.total ?? 0;

  return (
    <section aria-labelledby="more-from-brand" aria-busy={isLoading || undefined} data-more-from-brand={isLoading ? "loading" : others.length ? "list" : "empty"} className="px-4 pt-8 md:px-6 lg:px-8">
      <div className="mb-3 flex items-end justify-between gap-4 border-b border-border pb-2.5">
        <h2 id="more-from-brand" className="text-lg font-semibold text-foreground">{title}</h2>
        {total > others.length + 1 && (
          <Link href={`/brand/${brand.id}`} className="shrink-0 text-[12px] font-medium text-primary no-underline hover:text-primary/80">View all</Link>
        )}
      </div>
      {isLoading ? (
        <div className="flex gap-3 overflow-hidden">
          {Array.from({ length: 5 }, (_, i) => (
            <div key={i} className="h-64 w-[44%] shrink-0 animate-pulse rounded-lg bg-muted sm:w-1/3 md:w-1/4 lg:w-1/5" />
          ))}
        </div>
      ) : others.length === 0 ? (
        <p className="text-[13px] text-muted-foreground">
          This is the only {brand.name} product in the catalogue right now.{" "}
          <Link href="/shop" className="font-medium text-primary hover:text-primary/80">Browse all products</Link>
        </p>
      ) : (
        // One swipeable row; mouse users can drag it too (client report #28).
        <ul ref={dragTrackRef} className="grid snap-x snap-mandatory grid-flow-col auto-cols-[44%] gap-3 overflow-x-auto overscroll-x-contain pb-2 sm:auto-cols-[calc((100%-1.5rem)/3)] md:auto-cols-[calc((100%-2.25rem)/4)] lg:auto-cols-[calc((100%-3rem)/5)]">
          {others.map((p) => (
            <li key={p.id} className="snap-start">
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
