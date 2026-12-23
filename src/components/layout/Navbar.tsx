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
        overFooter = rect.top <= 90;
      }

      if (overFooter) {
        setOnDarkSurface(true);
        return;
      }

      if (!hasDarkHero) {
        setOnDarkSurface(false);
        return;
      }

      const heroThreshold = pathname === "/" ? 560 : 210;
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

  // Hide on catalog-print
  if (pathname?.startsWith("/catalog-print")) {
    return null;
  }

  return (
    <header className="fixed top-4 left-0 right-0 z-40 px-3 sm:px-4 pointer-events-none print:hidden">
      <div
        className={`ib-nav-pill pointer-events-auto mx-auto w-[min(1160px,100%)] min-h-[60px] px-3 sm:px-4 py-2 flex items-center justify-between gap-2 ${
          onDarkSurface ? "on-hero" : "on-light"
        }`}
      >
        {/* Brand Mark & Wordmark */}
        <Link
          href="/"
          className="flex items-center gap-2 sm:gap-2.5 group min-w-0 shrink-0"
        >
          <div
            className={`w-9 h-9 sm:w-10 sm:h-10 rounded-[11px] flex items-center justify-center overflow-hidden shrink-0 transition-all ${
              onDarkSurface
                ? "bg-white/95 p-1 shadow-xs"
                : "bg-white border border-[#deded8] p-1 shadow-2xs"
            }`}
          >
            <img
              src="/images/brand/emblem.png"
              alt="M/S Eshayat Enterprise"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="min-w-0 leading-tight">
            <div
              className={`font-[family-name:var(--font-bricolage)] font-bold text-[14px] sm:text-[15px] tracking-[-0.035em] whitespace-nowrap ${
                onDarkSurface ? "text-white" : "text-[#101d30]"
              }`}
            >
              {lang === "bn" ? "এশায়াত এন্টারপ্রাইজ" : "Eshayat Enterprise"}
            </div>
            <div
              className={`hidden sm:block text-[10px] font-medium truncate max-w-[155px] xl:max-w-none ${
                onDarkSurface ? "text-[#d2dcec]" : "text-[#59616a]"
              }`}
            >
              {lang === "bn"
                ? "ল্যাব, পিপিই ও ইন্ডাস্ট্রিয়াল সাপ্লাই"
                : "Lab, PPE & Industrial Supply"}
            </div>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-0.5 shrink-0">
          {/* 6 Divisions Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setDivisionsOpen(true)}
            onMouseLeave={() => setDivisionsOpen(false)}
          >
            <Link
              href="/products"
              className={`px-2.5 py-2 rounded-[10px] text-[13px] font-medium whitespace-nowrap inline-flex items-center gap-1 transition-colors ${
                isActive("/products")
                  ? onDarkSurface
                    ? "bg-white/18 text-white"
                    : "bg-[#101d30]/10 text-[#101d30] font-semibold"
                  : onDarkSurface
                  ? "text-white/90 hover:text-[#b9d8ff] hover:bg-white/10"
                  : "text-[#14212e] hover:text-[#2462a9] hover:bg-[#2462a9]/8"
              }`}
            >
              <span>{t(UI_TEXT.nav.catalogue)}</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-75 shrink-0" />
            </Link>

            {divisionsOpen && (
              <div className="absolute left-0 top-full pt-3 w-80 z-50">
                <div className="rounded-[18px] bg-[#fffefd]/95 backdrop-blur-xl border border-white/80 shadow-[0_18px_48px_-12px_rgba(16,29,48,0.22)] p-2 grid gap-0.5 text-[#14212e]">
                  <div className="px-3 py-2 text-[12px] font-semibold text-[#2462a9] border-b border-[#deded8]/80">
                    {lang === "bn"
                      ? "আমাদের ৬টি প্রধান বিভাগ"
                      : "6 Official Supply Divisions"}
                  </div>
                  {DIVISIONS.map((div) => (
                    <Link
                      key={div.id}
                      href={`/products?division=${div.id}`}
                      onClick={() => setDivisionsOpen(false)}
                      className="px-3 py-2 rounded-[12px] hover:bg-[#e7eef7]/70 flex items-center justify-between gap-2 transition-colors group"
                    >
                      <div className="min-w-0">
                        <div className="text-[13px] font-semibold text-[#14212e] group-hover:text-[#2462a9] truncate">
                          {t(div.shortName)}
                        </div>
                        <div className="text-[11px] text-[#59616a] truncate">
                          {div.subcategories.map((s) => t(s.name)).join(" · ")}
                        </div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-[#59616a] group-hover:text-[#2462a9] shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/institutional-supply"
            className={`px-2.5 py-2 rounded-[10px] text-[13px] font-medium whitespace-nowrap transition-colors ${
              isActive("/institutional-supply")
                ? onDarkSurface
                  ? "bg-white/18 text-white"
                  : "bg-[#101d30]/10 text-[#101d30] font-semibold"
                : onDarkSurface
                ? "text-white/90 hover:text-[#b9d8ff] hover:bg-white/10"
                : "text-[#14212e] hover:text-[#2462a9] hover:bg-[#2462a9]/8"
            }`}
          >
            {t(UI_TEXT.nav.institutional)}
          </Link>

          <Link
            href="/catalog-print"
            className={`px-2.5 py-2 rounded-[10px] text-[13px] font-medium whitespace-nowrap inline-flex items-center gap-1.5 transition-colors ${
              onDarkSurface
                ? "text-white/90 hover:text-[#b9d8ff] hover:bg-white/10"
                : "text-[#14212e] hover:text-[#2462a9] hover:bg-[#2462a9]/8"
            }`}
          >
            <FileDown className="w-3.5 h-3.5 opacity-80 shrink-0" />
            <span>{lang === "bn" ? "প্রোফাইল PDF" : "Profile PDF"}</span>
          </Link>

          <Link
            href="/contact"
            className={`px-2.5 py-2 rounded-[10px] text-[13px] font-medium whitespace-nowrap transition-colors ${
              isActive("/contact")
                ? onDarkSurface
                  ? "bg-white/18 text-white"
                  : "bg-[#101d30]/10 text-[#101d30] font-semibold"
                : onDarkSurface
                ? "text-white/90 hover:text-[#b9d8ff] hover:bg-white/10"
                : "text-[#14212e] hover:text-[#2462a9] hover:bg-[#2462a9]/8"
            }`}
          >
            {t(UI_TEXT.nav.contact)}
          </Link>
        </nav>

        {/* Right Actions: Language Pill + Quote List + Call CTA */}
        <div className="flex items-center gap-1.5 shrink-0">
          {/* Compact EN / বাংলা Toggle */}
          <div
            className={`inline-flex items-center rounded-[10px] p-0.5 border text-[11px] font-semibold ${
              onDarkSurface
                ? "bg-white/10 border-white/20"
                : "bg-[#e7eef7]/70 border-[#deded8]"
            }`}
            role="group"
            aria-label="Language Switcher"
          >
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`px-2 py-1 rounded-[8px] transition-all cursor-pointer ${
                lang === "en"
                  ? onDarkSurface
                    ? "bg-white text-[#101d30]"
                    : "bg-[#101d30] text-white"
                  : onDarkSurface
                  ? "text-white/80 hover:text-white"
                  : "text-[#59616a] hover:text-[#14212e]"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("bn")}
              className={`px-2 py-1 rounded-[8px] transition-all cursor-pointer ${
                lang === "bn"
                  ? onDarkSurface
                    ? "bg-white text-[#101d30]"
                    : "bg-[#101d30] text-white"
                  : onDarkSurface
                  ? "text-white/80 hover:text-white"
                  : "text-[#59616a] hover:text-[#14212e]"
              }`}
            >
              বাং
            </button>
          </div>

          {/* Quote List Button */}
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className={`relative inline-flex items-center gap-1.5 px-2.5 h-[36px] rounded-[11px] text-[13px] font-semibold transition-all cursor-pointer border ${
              onDarkSurface
                ? "bg-white/14 hover:bg-white/22 text-white border-white/22"
                : "bg-white/80 hover:bg-white text-[#14212e] border-[#deded8]"
            }`}
            title="Multi-Item Quotation Basket"
          >
            <ClipboardList className="w-4 h-4 shrink-0" />
            <span className="hidden xl:inline">{t(UI_TEXT.nav.quoteList)}</span>
            {items.length > 0 && (
              <span className="bg-[#2462a9] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full leading-none">
                {items.length}
              </span>
            )}
          </button>

          {/* Primary Glass Pill CTA */}
          <button
            type="button"
            onClick={() => setIsCallModalOpen(true)}
            className={`hidden sm:inline-flex items-center gap-1.5 px-3 h-[36px] rounded-[11px] text-[13px] font-semibold whitespace-nowrap transition-all cursor-pointer ${
              onDarkSurface
                ? "bg-white/85 hover:bg-white text-[#101d30] shadow-xs"
                : "bg-[#2462a9]/20 hover:bg-[#2462a9]/30 text-[#101d30] border border-[#2462a9]/25"
            }`}
          >
            <PhoneCall className="w-3.5 h-3.5 shrink-0" />
            <span>{lang === "bn" ? "যোগাযোগ" : "Get in touch"}</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden p-2 rounded-[10px] border transition-colors cursor-pointer ${
              onDarkSurface
                ? "border-white/22 text-white hover:bg-white/15"
                : "border-[#deded8] text-[#14212e] hover:bg-[#e7eef7]"
            }`}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Glass Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden pointer-events-auto mx-auto mt-2 w-[min(1040px,100%)] rounded-[18px] bg-[#fffefd]/96 backdrop-blur-2xl border border-white/80 shadow-[0_20px_50px_rgba(16,29,48,0.2)] p-4 space-y-3 text-[#14212e] max-h-[78vh] overflow-y-auto">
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
                className="px-3.5 py-2.5 rounded-[12px] font-medium text-sm text-[#14212e] hover:bg-[#e7eef7]/70 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="pt-3 border-t border-[#deded8]">
            <div className="text-[12px] font-semibold text-[#2462a9] px-3 mb-2">
              {lang === "bn" ? "৬টি পণ্য বিভাগ" : "6 Supply Divisions"}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {DIVISIONS.map((div) => (
                <Link
                  key={div.id}
                  href={`/products?division=${div.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-[10px] bg-[#f5f3ed] hover:bg-[#e7eef7] text-xs font-medium text-[#14212e] flex items-center justify-between"
                >
                  <span className="truncate">{t(div.shortName)}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#59616a] shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
