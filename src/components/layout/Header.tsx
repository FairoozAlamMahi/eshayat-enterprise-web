"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { ChevronDown, ClipboardList, Menu, Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useRfqBasket } from "@/context/RfqBasketContext";
import { DIVISIONS } from "@/data/divisions";
import { CATEGORIES, catalogueHref } from "@/data/categories";
import { COMPANY_INFO } from "@/data/translations";
import { trackEvent } from "@/lib/trackClient";
import { CategoryIcon } from "@/components/ui/CategoryIcon";
import { SearchBox } from "@/components/layout/SearchBox";
import { MobileMenu } from "@/components/layout/MobileMenu";

/** How many categories fit in the strip before it would wrap. */
const FITS = ["", "", "", "hidden min-[1160px]:block", "hidden min-[1300px]:block", "hidden min-[1440px]:block"];

export function Logo({ className = "" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/brand/logo.svg"
      alt="M/S Eshayat Enterprise"
      width={1078}
      height={300}
      className={className}
    />
  );
}

export function LanguageButton({ className = "" }: { className?: string }) {
  const { lang, toggleLang } = useLanguage();
  return (
    <button
      type="button"
      onClick={toggleLang}
      lang={lang === "bn" ? "en" : "bn"}
      aria-label={lang === "bn" ? "Switch to English" : "বাংলায় দেখুন"}
      className={className}
    >
      {lang === "bn" ? "EN" : "বাংলা"}
    </button>
  );
}

export function Header() {
  const { t } = useLanguage();
  const { items, setIsOpen, setIsCallModalOpen } = useRfqBasket();
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const params = useSearchParams();
  const current = pathname === "/products" ? params.get("division") : null;

  const count = items.length;
  const listLabel = t({ en: "Quote list", bn: "কোটেশন লিস্ট" });

  return (
    <>
      <header className="no-print bg-white">
        <div className="flex h-[66px] items-center gap-4 px-[15px] lg:h-20 lg:gap-8">
          <Link href="/" className="shrink-0" aria-label="M/S Eshayat Enterprise">
            <Logo className="h-[42px] w-auto lg:h-[54px]" />
          </Link>

          <SearchBox className="mx-auto hidden w-full max-w-[760px] lg:block" />

          <div className="ml-auto flex shrink-0 items-center gap-[10px] lg:ml-0">
            <LanguageButton className="h-9 px-2 text-[14px] font-semibold text-brand-dark lg:hidden" />
            <Link
              href="/contact#quote"
              className="btn btn-signal min-h-[38px] rounded-full px-4 lg:min-h-[42px] lg:px-5"
            >
              {t({ en: "Get a quote", bn: "কোটেশন নিন" })}
            </Link>
            <div className="hidden rounded-card border-2 border-dashed border-brand bg-brand-wash px-[11px] py-[6px] text-[14px] leading-[23px] text-ink xl:block">
              <div>
                {t({ en: "Sat to Thu: 9 AM – 8 PM", bn: "শনি–বৃহঃ: সকাল ৯টা – রাত ৮টা" })}
              </div>
              <div>
                {t({ en: "Support:", bn: "ফোন:" })}{" "}
                <a
                  href={`tel:${COMPANY_INFO.phonePrimaryRaw}`}
                  onClick={() => trackEvent({ type: "call_click", phoneLine: "01862-679456" })}
                  className="font-semibold text-signal hover:underline"
                >
                  {COMPANY_INFO.phonePrimary}
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="no-print sticky top-0 z-40 bg-brand-tint">
        {/* Phones and tablets: menu button and search */}
        <div className="flex h-[62px] items-center gap-3 px-[15px] lg:hidden">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label={t({ en: "All categories", bn: "সকল বিভাগ" })}
            className="grid size-11 shrink-0 place-items-center rounded-full bg-brand text-white"
          >
            <Menu className="size-5" strokeWidth={1.8} />
          </button>
          <SearchBox className="min-w-0 grow" />
        </div>

        {/* Desktop: category links and round actions */}
        <div className="hidden h-[60px] items-center justify-between gap-4 pl-[10px] pr-[15px] lg:flex">
          <nav aria-label={t({ en: "Main", bn: "প্রধান মেনু" })}>
            <ul className="flex items-center gap-[2px] text-[13px] font-semibold text-ink">
              <li>
                <Link
                  href="/products"
                  aria-current={pathname === "/products" && !current ? "page" : undefined}
                  className="block rounded-full px-3 py-[9px] hover:bg-[#d2e1fb] hover:text-brand-dark aria-[current]:bg-[#d2e1fb] aria-[current]:text-brand-dark"
                >
                  {t({ en: "All products", bn: "সকল পণ্য" })}
                </Link>
              </li>
              {DIVISIONS.map((division, i) => (
                <li key={division.id} className={`group relative ${FITS[i]}`}>
                  <Link
                    href={catalogueHref(division.id)}
                    aria-current={current === division.id ? "page" : undefined}
                    className="flex items-center gap-[7px] whitespace-nowrap rounded-full px-3 py-[7px] group-hover:bg-[#d2e1fb] group-hover:text-brand-dark aria-[current]:bg-[#d2e1fb] aria-[current]:text-brand-dark"
                  >
                    <CategoryIcon name={division.id} size={20} />
                    {t(CATEGORIES[i].label)}
                    <ChevronDown className="size-[13px] text-[#8b9ab3]" />
                  </Link>
                  <div className="invisible absolute left-0 top-full z-50 w-[300px] pt-[11px] opacity-0 transition-opacity duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <ul className="rounded-card bg-white py-3 font-normal shadow-[0_10px_30px_rgb(15_30_70/0.16)]">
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
                  </div>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-[14px]">
            <LanguageButton className="grid h-[42px] min-w-[42px] place-items-center rounded-full bg-white px-[9px] text-[13px] font-semibold text-ink hover:text-brand" />
            <button
              type="button"
              onClick={() => setIsCallModalOpen(true)}
              aria-label={t({ en: "Call us", bn: "কল করুন" })}
              className="grid size-[42px] place-items-center rounded-full bg-white text-ink hover:text-brand"
            >
              <Phone className="size-[19px]" strokeWidth={1.7} />
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label={`${listLabel} (${count})`}
              className="group/list flex items-center gap-2 text-[13px] font-semibold text-ink"
            >
              <span className="relative grid size-[42px] place-items-center rounded-full bg-brand text-white group-hover/list:bg-brand-dark">
                <ClipboardList className="size-[19px]" strokeWidth={1.7} />
                <span className="absolute -right-[7px] -top-[5px] grid h-[19px] min-w-[19px] place-items-center rounded-full bg-white px-1 text-[11px] text-brand-dark shadow-[0_0_4px_rgb(15_30_70/0.25)]">
                  {count}
                </span>
              </span>
              <span className="hidden min-[1220px]:inline">{listLabel}</span>
            </button>
          </div>
        </div>
      </div>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
