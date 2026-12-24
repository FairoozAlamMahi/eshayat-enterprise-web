"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Menu } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { DIVISIONS } from "@/data/divisions";
import { CATEGORIES, catalogueHref } from "@/data/categories";
import { CategoryIcon } from "@/components/ui/CategoryIcon";
import { SERVICE_LINKS } from "@/components/layout/menu";

/**
 * Desktop category rail. Shows icons only, and slides open over the page when
 * the pointer or keyboard focus enters it.
 */
export function CategoryRail() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const ref = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  const close = () => {
    clearTimeout(timer.current);
    setOpen(false);
    setActive(null);
  };
  const openSoon = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(true), 90);
  };

  useEffect(close, [pathname]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const label = `overflow-hidden whitespace-nowrap transition-opacity duration-150 ${
    open ? "opacity-100" : "pointer-events-none opacity-0"
  }`;
  const row =
    "flex h-[45px] w-full items-center gap-[10px] pl-[19px] pr-4 text-[14px] font-semibold text-ink hover:text-brand";

  return (
    <aside
      ref={ref}
      aria-label={t({ en: "Product categories", bn: "পণ্যের বিভাগ" })}
      onPointerEnter={(e) => e.pointerType === "mouse" && openSoon()}
      onPointerLeave={(e) => e.pointerType === "mouse" && close()}
      onBlur={(e) => !ref.current?.contains(e.relatedTarget as Node) && close()}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          close();
          (document.activeElement as HTMLElement | null)?.blur();
        }
      }}
      onClick={(e) => (e.target as HTMLElement).closest("a") && close()}
      className={`no-print fixed inset-y-0 left-0 z-50 hidden border-r border-line bg-white transition-[width] duration-200 ease-out lg:block ${
        open ? "w-[275px] shadow-[4px_0_24px_rgb(15_30_70/0.1)]" : "w-[60px]"
      }`}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-label={t({ en: "All categories", bn: "সকল বিভাগ" })}
        onClick={() => {
          clearTimeout(timer.current);
          setOpen((v) => !v);
        }}
        className={`mx-2 mt-2 flex h-11 items-center gap-[11px] rounded-full bg-brand pl-[12px] text-[15px] font-semibold text-white transition-[width] duration-200 ease-out hover:bg-brand-dark ${
          open ? "w-[258px]" : "w-11"
        }`}
      >
        <Menu className="size-5 shrink-0" strokeWidth={1.8} />
        <span className={label}>{t({ en: "All categories", bn: "সকল বিভাগ" })}</span>
      </button>

      <ul className="mt-2">
        {DIVISIONS.map((division) => {
          const name = CATEGORIES.find((c) => c.id === division.id)!.label;
          const showing = open && active === division.id;
          return (
            <li
              key={division.id}
              className="relative"
              onPointerEnter={() => setActive(division.id)}
              onFocus={() => {
                setOpen(true);
                setActive(division.id);
              }}
            >
              <Link
                href={catalogueHref(division.id)}
                aria-label={t(name)}
                className={`${row} ${showing ? "text-brand" : ""}`}
              >
                <CategoryIcon name={division.id} className="shrink-0" />
                <span className={`grow ${label}`}>{t(name)}</span>
                <ChevronRight className={`size-4 shrink-0 text-[#a9b3c3] ${label}`} />
              </Link>
              {showing && (
                <ul className="absolute left-full top-[-8px] w-[290px] rounded-r-card rounded-bl-card bg-white py-3 shadow-[6px_6px_24px_rgb(15_30_70/0.14)]">
                  {division.subcategories.map((sub) => (
                    <li key={sub.id}>
                      <Link
                        href={catalogueHref(division.id, sub.id)}
                        className="block px-5 py-2 text-[14px] text-body hover:bg-brand-wash hover:text-brand"
                      >
                        {t(sub.name)}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>

      <ul className="mx-0 mt-2 border-t border-line pt-2" onPointerEnter={() => setActive(null)}>
        {SERVICE_LINKS.map((link) => (
          <li key={link.href} onFocus={() => { setOpen(true); setActive(null); }}>
            <Link href={link.href} aria-label={t(link.label)} className={row}>
              <CategoryIcon name={link.icon} className="shrink-0" />
              <span className={label}>{t(link.label)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
