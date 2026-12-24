"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { ProductImage } from "@/components/ui/ProductImage";
import { QuietActions } from "@/components/products/ProductActions";
import { StepArrows } from "@/components/products/StepArrows";
import type { Product } from "@/data/initialProducts";

/** Lime-framed box that shows one product at a time, large. */
export function ShowcaseBox({ title, products }: { title: string; products: Product[] }) {
  const { t } = useLanguage();
  const [index, setIndex] = useState(0);
  if (products.length === 0) return null;
  const product = products[index % products.length];
  const href = `/products/${product.slug}`;

  return (
    <section
      aria-roledescription="carousel"
      aria-label={title}
      className="flex min-w-0 flex-col border-2 border-lime-dark p-4 sm:p-5"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-[20px] font-semibold text-ink">{title}</h2>
        {products.length > 1 && (
          <StepArrows of={title} onStep={(by) => setIndex((i) => (i + by + products.length) % products.length)} />
        )}
      </div>
      <div aria-live="polite" className="flex grow flex-col">
        <Link
          key={product.id}
          href={href}
          tabIndex={-1}
          aria-hidden="true"
          className="relative my-4 block min-h-[300px] grow sm:min-h-[400px]"
        >
          <ProductImage product={product} sizes="(min-width: 1024px) 560px, 92vw" />
        </Link>
        <h3 className="text-[16px] font-semibold leading-snug text-ink">
          <Link href={href} className="hover:text-brand">
            {t(product.title)}
          </Link>
        </h3>
        <p className="mt-1 text-[14px] text-quiet">{product.model}</p>
        <QuietActions product={product} className="mt-2 border-t border-line pt-1" />
      </div>
    </section>
  );
}

/** Grey side panel: a short heading, one product, dots. */
export function SidePanel({ title, text, products }: { title: string; text: string; products: Product[] }) {
  const { t } = useLanguage();
  const [index, setIndex] = useState(0);
  if (products.length === 0) return null;
  const product = products[index % products.length];
  const href = `/products/${product.slug}`;

  return (
    <section
      aria-roledescription="carousel"
      aria-label={title}
      className="flex min-w-0 flex-col items-center justify-center bg-panel px-6 py-9 text-center"
    >
      <h2 className="text-[20px] font-semibold text-ink">{title}</h2>
      <p className="mt-1 text-[15px]">{text}</p>
      <div aria-live="polite" className="w-full">
        <Link
          key={product.id}
          href={href}
          tabIndex={-1}
          aria-hidden="true"
          className="relative mx-auto mt-6 block aspect-square w-full max-w-[250px] bg-white"
        >
          <ProductImage product={product} sizes="250px" inset="p-4" />
        </Link>
        <h3 className="mx-auto mt-4 flex min-h-[42px] max-w-[280px] items-start justify-center text-[14px] font-semibold leading-[1.45] text-ink">
          <Link href={href} className="line-clamp-2 hover:text-brand">
            {t(product.title)}
          </Link>
        </h3>
      </div>
      {products.length > 1 && (
        <div className="mt-3 flex justify-center">
          {products.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={t(p.title)}
              aria-current={i === index}
              className="group/dot grid size-7 place-items-center"
            >
              <span className="block size-[10px] rounded-full border-2 border-[#7d8672] group-hover/dot:border-ink group-aria-[current=true]/dot:border-ink group-aria-[current=true]/dot:bg-ink" />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
