"use client";

import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronDown, SlidersHorizontal, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useProducts } from "@/hooks/useProducts";
import { DIVISIONS } from "@/data/divisions";
import { CATEGORIES, catalogueHref, categoryLabel } from "@/data/categories";
import { searchProducts } from "@/lib/searchProducts";
import { trackEvent } from "@/lib/trackClient";
import type { Product, ProductStatus } from "@/data/initialProducts";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Sheet } from "@/components/ui/Sheet";
import { MoreBrandsCard } from "@/components/products/MoreBrandsCard";
import { ProductCard } from "@/components/products/ProductCard";

const STANDARDS = ["EN", "ISO", "CE", "ANSI", "IEC", "ASTM"];
const SUPPLY: ProductStatus[] = ["in_stock", "available_bulk", "custom_sourcing"];

const meets = (p: Product, standard: string) =>
  p.certifications.some((c) => new RegExp(`\\b${standard}\\b`).test(c));

const list = (value: string | null) => (value ? value.split(",").filter(Boolean) : []);

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details open className="group rounded-btn border border-line">
      <summary className="flex min-h-[42px] list-none items-center justify-between px-[15px] text-[15px] font-semibold text-ink [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDown className="size-4 text-quiet transition-transform group-open:rotate-180" />
      </summary>
      <div className="border-t border-line px-2 py-2">{children}</div>
    </details>
  );
}

function CatalogueContent() {
  const { t } = useLanguage();
  const router = useRouter();
  const params = useSearchParams();
  const products = useProducts();
  const [filtersOpen, setFiltersOpen] = useState(false);

  const division = DIVISIONS.find((d) => d.id === params.get("division"));
  const sub = division?.subcategories.find((s) => s.id === params.get("sub"));
  const query = params.get("q")?.trim() ?? "";
  const stdParam = params.get("std");
  const supplyParam = params.get("supply");
  const standards = useMemo(() => list(stdParam), [stdParam]);
  const supply = useMemo(() => list(supplyParam), [supplyParam]);

  useEffect(() => {
    if (division) trackEvent({ type: "division_filter", divisionId: division.id });
  }, [division]);

  const update = useCallback(
    (changes: Record<string, string | null>) => {
      const next = new URLSearchParams(params.toString());
      for (const [key, value] of Object.entries(changes)) {
        if (value) next.set(key, value);
        else next.delete(key);
      }
      const qs = next.toString();
      router.replace(qs ? `/products?${qs}` : "/products", { scroll: false });
    },
    [params, router]
  );

  const toggle = (key: "std" | "supply", current: string[], value: string) =>
    update({
      [key]: (current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value]
      ).join(","),
    });

  /** Everything except the standard and supply filters, for the counts. */
  const inScope = useMemo(
    () =>
      searchProducts(products, query).filter(
        (p) =>
          (!division || p.divisionId === division.id) && (!sub || p.subcategoryId === sub.id)
      ),
    [products, query, division, sub]
  );

  const results = inScope.filter(
    (p) =>
      (standards.length === 0 || standards.some((s) => meets(p, s))) &&
      (supply.length === 0 || supply.includes(p.status))
  );

  const supplyLabel: Record<ProductStatus, string> = {
    in_stock: t({ en: "In stock", bn: "স্টকে আছে" }),
    available_bulk: t({ en: "Bulk order", bn: "বাল্ক অর্ডার" }),
    custom_sourcing: t({ en: "Supplied to order", bn: "অর্ডারে সরবরাহ" }),
  };

  const allProducts = t({ en: "All products", bn: "সকল পণ্য" });
  const title = query
    ? t({ en: `Results for “${query}”`, bn: `“${query}” এর ফলাফল` })
    : sub
      ? t(sub.name)
      : division
        ? t(division.name)
        : allProducts;

  const crumbs: { label: string; href?: string }[] = [
    { label: t({ en: "Home", bn: "হোম" }), href: "/" },
  ];
  if (division || query) crumbs.push({ label: allProducts, href: "/products" });
  if (division && sub) crumbs.push({ label: t(categoryLabel(division.id)), href: catalogueHref(division.id) });
  crumbs.push({
    label: query
      ? t({ en: "Search", bn: "সার্চ" })
      : sub
        ? t(sub.name)
        : division
          ? t(categoryLabel(division.id))
          : allProducts,
  });

  const chosen = [
    ...standards.map((s) => ({ key: "std" as const, value: s, label: s })),
    ...supply.map((s) => ({ key: "supply" as const, value: s, label: supplyLabel[s as ProductStatus] ?? s })),
  ];

  const count =
    results.length === 1
      ? t({ en: "1 product", bn: "১টি পণ্য" })
      : t({ en: `${results.length} products`, bn: `${results.length}টি পণ্য` });

  const option = "flex w-full items-center gap-[10px] rounded px-[7px] py-[7px] text-left text-[14px] hover:bg-brand-wash hover:text-brand-dark";
  const tally = "ml-auto text-[13px] text-quiet";

  const filters = (
    <div className="space-y-[10px]">
      <FilterGroup title={t({ en: "Category", bn: "বিভাগ" })}>
        <ul>
          <li>
            <Link
              href={catalogueHref()}
              aria-current={!division ? "true" : undefined}
              className={`${option} aria-[current]:font-semibold aria-[current]:text-brand-dark`}
            >
              {allProducts}
              <span className={tally}>{products.length}</span>
            </Link>
          </li>
          {DIVISIONS.map((d, i) => (
            <li key={d.id}>
              <Link
                href={catalogueHref(d.id)}
                aria-current={division?.id === d.id && !sub ? "true" : undefined}
                className={`${option} aria-[current]:font-semibold aria-[current]:text-brand-dark`}
              >
                {t(CATEGORIES[i].label)}
                <span className={tally}>{products.filter((p) => p.divisionId === d.id).length}</span>
              </Link>
              {division?.id === d.id && (
                <ul className="mb-1 ml-[7px] border-l border-line pl-2">
                  {d.subcategories.map((s) => (
                    <li key={s.id}>
                      <Link
                        href={catalogueHref(d.id, s.id)}
                        aria-current={sub?.id === s.id ? "true" : undefined}
                        className={`${option} py-[5px] text-[13px] leading-snug aria-[current]:font-semibold aria-[current]:text-brand-dark`}
                      >
                        {t(s.name)}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </FilterGroup>

      <FilterGroup title={t({ en: "Standard", bn: "মানদণ্ড" })}>
        {STANDARDS.map((s) => {
          const n = inScope.filter((p) => meets(p, s)).length;
          if (n === 0 && !standards.includes(s)) return null;
          return (
            <label key={s} className={`${option} cursor-pointer`}>
              <input
                type="checkbox"
                checked={standards.includes(s)}
                onChange={() => toggle("std", standards, s)}
                className="size-4 accent-brand"
              />
              {s}
              <span className={tally}>{n}</span>
            </label>
          );
        })}
      </FilterGroup>

      <FilterGroup title={t({ en: "Availability", bn: "সরবরাহ" })}>
        {SUPPLY.map((s) => {
          const n = inScope.filter((p) => p.status === s).length;
          if (n === 0 && !supply.includes(s)) return null;
          return (
            <label key={s} className={`${option} cursor-pointer`}>
              <input
                type="checkbox"
                checked={supply.includes(s)}
                onChange={() => toggle("supply", supply, s)}
                className="size-4 accent-brand"
              />
              {supplyLabel[s]}
              <span className={tally}>{n}</span>
            </label>
          );
        })}
      </FilterGroup>
    </div>
  );

  return (
    <div className="wrap pt-[10px]">
      <header className="card px-5 py-5 sm:py-[22px]">
        <Breadcrumb items={crumbs} />
        <h1 className="mt-2 text-[24px] font-medium text-ink sm:text-[29px]">{title}</h1>
        {!query && (
          <p className="mt-4 max-w-[1000px] text-ink">
            {division
              ? t(division.description)
              : t({
                  en: "Lab glassware, protective equipment, industrial safety gear, maintenance items and hospital supply. Prices are given on request because they depend on quantity.",
                  bn: "ল্যাব গ্লাসওয়্যার, পিপিই, ইন্ডাস্ট্রিয়াল সেফটি, রক্ষণাবেক্ষণ ও হাসপাতাল সামগ্রী। পরিমাণের ওপর দর নির্ভর করে, তাই অনুরোধে জানানো হয়।",
                })}
          </p>
        )}
        <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-[6px] text-[14px] sm:gap-x-3 sm:text-[15px]">
          {(division
            ? division.subcategories.map((s) => ({
                key: s.id,
                label: t(s.name),
                href: catalogueHref(division.id, s.id),
                on: sub?.id === s.id,
              }))
            : CATEGORIES.map((c) => ({ key: c.id, label: t(c.label), href: catalogueHref(c.id), on: false }))
          ).map((l, i) => (
            <li key={l.key} className={i ? "sm:border-l sm:border-[#c5cddb] sm:pl-3" : ""}>
              <Link href={l.href} className={`text-link ${l.on ? "font-semibold underline underline-offset-3" : ""}`}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </header>

      <div className="mt-5 lg:grid lg:grid-cols-[270px_1fr] lg:items-start lg:gap-5 xl:grid-cols-[310px_1fr]">
        <aside aria-label={t({ en: "Filters", bn: "ফিল্টার" })} className="card no-scrollbar hidden overflow-y-auto p-[10px] pt-[15px] lg:sticky lg:top-[75px] lg:block lg:max-h-[calc(100dvh-90px)]">
          {filters}
        </aside>

        <div>
          <div className="mb-3 flex flex-wrap items-center gap-2 lg:min-h-0">
            <button
              type="button"
              onClick={() => setFiltersOpen(true)}
              className="btn btn-line lg:hidden"
            >
              <SlidersHorizontal className="size-4" />
              {t({ en: "Filters", bn: "ফিল্টার" })}
            </button>
            <p role="status" className="text-[14px]">
              {count}
            </p>
            {chosen.map((c) => (
              <button
                key={c.key + c.value}
                type="button"
                onClick={() => toggle(c.key, c.key === "std" ? standards : supply, c.value)}
                className="flex h-8 items-center gap-1 rounded-full bg-[#dbe7fd] pl-3 pr-2 text-[13px] font-semibold text-brand-dark hover:bg-brand hover:text-white"
              >
                {c.label}
                <X className="size-[14px]" aria-label={t({ en: "Remove filter", bn: "ফিল্টার বাদ দিন" })} />
              </button>
            ))}
            {chosen.length > 1 && (
              <button type="button" onClick={() => update({ std: null, supply: null })} className="text-link px-1 text-[13px]">
                {t({ en: "Clear filters", bn: "ফিল্টার মুছুন" })}
              </button>
            )}
          </div>

          {results.length === 0 && (
            <div className="card mb-5 px-6 py-10 text-center">
              <h2 className="text-[20px] font-medium text-ink">
                {t({ en: "Nothing matches that yet", bn: "মিলে এমন কিছু পাওয়া যায়নি" })}
              </h2>
              <p className="mx-auto mt-2 max-w-[460px]">
                {t({
                  en: "Try a shorter word such as “gloves” or “bottle”, or ask us. We supply many items that are not listed here.",
                  bn: "ছোট শব্দে খুঁজুন, যেমন “gloves” বা “bottle”, অথবা আমাদের জিজ্ঞাসা করুন। তালিকায় নেই এমন অনেক পণ্যও আমরা সরবরাহ করি।",
                })}
              </p>
              <Link href="/products" className="btn btn-brand mt-5">
                {t({ en: "See all products", bn: "সকল পণ্য দেখুন" })}
              </Link>
            </div>
          )}

          <ul className="grid grid-cols-2 gap-[10px] sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
            {results.map((p, i) => (
              <li key={p.id}>
                <ProductCard product={p} stacked priority={i < 4} sizes="(min-width: 1280px) 18vw, (min-width: 768px) 30vw, 48vw" />
              </li>
            ))}
            {results.length > 0 && (
              <li>
                <MoreBrandsCard
                  topic={query || (sub ? sub.name.en : division ? division.name.en : "All products")}
                  title={t({ en: "Not on the list?", bn: "তালিকায় নেই?" })}
                  text={t({
                    en: "Send a model number or photo. We source other brands and sizes to order.",
                    bn: "মডেল নম্বর বা ছবি পাঠান। অন্য ব্র্যান্ড ও সাইজ আমরা অর্ডারে সংগ্রহ করি।",
                  })}
                />
              </li>
            )}
          </ul>
        </div>
      </div>

      <Sheet
        open={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        side="left"
        title={t({ en: "Filters", bn: "ফিল্টার" })}
      >
        <div
          className="grow overflow-y-auto p-[10px]"
          onClick={(e) => (e.target as HTMLElement).closest("a") && setFiltersOpen(false)}
        >
          {filters}
        </div>
        <div className="shrink-0 border-t border-line p-[10px]">
          <button type="button" onClick={() => setFiltersOpen(false)} className="btn btn-brand w-full">
            {t({ en: `Show ${count}`, bn: `${count} দেখুন` })}
          </button>
        </div>
      </Sheet>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense>
      <CatalogueContent />
    </Suspense>
  );
}
