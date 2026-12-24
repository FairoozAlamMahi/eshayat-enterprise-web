"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { ProductCard } from "@/components/products/ProductCard";
import type { Product } from "@/data/initialProducts";

export function ProductCarousel({ products, label }: { products: Product[]; label: string }) {
  const { t } = useLanguage();
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () =>
      setEdge({
        start: el.scrollLeft < 8,
        end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8,
      });
    update();
    el.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, [products.length]);

  const move = (direction: 1 | -1) => {
    const el = track.current;
    if (el) el.scrollBy({ left: direction * el.clientWidth * 0.9, behavior: "smooth" });
  };
  const arrow =
    "absolute top-[38%] z-10 hidden size-11 place-items-center rounded-full bg-white text-ink shadow-[0_2px_12px_rgb(15_30_70/0.2)] hover:bg-brand hover:text-white disabled:invisible sm:grid";

  return (
    <div className="relative">
      <ul
        ref={track}
        aria-label={label}
        className="no-scrollbar -my-2 flex snap-x snap-mandatory gap-[10px] overflow-x-auto py-2 sm:gap-5"
      >
        {products.map((p) => (
          <li
            key={p.id}
            className="w-[calc(50%-5px)] shrink-0 snap-start sm:w-[calc(33.33%-14px)] lg:w-[calc(25%-15px)]"
          >
            <ProductCard product={p} />
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={() => move(-1)}
        disabled={edge.start}
        aria-label={t({ en: "Previous", bn: "আগের" })}
        className={`${arrow} -left-3`}
      >
        <ChevronLeft className="size-5" />
      </button>
      <button
        type="button"
        onClick={() => move(1)}
        disabled={edge.end}
        aria-label={t({ en: "Next", bn: "পরের" })}
        className={`${arrow} -right-3`}
      >
        <ChevronRight className="size-5" />
      </button>
    </div>
  );
}
