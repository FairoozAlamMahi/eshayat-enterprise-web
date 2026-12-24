"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  PhoneCall,
  ClipboardList,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  FileDown,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useRfqBasket } from "@/context/RfqBasketContext";
import { UI_TEXT } from "@/data/translations";
import { DIVISIONS } from "@/data/divisions";

export function Navbar() {
  const pathname = usePathname();
  const { t, lang, setLang } = useLanguage();
  const { items, setIsOpen, setIsCallModalOpen } = useRfqBasket();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [divisionsOpen, setDivisionsOpen] = useState(false);
  const [onDarkSurface, setOnDarkSurface] = useState(true);

  const hasDarkHero =
    pathname === "/" ||
    pathname === "/products" ||
    pathname === "/institutional-supply" ||
    pathname === "/contact";

  useEffect(() => {
    const checkSurface = () => {
      const y = window.scrollY;
      const footerEl = document.getElementById("site-footer");
      let overFooter = false;
      if (footerEl) {
        const rect = footerEl.getBoundingClientRect();
        overFooter = rect.top <= 88;
      }

      if (overFooter) {
        setOnDarkSurface(true);
        return;
      }

      if (!hasDarkHero) {
        setOnDarkSurface(false);
        return;
      }

      const heroThreshold = pathname === "/" ? 520 : 200;
      setOnDarkSurface(y < heroThreshold);
    };

    checkSurface();
    window.addEventListener("scroll", checkSurface, { passive: true });
    window.addEventListener("resize", checkSurface, { passive: true });
    return () => {
      window.removeEventListener("scroll", checkSurface);
      window.removeEventListener("resize", checkSurface);
    };
  }, [pathname, hasDarkHero]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href);

  if (pathname?.startsWith("/catalog-print")) {
    return null;
  }

  return (
    <header className="fixed top-4 left-0 right-0 z-40 px-4 pointer-events-none print:hidden">
      <div
        className={`ib-nav-pill pointer-events-auto mx-auto w-[min(1160px,100%)] h-14 px-3 sm:px-4 flex items-center justify-between gap-2 ${
          onDarkSurface ? "on-hero" : "on-light"
        }`}
      >
        {/* Brand Mark & Wordmark */}
        <Link
          href="/"
          className="flex items-center gap-2.5 min-w-0 shrink-0"
        >
          <div
            className={`w-8 h-8 rounded-[8px] flex items-center justify-center overflow-hidden shrink-0 ${
              onDarkSurface
                ? "bg-[#fdfbf7] p-1"
                : "bg-white border border-[rgba(20,33,46,0.1)] p-1"
            }`}
          >
            <img
              src="/images/brand/emblem.png"
              alt="M/S Eshayat Enterprise"
              className="w-full h-full object-contain"
            />
          </div>
          <span
            className={`font-[family-name:var(--font-bricolage)] font-medium text-base leading-none whitespace-nowrap ${
              onDarkSurface ? "text-[#f4f6f9]" : "text-[#14212e]"
            }`}
          >
            {lang === "bn" ? "এশায়াত এন্টারপ্রাইজ" : "Eshayat Enterprise"}
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1 shrink-0">
          <div
            className="relative"
            onMouseEnter={() => setDivisionsOpen(true)}
            onMouseLeave={() => setDivisionsOpen(false)}
          >
            <Link
              href="/products"
              className={`px-3 h-9 rounded-[8px] text-sm font-normal whitespace-nowrap inline-flex items-center gap-1.5 transition-colors ${
                isActive("/products")
                  ? onDarkSurface
                    ? "bg-white/12 text-white font-medium"
                    : "bg-[#efeae0] text-[#14212e] font-medium"
                  : onDarkSurface
                  ? "text-[#cfd8e3] hover:text-white hover:bg-white/8"
                  : "text-[#4e5864] hover:text-[#14212e] hover:bg-[#efeae0]/70"
              }`}
            >
              <span>{t(UI_TEXT.nav.catalogue)}</span>
              <ChevronDown className="w-4 h-4 stroke-[1.5] opacity-75 shrink-0" />
            </Link>

            {divisionsOpen && (
              <div className="absolute left-0 top-full pt-2 w-80 z-50">
                <div className="rounded-[12px] bg-[#fdfbf7] border border-[rgba(20,33,46,0.12)] shadow-[0_8px_24px_rgba(20,33,46,0.08)] p-2 grid gap-1 text-[#14212e]">
                  <div className="px-3 py-1.5 text-xs font-medium text-[#687380] border-b border-[rgba(20,33,46,0.08)]">
                    {lang === "bn"
                      ? "ছয়টি সরবরাহ বিভাগ"
                      : "Six supply divisions"}
                  </div>
                  {DIVISIONS.map((div) => (
                    <Link
                      key={div.id}
                      href={`/products?division=${div.id}`}
                      onClick={() => setDivisionsOpen(false)}
                      className="px-3 py-2 rounded-[8px] hover:bg-[#efeae0] flex items-center justify-between gap-2 transition-colors group"
                    >
                      <div className="min-w-0">
                        <div className="text-[13px] font-medium text-[#14212e] truncate">
                          {t(div.shortName)}
                        </div>
                        <div className="text-xs text-[#687380] truncate">
                          {div.subcategories.map((s) => t(s.name)).join(" · ")}
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 stroke-[1.5] text-[#687380] group-hover:text-[#14212e] shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/institutional-supply"
            className={`px-3 h-9 rounded-[8px] text-sm font-normal whitespace-nowrap inline-flex items-center transition-colors ${
              isActive("/institutional-supply")
                ? onDarkSurface
                  ? "bg-white/12 text-white font-medium"
                  : "bg-[#efeae0] text-[#14212e] font-medium"
                : onDarkSurface
                ? "text-[#cfd8e3] hover:text-white hover:bg-white/8"
                : "text-[#4e5864] hover:text-[#14212e] hover:bg-[#efeae0]/70"
            }`}
          >
            {t(UI_TEXT.nav.institutional)}
          </Link>

          <Link
            href="/catalog-print"
            className={`px-3 h-9 rounded-[8px] text-sm font-normal whitespace-nowrap inline-flex items-center gap-1.5 transition-colors ${
              onDarkSurface
                ? "text-[#cfd8e3] hover:text-white hover:bg-white/8"
                : "text-[#4e5864] hover:text-[#14212e] hover:bg-[#efeae0]/70"
            }`}
          >
            <FileDown className="w-4 h-4 stroke-[1.5] shrink-0" />
            <span>{lang === "bn" ? "প্রোফাইল PDF" : "Profile PDF"}</span>
          </Link>

          <Link
            href="/contact"
            className={`px-3 h-9 rounded-[8px] text-sm font-normal whitespace-nowrap inline-flex items-center transition-colors ${
              isActive("/contact")
                ? onDarkSurface
                  ? "bg-white/12 text-white font-medium"
                  : "bg-[#efeae0] text-[#14212e] font-medium"
                : onDarkSurface
                ? "text-[#cfd8e3] hover:text-white hover:bg-white/8"
                : "text-[#4e5864] hover:text-[#14212e] hover:bg-[#efeae0]/70"
            }`}
          >
            {t(UI_TEXT.nav.contact)}
          </Link>
        </nav>

        {/* Quiet Right Controls: Language + Quote List + Single Primary Button */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            className={`inline-flex items-center rounded-[8px] p-0.5 border text-xs font-medium ${
              onDarkSurface
                ? "bg-white/6 border-white/12"
                : "bg-[#efeae0] border-[rgba(20,33,46,0.08)]"
            }`}
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`px-2 h-7 rounded-[6px] transition-colors cursor-pointer ${
                lang === "en"
                  ? onDarkSurface
                    ? "bg-[#fdfbf7] text-[#101d30]"
                    : "bg-[#101d30] text-[#fdfbf7]"
                  : onDarkSurface
                  ? "text-[#cfd8e3] hover:text-white"
                  : "text-[#4e5864] hover:text-[#14212e]"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("bn")}
              className={`px-2 h-7 rounded-[6px] transition-colors cursor-pointer ${
                lang === "bn"
                  ? onDarkSurface
                    ? "bg-[#fdfbf7] text-[#101d30]"
                    : "bg-[#101d30] text-[#fdfbf7]"
                  : onDarkSurface
                  ? "text-[#cfd8e3] hover:text-white"
                  : "text-[#4e5864] hover:text-[#14212e]"
              }`}
            >
              বাং
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className={`inline-flex items-center gap-2 px-2.5 h-9 rounded-[8px] text-sm font-normal transition-colors cursor-pointer ${
              onDarkSurface
                ? "text-[#cfd8e3] hover:text-white hover:bg-white/8"
                : "text-[#4e5864] hover:text-[#14212e] hover:bg-[#efeae0]"
            }`}
            title="Quotation list"
          >
            <ClipboardList className="w-4 h-4 stroke-[1.5] shrink-0" />
            <span className="hidden xl:inline">{t(UI_TEXT.nav.quoteList)}</span>
            {items.length > 0 && (
              <span className="font-mono text-xs tabular-nums text-[#1f5594] bg-[#fdfbf7] px-1.5 py-0.5 rounded-[4px] leading-none">
                {items.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsCallModalOpen(true)}
            className={`hidden sm:inline-flex items-center gap-2 px-3.5 h-9 rounded-[8px] text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
              onDarkSurface
                ? "bg-[#fdfbf7] hover:bg-white text-[#101d30]"
                : "bg-[#101d30] hover:bg-[#1a2d47] text-[#fdfbf7]"
            }`}
          >
            <PhoneCall className="w-4 h-4 stroke-[1.5] shrink-0" />
            <span>{lang === "bn" ? "যোগাযোগ" : "Contact desk"}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden p-2 rounded-[8px] border transition-colors cursor-pointer ${
              onDarkSurface
                ? "border-white/14 text-white hover:bg-white/10"
                : "border-[rgba(20,33,46,0.12)] text-[#14212e] hover:bg-[#efeae0]"
            }`}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4 stroke-[1.5]" />
            ) : (
              <Menu className="w-4 h-4 stroke-[1.5]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden pointer-events-auto mx-auto mt-2 w-[min(1160px,100%)] rounded-[16px] bg-[#fdfbf7] border border-[rgba(20,33,46,0.12)] shadow-[0_8px_24px_rgba(20,33,46,0.1)] p-4 space-y-4 text-[#14212e] max-h-[78vh] overflow-y-auto">
          <div className="grid gap-1">
            {[
              { href: "/", label: t(UI_TEXT.nav.home) },
              { href: "/products", label: t(UI_TEXT.nav.catalogue) },
              {
                href: "/institutional-supply",
                label: t(UI_TEXT.nav.institutional),
              },
              { href: "/catalog-print", label: t(UI_TEXT.nav.downloadPdf) },
              { href: "/contact", label: t(UI_TEXT.nav.contact) },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-[8px] font-medium text-sm text-[#14212e] hover:bg-[#efeae0] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="pt-3 border-t border-[rgba(20,33,46,0.08)]">
            <div className="text-xs font-medium text-[#687380] px-3 mb-2">
              {lang === "bn" ? "ছয়টি পণ্য বিভাগ" : "Six supply divisions"}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {DIVISIONS.map((div) => (
                <Link
                  key={div.id}
                  href={`/products?division=${div.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-[8px] bg-[#f7f4ee] hover:bg-[#efeae0] text-xs font-medium text-[#14212e] flex items-center justify-between"
                >
                  <span className="truncate">{t(div.shortName)}</span>
                  <ArrowRight className="w-4 h-4 stroke-[1.5] text-[#687380] shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
