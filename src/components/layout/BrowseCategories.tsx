"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCatalogueParams } from "@/components/layout/CatalogueParams";
import { ChevronDown, ChevronRight, Menu } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { DIVISIONS } from "@/data/divisions";
import { CATEGORIES, catalogueHref } from "@/data/categories";
import { CategoryIcon } from "@/components/ui/CategoryIcon";

/** Below this width the open list would cover the slider's back arrow. */
const PINNED_FROM = "(min-width: 1360px)";

/**
 * "Browse categories" list. On the home page it rests open over the slider,
 * elsewhere it opens on hover, click or keyboard.
 */
export function BrowseCategories() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const { division: current } = useCatalogueParams();
  const home = pathname === "/";

  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const byHover = useRef(false);
  // null: resting state, which is open on the home page and closed elsewhere.
  const [open, setOpen] = useState<boolean | null>(null);
  const [active, setActive] = useState<string | null>(null);
  const [wide, setWide] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(PINNED_FROM);
    const read = () => setWide(query.matches);
    read();
    query.addEventListener("change", read);
    return () => query.removeEventListener("change", read);
  }, []);
  useEffect(() => {
    setOpen(null);
    setActive(null);
  }, [pathname]);

  const expanded = open ?? (home && wide);
  const visibility =
    open === null
      ? home
        ? "invisible opacity-0 min-[1360px]:visible min-[1360px]:opacity-100"
        : "invisible opacity-0"
      : open
        ? "visible opacity-100"
        : "invisible opacity-0";

  const rest = () => {
    setActive(null);
    setOpen((v) => (v === false ? v : null));
  };

  return (
    <div
      ref={box}
      className="relative h-full w-[270px] shrink-0"
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse" || expanded) return;
        byHover.current = true;
        setOpen(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        byHover.current = false;
        setActive(null);
        setOpen(null);
      }}
      onBlur={(e) => !box.current?.contains(e.relatedTarget as Node) && rest()}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !expanded) return;
        setActive(null);
        setOpen(false);
        button.current?.focus();
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={expanded}
        aria-controls="browse-categories"
        onClick={() => {
          // The pointer already opened it, so the first click only holds it open.
          if (byHover.current) byHover.current = false;
          else setOpen(!expanded);
        }}
        className="flex h-full w-full items-center gap-[11px] border-x border-line px-4 font-nav text-[13px] font-bold uppercase text-ink hover:text-brand"
      >
        <Menu className="size-[19px]" strokeWidth={1.7} />
        <span className="grow text-left">{t({ en: "Browse categories", bn: "সকল বিভাগ" })}</span>
        <ChevronDown className="size-4" strokeWidth={1.7} />
      </button>

      <div
        id="browse-categories"
        className={`absolute left-0 top-full z-30 mt-px w-[270px] border border-t-0 border-line bg-white transition-opacity duration-150 ${visibility}`}
        onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(home ? null : false)}
        onPointerLeave={() => setActive(null)}
      >
        <ul>
          {DIVISIONS.map((division, i) => {
            const category = CATEGORIES[i];
            const showing = active === division.id;
            return (
              <li
                key={division.id}
                className="border-b border-line"
                onPointerEnter={(e) => e.pointerType === "mouse" && setActive(division.id)}
                onFocus={() => setActive(division.id)}
              >
                <Link
                  href={catalogueHref(division.id)}
                  aria-current={current === division.id ? "page" : undefined}
                  className={`flex h-[45px] items-center gap-3 px-4 text-[14px] font-medium hover:bg-brand-wash hover:text-brand aria-[current]:font-bold aria-[current]:text-brand ${
                    showing ? "bg-brand-wash text-brand" : "text-ink"
                  }`}
                >
                  <CategoryIcon name={division.id} size={22} />
                  <span className="grow">{t(category.label)}</span>
                  <ChevronRight className="size-[14px] text-brand" strokeWidth={1.8} />
                </Link>
                {showing && (
                  <div className="absolute bottom-0 left-full top-0 flex w-[500px] border border-l-0 border-line bg-white shadow-[8px_8px_20px_rgb(30_45_10/0.12)]">
                    <ul className="grow py-3">
                      {division.subcategories.map((sub) => (
                        <li key={sub.id}>
                          <Link
                            href={catalogueHref(division.id, sub.id)}
                            className="block px-6 py-[7px] text-[14px] text-body hover:text-brand hover:underline"
                          >
                            {t(sub.name)}
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <span className="relative my-4 mr-4 w-[170px] shrink-0">
                      <Image src={category.photo} alt="" fill sizes="170px" className="object-contain" />
                    </span>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
        <Link
          href="/products"
          onPointerEnter={() => setActive(null)}
          onFocus={() => setActive(null)}
          className="flex h-[43px] items-center justify-center bg-panel font-nav text-[13px] font-bold uppercase text-ink hover:text-brand"
        >
          {t({ en: "All products", bn: "সকল পণ্য" })}
        </Link>
      </div>
    </div>
  );
}
