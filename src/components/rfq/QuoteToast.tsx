"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useRfqBasket } from "@/context/RfqBasketContext";
import { ProductImage } from "@/components/ui/ProductImage";
import type { Product } from "@/data/initialProducts";

/** Ids already saved in this browser, so restoring them is not announced. */
function savedIds(): string[] {
  try {
    const list = JSON.parse(localStorage.getItem("eshayat_rfq_basket") || "[]");
    return Array.isArray(list) ? list.map((i) => i?.product?.id).filter(Boolean) : [];
  } catch {
    return [];
  }
}

/** Confirms an item went into the quote list, with a way to open the list. */
export function QuoteToast() {
  const { t } = useLanguage();
  const { items, isOpen, setIsOpen } = useRfqBasket();
  const known = useRef<Set<string> | null>(null);
  const seen = useRef<typeof items | null>(null);
  const [added, setAdded] = useState<Product | null>(null);

  useEffect(() => {
    if (seen.current === items) return;
    seen.current = items;
    const ids = items.map((i) => i.product.id);
    const before = known.current;
    known.current = new Set(before ? ids : [...ids, ...savedIds()]);
    if (!before) return;
    const fresh = items.find((i) => !before.has(i.product.id));
    if (fresh) setAdded(fresh.product);
  }, [items]);

  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(null), 4000);
    return () => clearTimeout(timer);
  }, [added]);

  return (
    <div
      role="status"
      className="no-print pointer-events-none fixed inset-x-0 bottom-[74px] z-50 flex justify-center px-4 lg:bottom-6 lg:justify-end lg:px-6"
    >
      {added && !isOpen && (
        <div className="pointer-events-auto flex w-full max-w-[400px] animate-[toast-in_0.2s_ease-out] items-center gap-3 rounded-card bg-white p-3 shadow-[0_8px_32px_rgb(15_30_70/0.24)]">
          <span className="relative size-12 shrink-0 overflow-hidden rounded">
            <ProductImage product={added} sizes="48px" />
          </span>
          <span className="min-w-0 grow text-[14px] leading-snug">
            <span className="block font-semibold text-ink">
              {t({ en: "Added to your quote list", bn: "কোটেশন লিস্টে যোগ হয়েছে" })}
            </span>
            <span className="block truncate">{t(added.title)}</span>
          </span>
          <button
            type="button"
            onClick={() => {
              setAdded(null);
              setIsOpen(true);
            }}
            className="btn btn-tint shrink-0"
          >
            {t({ en: "View list", bn: "লিস্ট দেখুন" })}
          </button>
        </div>
      )}
    </div>
  );
}
