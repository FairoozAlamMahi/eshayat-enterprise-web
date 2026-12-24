"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ClipboardList, Clock, Menu, Phone, Search } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useRfqBasket } from "@/context/RfqBasketContext";
import { COMPANY_INFO } from "@/data/translations";
import { BrowseCategories } from "@/components/layout/BrowseCategories";
import { SearchBox } from "@/components/layout/SearchBox";
import { TopStrip } from "@/components/layout/TopStrip";
import { MAIN_LINKS, isCurrent } from "@/components/layout/menu";
import { useScrolled } from "@/components/layout/useScrolled";

const SEARCH_ID = "site-search";

export function Logo({ className = "", light = false }: { className?: string; light?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={light ? "/brand/logo-light.svg" : "/brand/logo.svg"}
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
      {lang === "bn" ? "English" : "বাংলা"}
    </button>
  );
}

/** Round outlined button with the number of items on the quote list. */
function QuoteListButton({ label = false, size = "size-[46px]" }: { label?: boolean; size?: string }) {
  const { t } = useLanguage();
  const { items, setIsOpen } = useRfqBasket();
  const name = t({ en: "Quote list", bn: "কোটেশন লিস্ট" });
  return (
    <button
      type="button"
      onClick={() => setIsOpen(true)}
      aria-label={`${name} (${items.length})`}
      className="group flex shrink-0 items-center gap-3 font-nav text-[13px] font-bold uppercase text-white"
    >
      <span
        className={`relative grid place-items-center rounded-full border border-white/70 group-hover:bg-white group-hover:text-brand ${size}`}
      >
        <ClipboardList className="size-5" strokeWidth={1.7} />
        <span className="absolute -right-[5px] -top-[4px] grid h-5 min-w-5 place-items-center rounded-full bg-lime px-1 text-[11px] text-ink">
          {items.length}
        </span>
      </span>
      {label && <span className="hidden xl:inline">{name}</span>}
    </button>
  );
}

export function Header({ onMenu }: { onMenu: () => void }) {
  const { t } = useLanguage();
  const { setIsCallModalOpen } = useRfqBasket();
  const pathname = usePathname();
  const condensed = useScrolled(230);
  const mainLabel = t({ en: "Main", bn: "প্রধান মেনু" });

  return (
    // "contents" lets the phone bar stick for the whole page, not just this block.
    <header className="no-print contents">
      <TopStrip />

      {/* Phones and tablets */}
      <div className="on-brand sticky top-0 z-40 bg-brand text-white lg:hidden">
        <div className="wrap flex h-[62px] items-center justify-between">
          <button
            type="button"
            onClick={onMenu}
            aria-label={t({ en: "Menu and categories", bn: "মেনু ও বিভাগ" })}
            className="-ml-[10px] grid size-11 place-items-center"
          >
            <Menu className="size-[26px]" strokeWidth={1.7} />
          </button>
          <Link href="/">
            <Logo light className="h-[42px] w-auto" />
          </Link>
          <QuoteListButton size="size-[42px]" />
        </div>
      </div>
      <div className="on-brand bg-brand pb-[14px] lg:hidden">
        <div className="wrap">
          <SearchBox />
        </div>
      </div>

      {/* Desktop */}
      <div className="on-brand hidden bg-brand text-white lg:block">
        <div className="wrap flex h-[106px] items-center gap-8">
          <Link href="/" className="shrink-0">
            <Logo light className="h-[62px] w-auto" />
          </Link>
          <SearchBox id={SEARCH_ID} withCategories className="min-w-0 grow" />
          <button
            type="button"
            onClick={() => setIsCallModalOpen(true)}
            className="group flex shrink-0 items-center gap-[10px] text-left"
          >
            <Phone className="size-[22px]" strokeWidth={1.6} />
            <span className="leading-tight">
              <span className="block text-[13px]">{t({ en: "Call the sales office", bn: "সেলস অফিসে কল করুন" })}</span>
              <span className="block text-[18px] font-semibold group-hover:underline">{COMPANY_INFO.phonePrimary}</span>
            </span>
          </button>
          <QuoteListButton label />
        </div>
      </div>

      <div className="relative z-30 hidden border-b border-line bg-white lg:block">
        <div className="wrap flex h-[51px] items-center">
          <BrowseCategories />
          <nav aria-label={mainLabel} className="h-full">
            <ul className="flex h-full items-center pl-[10px] font-nav text-[13px] font-bold uppercase text-ink">
              {MAIN_LINKS.map((link) => (
                <li key={link.href} className="h-full">
                  <Link
                    href={link.href}
                    aria-current={isCurrent(link.href, pathname) ? "page" : undefined}
                    className="mx-[10px] flex h-full items-center border-b-[3px] border-transparent pt-[3px] hover:text-brand aria-[current]:border-lime-dark aria-[current]:text-brand"
                  >
                    {t(link.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="ml-auto hidden items-center gap-2 text-[14px] text-body xl:flex">
            <Clock className="size-4 text-brand" strokeWidth={1.8} />
            {t({ en: "Saturday to Thursday, 9 AM to 8 PM", bn: "শনি থেকে বৃহস্পতি, সকাল ৯টা – রাত ৮টা" })}
          </p>
        </div>
      </div>

      {/* Condensed bar once the full header has scrolled away */}
      <div
        inert={!condensed}
        className={`on-brand fixed inset-x-0 top-0 z-40 hidden bg-brand text-white shadow-[0_1px_6px_rgb(20_30_8/0.35)] transition-transform duration-200 lg:block ${
          condensed ? "translate-y-0" : "invisible -translate-y-full"
        }`}
      >
        <div className="wrap flex h-[60px] items-center justify-between gap-6">
          <Link href="/" className="shrink-0">
            <Logo light className="h-[42px] w-auto" />
          </Link>
          <nav aria-label={mainLabel} className="h-full">
            <ul className="flex h-full items-center font-nav text-[13px] font-bold uppercase">
              {MAIN_LINKS.map((link) => (
                <li key={link.href} className="h-full">
                  <Link
                    href={link.href}
                    aria-current={isCurrent(link.href, pathname) ? "page" : undefined}
                    className="mx-3 flex h-full items-center border-b-[3px] border-transparent pt-[3px] hover:border-white/60 aria-[current]:border-lime"
                  >
                    {t(link.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => document.getElementById(SEARCH_ID)?.focus()}
              aria-label={t({ en: "Search products", bn: "পণ্য খুঁজুন" })}
              className="grid size-[42px] place-items-center rounded-full hover:bg-brand-dark"
            >
              <Search className="size-5" strokeWidth={1.8} />
            </button>
            <button
              type="button"
              onClick={() => setIsCallModalOpen(true)}
              aria-label={t({ en: "Call us", bn: "কল করুন" })}
              className="grid size-[42px] place-items-center rounded-full hover:bg-brand-dark"
            >
              <Phone className="size-5" strokeWidth={1.7} />
            </button>
            <QuoteListButton size="size-[42px]" />
          </div>
        </div>
      </div>
    </header>
  );
}
