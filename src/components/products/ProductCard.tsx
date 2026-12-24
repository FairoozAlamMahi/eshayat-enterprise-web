"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { ProductImage } from "@/components/ui/ProductImage";
import { AddToQuoteButton, WhatsAppButton } from "@/components/products/ProductActions";
import type { Product } from "@/data/initialProducts";

const pill = "rounded-full px-[9px] py-[2px] text-[11px] font-semibold leading-[18px] text-white sm:px-[11px] sm:py-[3px] sm:text-[12px]";

/** Labels over the photo: the lead certification, and how it is supplied. */
export function ProductPills({ product, className = "" }: { product: Product; className?: string }) {
  const { t } = useLanguage();
  return (
    <div className={`pointer-events-none flex flex-col items-start gap-[6px] ${className}`}>
      {product.certifications[0] && product.status !== "custom_sourcing" && (
        <span className={`${pill} bg-brand`}>{product.certifications[0]}</span>
      )}
      {product.status === "available_bulk" && (
        <span className={`${pill} bg-signal`}>{t({ en: "Bulk order", bn: "বাল্ক অর্ডার" })}</span>
      )}
      {product.status === "custom_sourcing" && (
        <span className={`${pill} bg-signal`}>{t({ en: "Supplied to order", bn: "অর্ডারে সরবরাহ" })}</span>
      )}
    </div>
  );
}

export function ProductCard({
  product,
  stacked = false,
  priority,
  sizes = "(min-width: 1024px) 24vw, 48vw",
}: {
  product: Product;
  /** Buttons on top of each other, for narrow columns. */
  stacked?: boolean;
  priority?: boolean;
  sizes?: string;
}) {
  const { t } = useLanguage();
  const href = `/products/${product.slug}`;

  return (
    <article className="card group relative flex h-full flex-col p-[10px] pb-4 text-center transition-shadow duration-200 hover:shadow-[0_6px_24px_rgb(15_30_70/0.12)] sm:p-[15px] sm:pb-5">
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden="true"
        className="relative block aspect-square overflow-hidden rounded-lg"
      >
        <ProductImage
          product={product}
          sizes={sizes}
          priority={priority}
          inset="p-[4%] pt-[9%]"
          className="transition-transform duration-300 ease-out group-hover:scale-[1.035]"
        />
      </Link>
      <ProductPills product={product} className="absolute left-[10px] top-[10px] sm:left-[15px] sm:top-[15px]" />

      <h3 className="mt-3 text-[14px] font-medium leading-[1.45] text-ink sm:text-[15px]">
        <Link href={href} className="line-clamp-2 hover:text-brand">
          {t(product.title)}
        </Link>
      </h3>
      <p className="mt-1 line-clamp-1 text-[13px] text-quiet sm:text-[14px]" title={product.model}>
        {product.model}
      </p>
      <p className="mb-3 mt-1 text-[14px] font-semibold text-brand-dark">
        {t({ en: "Price on request", bn: "দর জেনে নিন" })}
      </p>
      <div
        className={`mt-auto flex justify-center gap-2 ${
          stacked ? "flex-col items-stretch sm:mx-auto sm:w-[170px]" : "flex-col items-stretch sm:flex-row"
        }`}
      >
        <AddToQuoteButton product={product} />
        <WhatsAppButton product={product} />
      </div>
    </article>
  );
}
