"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight, SlidersHorizontal, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useProducts } from "@/hooks/useProducts";
import { useRecentlyViewed } from "@/hooks/useRecentlyViewed";
import { DIVISIONS } from "@/data/divisions";
import { CATEGORIES, catalogueHref, categoryLabel } from "@/data/categories";
import { searchProducts } from "@/lib/searchProducts";
import { trackEvent } from "@/lib/trackClient";
import type { Product, ProductStatus } from "@/data/initialProducts";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProductImage } from "@/components/ui/ProductImage";
import { Sheet } from "@/components/ui/Sheet";
import { AskTile } from "@/components/products/AskTile";
import { ProductCard } from "@/components/products/ProductCard";

const STANDARDS = ["EN", "ISO", "CE", "ANSI", "IEC", "ASTM"];
const SUPPLY: ProductStatus[] = ["in_stock", "available_bulk", "custom_sourcing"];
const PAGE_SIZES = [9, 24, 36];
const DEFAULT_SIZE = 36;

const HEADER_PHOTO: Record<string, string> = {
  "lab-glassware": "/images/scenes/cleanroom.webp",
  "lab-consumables": "/images/scenes/sintered-filters.webp",
  "ppe-products": "/images/scenes/switchgear-mat.webp",
  "industrial-safety": "/images/scenes/switchroom.webp",
  "mro-items": "/images/scenes/caliper-kit.webp",
  "general-supply": "/images/scenes/cleanroom.webp",
};

const DENSITY = [
  { columns: 2, grid: "lg:grid-cols-2", sizes: "(min-width: 1024px) 460px, 48vw" },
  { columns: 3, grid: "lg:grid-cols-3", sizes: "(min-width: 1024px) 300px, 48vw" },
  { columns: 4, grid: "lg:grid-cols-4", sizes: "(min-width: 1024px) 220px, 48vw" },
];

/** As many squares across as the grid will have columns. */
function DensityIcon({ columns }: { columns: number }) {
  const step = 18 / columns;
  return (
    <svg viewBox="0 0 18 18" className="size-[18px]" fill="currentColor" aria-hidden="true">
      {Array.from({ length: columns * columns }, (_, i) => (
        <rect
          key={i}
          x={(i % columns) * step + 0.75}
          y={Math.floor(i / columns) * step + 0.75}
          width={step - 1.5}
          height={step - 1.5}
        />
      ))}
    </svg>
  );
}

const meets = (p: Product, standard: string) =>
  p.certifications.some((c) => new RegExp(`\\b${standard}\\b`).test(c));

const list = (value: string | null) => (value ? value.split(",").filter(Boolean) : []);

function SideBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-b border-line pb-6 last:border-0 last:pb-0">
      <h2 className="mb-3 text-[16px] font-bold uppercase text-ink">{title}</h2>
      {children}
    </section>
  );
}

export function Catalogue() {
  const { t } = useLanguage();
  const params = useSearchParams();
  const products = useProducts();
  const recentSlugs = useRecentlyViewed();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [columns, setColumns] = useState(3);
  const top = useRef<HTMLDivElement>(null);

  const division = DIVISIONS.find((d) => d.id === params.get("division"));
  const sub = division?.subcategories.find((s) => s.id === params.get("sub"));
  const query = params.get("q")?.trim() ?? "";
  const stdParam = params.get("std");
  const supplyParam = params.get("supply");
  const standards = useMemo(() => list(stdParam), [stdParam]);
  const supply = useMemo(() => list(supplyParam), [supplyParam]);
  const sort = params.get("sort") ?? "";
  const size = PAGE_SIZES.find((n) => String(n) === params.get("show")) ?? DEFAULT_SIZE;

  useEffect(() => {
    if (division) trackEvent({ type: "division_filter", divisionId: division.id });
  }, [division]);

  const update = useCallback(
    (changes: Record<string, string | null>) => {
      const next = new URLSearchParams(params.toString());
      // Any change to the list starts again from its first page.
      if (!("page" in changes)) next.delete("page");
      for (const [key, value] of Object.entries(changes)) {
        if (value) next.set(key, value);
        else next.delete(key);
      }
      const qs = next.toString();
      // The list is filtered in the browser, so the URL can change without a request.
      window.history.replaceState(null, "", qs ? `/products?${qs}` : "/products");
    },
    [params]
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
  if (sort) {
    const direction = sort === "za" ? -1 : 1;
    results.sort((a, b) => direction * t(a.title).localeCompare(t(b.title)));
  }

  const pages = Math.max(1, Math.ceil(results.length / size));
  const page = Math.min(pages, Math.max(1, Number(params.get("page")) || 1));
  const visible = results.slice((page - 1) * size, page * size);

  const turnTo = (n: number) => {
    update({ page: n > 1 ? String(n) : null });
    top.current?.scrollIntoView({ block: "start" });
  };

  const supplyLabel: Record<ProductStatus, string> = {
    in_stock: t({ en: "In stock", bn: "স্টকে আছে" }),
    available_bulk: t({ en: "Bulk order", bn: "বাল্ক অর্ডার" }),
    custom_sourcing: t({ en: "Supplied to order", bn: "অর্ডারে সরবরাহ" }),
  };

  const allProducts = t({ en: "Products", bn: "পণ্যসমূহ" });
  const title = query
    ? t({ en: `Results for “${query}”`, bn: `“${query}” এর ফলাফল` })
    : division
      ? t(categoryLabel(division.id))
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

  const headerLinks = division
    ? division.subcategories.map((s) => ({
        key: s.id,
        label: t(s.name),
        href: catalogueHref(division.id, sub?.id === s.id ? undefined : s.id),
        on: sub?.id === s.id,
      }))
    : CATEGORIES.map((c) => ({ key: c.id, label: t(c.label), href: catalogueHref(c.id), on: false }));

  const chosen = [
    ...(sub && division
      ? [{ key: "sub", value: sub.id, label: t(sub.name), remove: () => update({ sub: null }) }]
      : []),
    ...standards.map((s) => ({ key: "std", value: s, label: s, remove: () => toggle("std", standards, s) })),
    ...supply.map((s) => ({
      key: "supply",
      value: s,
      label: supplyLabel[s as ProductStatus] ?? s,
      remove: () => toggle("supply", supply, s),
    })),
  ];

  const count =
    results.length === 1
      ? t({ en: "1 product", bn: "১টি পণ্য" })
      : t({ en: `${results.length} products`, bn: `${results.length.toLocaleString("bn-BD")}টি পণ্য` });

  const recent = recentSlugs.flatMap((slug) => products.find((p) => p.slug === slug) ?? []);
  const sideList = (recent.length >= 3 ? recent : products.filter((p) => p.featured && !visible.slice(0, 12).includes(p))).slice(0, 4);

  const option =
    "flex min-h-9 w-full cursor-pointer items-center gap-[10px] py-1 text-left text-[15px] hover:text-brand-dark";
  const tally = "ml-auto text-[13px] text-quiet";

  const checks = (
    key: "std" | "supply",
    current: string[],
    options: { value: string; label: string; n: number }[]
  ) =>
    options
      .filter((o) => o.n > 0 || current.includes(o.value))
      .map((o) => (
        <label key={o.value} className={option}>
          <input
            type="checkbox"
            checked={current.includes(o.value)}
            onChange={() => toggle(key, current, o.value)}
            className="size-4 accent-brand"
          />
          {o.label}
          <span className={tally}>{o.n}</span>
        </label>
      ));

  const filters = (idPrefix: string) => (
    <>
      <SideBlock title={t({ en: "Categories", bn: "বিভাগ" })}>
        <label htmlFor={`${idPrefix}-division`} className="sr-only">
          {t({ en: "Select a category", bn: "বিভাগ বাছাই করুন" })}
        </label>
        <select
          id={`${idPrefix}-division`}
          value={division?.id ?? ""}
          onChange={(e) => window.history.pushState(null, "", catalogueHref(e.target.value || undefined))}
          className="field rounded-full"
        >
          <option value="">{t({ en: "All categories", bn: "সকল বিভাগ" })}</option>
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {t(c.label)} ({products.filter((p) => p.divisionId === c.id).length})
            </option>
          ))}
        </select>
        {division && (
          <ul className="mt-3">
            {division.subcategories.map((s) => (
              <li key={s.id}>
                <Link
                  href={catalogueHref(division.id, sub?.id === s.id ? undefined : s.id)}
                  scroll={false}
                  aria-current={sub?.id === s.id ? "true" : undefined}
                  className="flex min-h-9 items-center gap-2 border-l-2 border-line py-1 pl-3 text-[14px] leading-snug hover:border-lime-dark hover:text-brand-dark aria-[current]:border-lime-dark aria-[current]:font-semibold aria-[current]:text-ink"
                >
                  {t(s.name)}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </SideBlock>
      <SideBlock title={t({ en: "Standard", bn: "মানদণ্ড" })}>
        {checks(
          "std",
          standards,
          STANDARDS.map((s) => ({ value: s, label: s, n: inScope.filter((p) => meets(p, s)).length }))
        )}
      </SideBlock>
      <SideBlock title={t({ en: "Availability", bn: "সরবরাহ" })}>
        {checks(
          "supply",
          supply,
          SUPPLY.map((s) => ({ value: s, label: supplyLabel[s], n: inScope.filter((p) => p.status === s).length }))
        )}
      </SideBlock>
    </>
  );

  const density = DENSITY.find((d) => d.columns === columns) ?? DENSITY[1];
  const pageButton =
    "grid size-10 place-items-center rounded-full text-[15px] font-semibold text-ink hover:bg-brand-tint disabled:cursor-default disabled:text-[#b9bfb1] disabled:hover:bg-transparent aria-[current]:bg-brand aria-[current]:text-white";

  return (
    <div>
      <PageHeader
        title={title}
        crumbs={crumbs}
        photo={HEADER_PHOTO[division?.id ?? ""] ?? "/images/scenes/switchroom.webp"}
      >
        <ul className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-1 sm:gap-x-7">
          {headerLinks.map((l) => (
            <li key={l.key}>
              <Link
                href={l.href}
                aria-current={l.on ? "true" : undefined}
                className="block border-b-2 border-transparent py-1 text-[14px] font-semibold uppercase text-white hover:border-lime focus-visible:outline-white aria-[current]:border-lime"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </PageHeader>

      <div className="wrap pt-8 lg:grid lg:grid-cols-[270px_minmax(0,1fr)] lg:items-start lg:gap-8 lg:pt-10">
        <aside aria-label={t({ en: "Filters", bn: "ফিল্টার" })} className="hidden space-y-6 lg:block">
          {filters("side")}
          {sideList.length > 0 && (
            <SideBlock
              title={
                recent.length >= 3
                  ? t({ en: "Recently viewed", bn: "সম্প্রতি দেখা" })
                  : t({ en: "Also in the catalogue", bn: "ক্যাটালগে আরও আছে" })
              }
            >
              <ul className="divide-y divide-line">
                {sideList.map((p) => (
                  <li key={p.id}>
                    <Link href={`/products/${p.slug}`} className="group flex items-start gap-4 py-3">
                      <span className="relative block size-[62px] shrink-0">
                        <ProductImage product={p} sizes="62px" />
                      </span>
                      <span className="line-clamp-3 text-[14px] font-semibold leading-[1.4] text-ink group-hover:text-brand">
                        {t(p.title)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </SideBlock>
          )}
        </aside>

        <div ref={top} className="min-w-0 scroll-mt-[80px]">
          <div className="mb-5 flex flex-wrap items-center gap-x-6 gap-y-3">
            <button type="button" onClick={() => setFiltersOpen(true)} className="btn btn-line lg:hidden">
              <SlidersHorizontal className="size-4" aria-hidden="true" />
              {t({ en: "Filters", bn: "ফিল্টার" })}
            </button>
            <p role="status" className="mr-auto text-[15px]">
              {count}
            </p>
            <div className="hidden items-center gap-1 text-[15px] sm:flex">
              <span className="font-semibold text-ink">{t({ en: "Show", bn: "দেখান" })}:</span>
              {PAGE_SIZES.map((n, i) => (
                <span key={n} className="flex items-center gap-1">
                  {i > 0 && <span aria-hidden="true">/</span>}
                  <button
                    type="button"
                    onClick={() => update({ show: n === DEFAULT_SIZE ? null : String(n) })}
                    aria-pressed={n === size}
                    aria-label={t({ en: `Show ${n} per page`, bn: `প্রতি পাতায় ${n}টি` })}
                    className="min-h-9 min-w-7 px-1 hover:text-brand aria-pressed:font-bold aria-pressed:text-ink"
                  >
                    {n}
                  </button>
                </span>
              ))}
            </div>
            <div className="hidden lg:flex">
              {DENSITY.map(({ columns: n }) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setColumns(n)}
                  aria-pressed={n === columns}
                  aria-label={t({ en: `${n} columns`, bn: `${n} কলাম` })}
                  className="grid size-9 place-items-center text-[#8b9382] hover:text-ink aria-pressed:text-ink"
                >
                  <DensityIcon columns={n} />
                </button>
              ))}
            </div>
            <label className="flex items-center">
              <span className="sr-only">{t({ en: "Sort by", bn: "সাজান" })}</span>
              <select
                value={sort}
                onChange={(e) => update({ sort: e.target.value || null })}
                className="min-h-10 border-b-2 border-line bg-white pr-1 text-[15px] font-semibold text-ink hover:border-lime-dark"
              >
                <option value="">{t({ en: "Default order", bn: "সাধারণ ক্রম" })}</option>
                <option value="az">{t({ en: "Name, A to Z", bn: "নাম, শুরু থেকে" })}</option>
                <option value="za">{t({ en: "Name, Z to A", bn: "নাম, শেষ থেকে" })}</option>
              </select>
            </label>
          </div>

          {chosen.length > 0 && (
            <div className="mb-5 flex flex-wrap items-center gap-2">
              {chosen.map((c) => (
                <button
                  key={c.key + c.value}
                  type="button"
                  onClick={c.remove}
                  className="flex min-h-9 items-center gap-1 rounded-full bg-brand-tint pl-4 pr-3 text-left text-[14px] font-semibold text-brand-dark hover:bg-brand hover:text-white"
                >
                  {c.label}
                  <X className="size-[14px] shrink-0" aria-label={t({ en: "Remove filter", bn: "ফিল্টার বাদ দিন" })} />
                </button>
              ))}
              {chosen.length > 1 && (
                <button
                  type="button"
                  onClick={() => update({ sub: null, std: null, supply: null })}
                  className="text-link min-h-9 px-2 text-[14px]"
                >
                  {t({ en: "Clear filters", bn: "ফিল্টার মুছুন" })}
                </button>
              )}
            </div>
          )}

          {results.length === 0 ? (
            <div className="bg-panel px-6 py-14 text-center">
              <h2 className="text-[23px] font-bold text-ink">
                {t({ en: "Nothing matches that yet", bn: "মিলে এমন কিছু পাওয়া যায়নি" })}
              </h2>
              <p className="mx-auto mt-2 max-w-[460px] text-[16px]">
                {t({
                  en: "Try a shorter word such as “gloves” or “bottle”, or ask us. We supply many items that are not listed here.",
                  bn: "ছোট শব্দে খুঁজুন, যেমন “gloves” বা “bottle”, অথবা আমাদের জিজ্ঞাসা করুন। তালিকায় নেই এমন অনেক পণ্যও আমরা সরবরাহ করি।",
                })}
              </p>
              <Link href="/products" className="btn btn-brand mt-6">
                {t({ en: "See all products", bn: "সকল পণ্য দেখুন" })}
              </Link>
            </div>
          ) : (
            <ul className={`grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 ${density.grid}`}>
              {visible.map((p, i) => (
                <li key={p.id} className="min-w-0">
                  <ProductCard product={p} priority={i < 3} sizes={density.sizes} />
                </li>
              ))}
              {page === pages && (
                <li className="min-w-0">
                  <AskTile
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
          )}

          {pages > 1 && (
            <nav aria-label={t({ en: "Pages", bn: "পাতা" })} className="mt-9 flex justify-center gap-1">
              <button
                type="button"
                onClick={() => turnTo(page - 1)}
                disabled={page === 1}
                aria-label={t({ en: "Previous page", bn: "আগের পাতা" })}
                className={pageButton}
              >
                <ChevronLeft className="size-5" />
              </button>
              {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => turnTo(n)}
                  aria-current={n === page ? "page" : undefined}
                  aria-label={t({ en: `Page ${n}`, bn: `পাতা ${n}` })}
                  className={pageButton}
                >
                  {n}
                </button>
              ))}
              <button
                type="button"
                onClick={() => turnTo(page + 1)}
                disabled={page === pages}
                aria-label={t({ en: "Next page", bn: "পরের পাতা" })}
                className={pageButton}
              >
                <ChevronRight className="size-5" />
              </button>
            </nav>
          )}
        </div>
      </div>

      <Sheet
        open={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        side="left"
        title={t({ en: "Filters", bn: "ফিল্টার" })}
      >
        <div className="grow space-y-6 overflow-y-auto px-5 py-5">{filters("sheet")}</div>
        <div className="shrink-0 border-t border-line p-4">
          <button type="button" onClick={() => setFiltersOpen(false)} className="btn btn-brand min-h-[46px] w-full">
            {t({ en: `Show ${count}`, bn: `${count} দেখুন` })}
          </button>
        </div>
      </Sheet>
    </div>
  );
}
