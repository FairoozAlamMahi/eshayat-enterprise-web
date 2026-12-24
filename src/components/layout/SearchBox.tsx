"use client";

import { FormEvent, KeyboardEvent, useEffect, useId, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useCatalogueParams } from "@/components/layout/CatalogueParams";
import { ChevronDown, Search, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useProducts } from "@/hooks/useProducts";
import { DIVISIONS } from "@/data/divisions";
import { CATEGORIES, catalogueHref, categoryLabel } from "@/data/categories";
import { searchProducts } from "@/lib/searchProducts";
import { trackEvent } from "@/lib/trackClient";
import { ProductImage } from "@/components/ui/ProductImage";
import type { Product } from "@/data/initialProducts";

type Suggestion =
  | { kind: "type"; key: string; name: string; parent: string; href: string }
  | { kind: "product"; key: string; product: Product; href: string };

export function SearchBox({
  className = "",
  id,
  withCategories = false,
}: {
  className?: string;
  /** Id for the text input, so other controls can move focus here. */
  id?: string;
  /** Adds the category picker that narrows suggestions and results. */
  withCategories?: boolean;
}) {
  const { t } = useLanguage();
  const router = useRouter();
  const pathname = usePathname();
  const { query: urlQuery, division } = useCatalogueParams();
  const urlCategory = division ?? "";
  const products = useProducts();
  const listId = useId();
  const boxRef = useRef<HTMLFormElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [cursor, setCursor] = useState(-1);
  const [category, setCategory] = useState("");

  // Keep the box in step with the catalogue's ?q= and clear it elsewhere.
  const onCatalogue = pathname === "/products";
  useEffect(() => {
    setQuery(urlQuery);
    setOpen(false);
    setCursor(-1);
  }, [urlQuery, pathname]);
  useEffect(() => setCategory(urlCategory), [urlCategory]);

  const scope = withCategories ? category : "";

  const suggestions = useMemo<Suggestion[]>(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    const types: Suggestion[] = DIVISIONS.filter((d) => !scope || d.id === scope).flatMap((d) =>
      d.subcategories
        .filter((s) => `${s.name.en} ${s.name.bn}`.toLowerCase().includes(q))
        .map((s) => ({
          kind: "type" as const,
          key: s.id,
          name: t(s.name),
          parent: t(categoryLabel(d.id)),
          href: catalogueHref(d.id, s.id),
        }))
    ).slice(0, 3);
    const found: Suggestion[] = searchProducts(products, q)
      .filter((product) => !scope || product.divisionId === scope)
      .slice(0, 6)
      .map((product) => ({
        kind: "product" as const,
        key: product.id,
        product,
        href: `/products/${product.slug}`,
      }));
    return [...types, ...found];
  }, [query, products, scope, t]);

  const visible = open && suggestions.length > 0;

  const go = (href: string) => {
    setOpen(false);
    setCursor(-1);
    inputRef.current?.blur();
    router.push(href);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (visible && cursor >= 0) return go(suggestions[cursor].href);
    const q = query.trim();
    if (q.length >= 2) trackEvent({ type: "search_query", searchQuery: q });
    const target = new URLSearchParams();
    if (scope) target.set("division", scope);
    if (q) target.set("q", q);
    go(target.size ? `/products?${target}` : "/products");
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") return setOpen(false);
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    if (suggestions.length === 0) return;
    e.preventDefault();
    setOpen(true);
    setCursor((c) => {
      const step = e.key === "ArrowDown" ? 1 : -1;
      const next = c + step;
      if (next < 0) return suggestions.length - 1;
      return next % suggestions.length;
    });
  };

  return (
    <form
      ref={boxRef}
      role="search"
      onSubmit={submit}
      onBlur={(e) => !boxRef.current?.contains(e.relatedTarget as Node) && setOpen(false)}
      className={`relative ${className}`}
    >
      <div className="flex h-[46px] items-center overflow-hidden rounded-full border-2 border-white bg-white pl-4 focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-white">
        <input
          ref={inputRef}
          id={id}
          type="text"
          role="combobox"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setCursor(-1);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          placeholder={t({ en: "Search for products", bn: "পণ্য খুঁজুন" })}
          aria-label={t({ en: "Search for products", bn: "পণ্য খুঁজুন" })}
          aria-expanded={visible}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={visible && cursor >= 0 ? `${listId}-${cursor}` : undefined}
          autoComplete="off"
          enterKeyHint="search"
          className="h-full min-w-0 grow bg-transparent text-[15px] text-ink outline-none placeholder:text-quiet"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              inputRef.current?.focus();
            }}
            aria-label={t({ en: "Clear search", bn: "মুছুন" })}
            className="grid size-9 shrink-0 place-items-center rounded-full text-quiet hover:text-ink"
          >
            <X className="size-4" />
          </button>
        )}
        {withCategories && (
          <span className="relative hidden h-full w-[190px] shrink-0 border-l border-line lg:block">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              aria-label={t({ en: "Search in category", bn: "যে বিভাগে খুঁজবেন" })}
              className="h-full w-full appearance-none bg-white pl-4 pr-9 text-[13px] uppercase text-body outline-none focus-visible:bg-brand-tint focus-visible:text-ink"
            >
              <option value="">{t({ en: "Select category", bn: "বিভাগ বাছাই করুন" })}</option>
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {t(c.label)}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-quiet" strokeWidth={1.7} />
          </span>
        )}
        <button
          type="submit"
          aria-label={t({ en: "Search", bn: "খুঁজুন" })}
          className="grid h-full w-12 shrink-0 place-items-center bg-lime text-ink hover:bg-lime-dark focus-visible:bg-ink focus-visible:text-white"
        >
          <Search className="size-5" strokeWidth={2} />
        </button>
      </div>

      <ul
        id={listId}
        role="listbox"
        aria-label={t({ en: "Suggestions", bn: "সাজেশন" })}
        hidden={!visible}
        className="absolute inset-x-0 top-[calc(100%+6px)] z-50 max-h-[min(520px,70vh)] overflow-y-auto bg-white py-2 text-body shadow-[0_8px_24px_rgb(20_30_8/0.28)]"
      >
        {suggestions.map((s, i) => (
          <li
            key={s.key}
            id={`${listId}-${i}`}
            role="option"
            aria-selected={i === cursor}
            onPointerDown={(e) => e.preventDefault()}
            onClick={() => go(s.href)}
            onPointerMove={() => cursor !== i && setCursor(i)}
            className={`flex cursor-pointer items-center gap-3 px-4 py-2 ${
              i === cursor ? "bg-brand-wash" : ""
            }`}
          >
            {s.kind === "type" ? (
              <>
                <span className="grid size-11 shrink-0 place-items-center text-brand">
                  <Search className="size-4" />
                </span>
                <span className="min-w-0 grow truncate text-[14px] text-ink">{s.name}</span>
                <span className="shrink-0 text-[13px] text-quiet">{s.parent}</span>
              </>
            ) : (
              <>
                <span className="relative size-11 shrink-0 overflow-hidden bg-white">
                  <ProductImage product={s.product} sizes="44px" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-[14px] font-semibold text-ink">
                    {t(s.product.title)}
                  </span>
                  <span className="block truncate text-[13px] text-quiet">{s.product.model}</span>
                </span>
              </>
            )}
          </li>
        ))}
      </ul>
    </form>
  );
}
