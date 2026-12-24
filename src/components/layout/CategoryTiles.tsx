"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { CATEGORIES, catalogueHref } from "@/data/categories";

/** Grey band with one square photo per category, used where a page runs out. */
export function CategoryTiles() {
  const { t } = useLanguage();
  return (
    <section className="bg-panel py-10 sm:py-12">
      <div className="wrap">
        <h2 className="text-center text-[21px] font-bold uppercase text-ink">
          {t({ en: "Product categories", bn: "পণ্যের বিভাগ" })}
        </h2>
        <ul className="mt-7 grid grid-cols-2 gap-x-[15px] gap-y-6 sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-5">
          {CATEGORIES.map((c) => (
            <li key={c.id}>
              <Link href={catalogueHref(c.id)} className="group block text-center">
                <span className="relative block aspect-square bg-white">
                  <Image
                    src={c.photo}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 190px, 45vw"
                    className="object-contain p-5 transition-transform duration-200 group-hover:scale-105"
                  />
                </span>
                <span className="mt-3 block text-[15px] font-bold uppercase text-ink group-hover:text-brand">
                  {t(c.label)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
