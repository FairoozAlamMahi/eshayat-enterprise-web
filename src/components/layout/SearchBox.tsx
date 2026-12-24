"use client";

import { FormEvent, KeyboardEvent, useEffect, useId, useMemo, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useProducts } from "@/hooks/useProducts";
import { DIVISIONS } from "@/data/divisions";
import { catalogueHref, categoryLabel } from "@/data/categories";
import { searchProducts } from "@/lib/searchProducts";
import { trackEvent } from "@/lib/trackClient";
import { ProductImage } from "@/components/ui/ProductImage";
import type { Product } from "@/data/initialProducts";

type Suggestion =
  | { kind: "type"; key: string; name: string; parent: string; href: string }
  | { kind: "product"; key: string; product: Product; href: string };

export function SearchBox({ className = "" }: { className?: string }) {
  const { t } = useLanguage();
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const products = useProducts();
  const listId = useId();
  const boxRef = useRef<HTMLFormElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [cursor, setCursor] = useState(-1);

  // Keep the box in step with the catalogue's ?q= and clear it elsewhere.
  const urlQuery = pathname === "/products" ? params.get("q") ?? "" : "";
  useEffect(() => {
    setQuery(urlQuery);
    setOpen(false);
    setCursor(-1);
  }, [urlQuery, pathname]);

  const suggestions = useMemo<Suggestion[]>(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    const types: Suggestion[] = DIVISIONS.flatMap((d) =>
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
      .slice(0, 6)
      .map((product) => ({
        kind: "product" as const,
        key: product.id,
        product,
        href: `/products/${product.slug}`,
      }));
    return [...types, ...found];
  }, [query, products, t]);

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
    go(q ? `/products?q=${encodeURIComponent(q)}` : "/products");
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
      <div className="flex h-[46px] items-center rounded-full border border-[#d5dbe5] bg-white pl-4 pr-1 transition-colors focus-within:border-brand">
        <input
          ref={inputRef}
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
        <button
          type="submit"
          aria-label={t({ en: "Search", bn: "খুঁজুন" })}
          className="grid size-[38px] shrink-0 place-items-center rounded-full bg-brand text-white hover:bg-brand-dark"
        >
          <Search className="size-[18px]" strokeWidth={2} />
        </button>
      </div>

      <ul
        id={listId}
        role="listbox"
        aria-label={t({ en: "Suggestions", bn: "সাজেশন" })}
        hidden={!visible}
        className="absolute inset-x-0 top-[calc(100%+6px)] z-50 max-h-[min(520px,70vh)] overflow-y-auto rounded-card bg-white py-2 shadow-[0_10px_36px_rgb(15_30_70/0.18)]"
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
                <span className="relative size-11 shrink-0 overflow-hidden rounded bg-white">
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
