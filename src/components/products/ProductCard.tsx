"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { ProductImage } from "@/components/ui/ProductImage";
import { QuietActions } from "@/components/products/ProductActions";
import type { Product } from "@/data/initialProducts";

/** How an item is supplied, when it is not simply on the shelf. */
export function useSupplyNote(product: Product): string | null {
  const { t } = useLanguage();
  if (product.status === "available_bulk") return t({ en: "Bulk order", bn: "বাল্ক অর্ডার" });
  if (product.status === "custom_sourcing") return t({ en: "Supplied to order", bn: "অর্ডারে সরবরাহ" });
  return null;
}

/** Square tile: photo, title, the lead standard, two quiet actions. */
export function ProductCard({
  product,
  priority,
  sizes = "(min-width: 1024px) 200px, 48vw",
}: {
  product: Product;
  priority?: boolean;
  sizes?: string;
}) {
  const { t } = useLanguage();
  const supply = useSupplyNote(product);
  const href = `/products/${product.slug}`;

  return (
    <article className="card group flex h-full min-w-0 flex-col transition-shadow duration-200 hover:shadow-[0_2px_14px_rgb(30_45_10/0.24)]">
      <Link href={href} tabIndex={-1} aria-hidden="true" className="relative block aspect-square overflow-hidden">
        <ProductImage
          product={product}
          sizes={sizes}
          priority={priority}
          inset="p-[7%]"
          className="transition-transform duration-300 ease-out group-hover:scale-[1.04]"
        />
      </Link>
      <div className="flex grow flex-col px-3 pb-1 pt-3 xl:px-4">
        <h3 className="text-[14px] font-semibold leading-[1.4] text-ink">
          <Link href={href} className="line-clamp-3 hover:text-brand">
            {t(product.title)}
          </Link>
        </h3>
        <p className="mb-2 mt-1 line-clamp-1 text-[13px] text-quiet">{supply ?? product.certifications[0]}</p>
        <QuietActions product={product} className="mt-auto border-t border-line pt-[2px]" />
      </div>
    </article>
  );
}
