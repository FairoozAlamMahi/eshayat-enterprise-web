"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useRfqBasket } from "@/context/RfqBasketContext";
import { DIVISIONS } from "@/data/divisions";
import { CATEGORIES, catalogueHref } from "@/data/categories";
import { COMPANY_INFO } from "@/data/translations";
import { trackEvent } from "@/lib/trackClient";
import { CategoryIcon } from "@/components/ui/CategoryIcon";
import { Sheet } from "@/components/ui/Sheet";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { LanguageButton, Logo } from "@/components/layout/Header";
import { MAIN_LINKS, isCurrent } from "@/components/layout/menu";

type Tab = "categories" | "menu";

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useLanguage();
  const { setIsCallModalOpen } = useRfqBasket();
  const pathname = usePathname();
  const [tab, setTab] = useState<Tab>("categories");

  const tabs: { id: Tab; label: string }[] = [
    { id: "categories", label: t({ en: "Categories", bn: "বিভাগ" }) },
    { id: "menu", label: t({ en: "Menu", bn: "মেনু" }) },
  ];
  const row = "flex min-h-[50px] items-center gap-3 border-b border-line px-5 text-[15px] font-medium text-ink";
  const pages = [
    ...MAIN_LINKS,
    { href: "/catalog-print", label: { en: "Printable catalogue", bn: "প্রিন্ট ক্যাটালগ" } },
  ];

  return (
    <Sheet
      open={open}
      onClose={onClose}
      side="left"
      tone="brand"
      title={
        <>
          <span className="sr-only">{t({ en: "Menu and categories", bn: "মেনু ও বিভাগ" })}</span>
          <Logo light className="h-[38px] w-auto" />
        </>
      }
    >
      <div role="tablist" className="grid shrink-0 grid-cols-2 bg-panel">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`menu-tab-${item.id}`}
            aria-selected={tab === item.id}
            aria-controls="menu-panel"
            tabIndex={tab === item.id ? 0 : -1}
            onClick={() => setTab(item.id)}
            onKeyDown={(e) => {
              if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
              const other = tab === "menu" ? "categories" : "menu";
              setTab(other);
              document.getElementById(`menu-tab-${other}`)?.focus();
            }}
            className="h-12 border-b-[3px] border-line font-nav text-[13px] font-bold uppercase text-body aria-selected:border-lime-dark aria-selected:bg-white aria-selected:text-ink"
          >
            {item.label}
          </button>
        ))}
      </div>

      <div
        id="menu-panel"
        role="tabpanel"
        aria-labelledby={`menu-tab-${tab}`}
        className="grow overflow-y-auto overscroll-contain"
        onClick={(e) => (e.target as HTMLElement).closest("a") && onClose()}
      >
        {tab === "categories" ? (
          <>
            {DIVISIONS.map((division, i) => (
              <details key={division.id} name="menu" className="group">
                <summary className={`${row} list-none [&::-webkit-details-marker]:hidden`}>
                  <CategoryIcon name={division.id} size={24} />
                  <span className="grow">{t(CATEGORIES[i].label)}</span>
                  <ChevronDown className="size-4 text-brand transition-transform group-open:rotate-180" />
                </summary>
                <ul className="border-b border-line bg-brand-wash py-2">
                  <li>
                    <Link
                      href={catalogueHref(division.id)}
                      className="block py-[10px] pl-14 pr-5 text-[14px] font-bold text-brand-dark"
                    >
                      {t({ en: "See all", bn: "সব দেখুন" })}
                    </Link>
                  </li>
                  {division.subcategories.map((sub) => (
                    <li key={sub.id}>
                      <Link href={catalogueHref(division.id, sub.id)} className="block py-[10px] pl-14 pr-5 text-[14px]">
                        {t(sub.name)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
            <Link href="/products" className="flex min-h-[50px] items-center justify-center border-b border-line bg-panel font-nav text-[13px] font-bold uppercase text-ink">
              {t({ en: "All products", bn: "সকল পণ্য" })}
            </Link>
          </>
        ) : (
          <>
            <nav aria-label={t({ en: "Main", bn: "প্রধান মেনু" })}>
              {pages.map((page) => (
                <Link
                  key={page.href}
                  href={page.href}
                  aria-current={isCurrent(page.href, pathname) ? "page" : undefined}
                  className={`${row} aria-[current]:font-bold aria-[current]:text-brand`}
                >
                  {t(page.label)}
                </Link>
              ))}
            </nav>
            <LanguageButton className={`${row} w-full`} />
          </>
        )}
      </div>

      <div className="grid shrink-0 grid-cols-2 gap-[10px] border-t border-line p-4">
        <button
          type="button"
          onClick={() => {
            onClose();
            setIsCallModalOpen(true);
          }}
          className="btn btn-brand"
        >
          <Phone className="size-4" />
          {t({ en: "Call", bn: "কল" })}
        </button>
        <a
          href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent({ type: "whatsapp_click" })}
          className="btn btn-leaf"
        >
          <WhatsAppIcon className="size-4" />
          WhatsApp
        </a>
      </div>
    </Sheet>
  );
}
