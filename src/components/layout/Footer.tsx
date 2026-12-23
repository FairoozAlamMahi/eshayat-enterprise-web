"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Phone,
  Mail,
  MapPin,
  Lock,
  ArrowUp,
  MessageCircle,
  FileDown,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { COMPANY_INFO } from "@/data/translations";
import { DIVISIONS } from "@/data/divisions";
import { trackEvent } from "@/lib/trackClient";

export function Footer() {
  const { lang, t } = useLanguage();
  const pathname = usePathname();

  if (pathname?.startsWith("/catalog-print")) {
    return null;
  }

  return (
    <footer
      id="site-footer"
      className="ib-footer-canvas relative overflow-hidden pb-16 md:pb-0 print:hidden"
    >
      {/* Main 3-Column Directory matching Icebreakers .footer-directory */}
      <div className="w-[min(1120px,calc(100%-32px))] sm:w-[min(1120px,calc(100%-64px))] mx-auto pt-20 pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,2.1fr)_minmax(0,1fr)_minmax(0,1fr)] gap-10 lg:gap-12 items-start">
          {/* Left Column: Dark Optical Glass Contact Panel */}
          <div className="ib-glass-panel-dark rounded-[24px] p-6 sm:p-8 space-y-6">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-[12px] bg-white/95 p-1.5 flex items-center justify-center shrink-0">
                <img
                  src="/images/brand/emblem.png"
                  alt="M/S Eshayat Enterprise"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <div className="font-[family-name:var(--font-bricolage)] font-bold text-lg text-white tracking-[-0.03em]">
                  {t(COMPANY_INFO.name)}
                </div>
                <div className="text-xs text-[#b8c8dc]">
                  {t(COMPANY_INFO.shortTagline)}
                </div>
              </div>
            </div>

            <h2 className="font-[family-name:var(--font-bricolage)] font-semibold text-[clamp(26px,3.2vw,38px)] text-white leading-[1.08] tracking-[-0.04em]">
              {lang === "bn"
                ? "আপনার প্রাতিষ্ঠানিক বা পাইকারি চাহিদা নিয়ে কথা বলুন"
                : "Let's discuss your institutional supply requirements"}
            </h2>

            <p className="text-sm text-[#b8c8dc] leading-relaxed max-w-lg">
              {lang === "bn"
                ? "ল্যাব গ্লাসওয়্যার, পিপিই, ইন্ডাস্ট্রিয়াল সেফটি এবং হাসপাতাল টেন্ডারের জন্য সরাসরি আমাদের মিরপুর ডেস্কে যোগাযোগ করুন।"
                : "Direct importer and enlisted institutional vendor serving hospitals, pharmaceutical laboratories, and industrial plants across Bangladesh."}
            </p>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent({ type: "whatsapp_click" })}
                className="ib-btn ib-btn-light text-xs sm:text-sm"
              >
                <MessageCircle className="w-4 h-4 text-[#2462a9]" />
                <span>
                  {lang === "bn"
                    ? `হোয়াটসঅ্যাপ (${COMPANY_INFO.phonePrimary})`
                    : `WhatsApp ${COMPANY_INFO.phonePrimary}`}
                </span>
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="ib-btn ib-btn-dark text-xs sm:text-sm"
              >
                <Mail className="w-4 h-4 text-[#b9d8ff]" />
                <span>{lang === "bn" ? "ইমেইল পাঠান" : "Email tender desk"}</span>
              </a>
            </div>

            <div className="pt-4 border-t border-white/12 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#d5e0ec]">
              <a
                href={`tel:${COMPANY_INFO.phoneSalesRaw}`}
                onClick={() =>
                  trackEvent({ type: "call_click", phoneLine: "01309-816266" })
                }
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#77b6f0] shrink-0" />
                <span>
                  {t(COMPANY_INFO.managerName)} · {COMPANY_INFO.phoneSales}
                </span>
              </a>
              <div className="flex items-start gap-2 text-[#b8c8dc]">
                <MapPin className="w-3.5 h-3.5 text-[#77b6f0] shrink-0 mt-0.5" />
                <span>{t(COMPANY_INFO.shortAddress)}</span>
              </div>
            </div>
          </div>

          {/* Column 2: Explore / Divisions */}
          <div className="space-y-4 pt-2">
            <h3 className="font-[family-name:var(--font-bricolage)] text-sm font-semibold text-white tracking-[-0.02em]">
              {lang === "bn" ? "পণ্য বিভাগসমূহ" : "Explore"}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#d5e0ec]">
              <li>
                <Link
                  href="/products"
                  className="hover:text-white transition-colors"
                >
                  {lang === "bn" ? "সম্পূর্ণ ক্যাটালগ" : "Full catalogue"}
                </Link>
              </li>
              {DIVISIONS.map((div) => (
                <li key={div.id}>
                  <Link
                    href={`/products?division=${div.id}`}
                    className="hover:text-white transition-colors"
                  >
                    {t(div.shortName)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Connect */}
          <div className="space-y-4 pt-2">
            <h3 className="font-[family-name:var(--font-bricolage)] text-sm font-semibold text-white tracking-[-0.02em]">
              {lang === "bn" ? "যোগাযোগ ও তথ্য" : "Connect"}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#d5e0ec]">
              <li>
                <Link
                  href="/institutional-supply"
                  className="hover:text-white transition-colors"
                >
                  {lang === "bn"
                    ? "প্রাতিষ্ঠানিক ও টেন্ডার সাপ্লাই"
                    : "Institutional & tenders"}
                </Link>
              </li>
              <li>
                <Link
                  href="/catalog-print"
                  className="hover:text-white transition-colors inline-flex items-center gap-1.5"
                >
                  <FileDown className="w-3.5 h-3.5 text-[#77b6f0]" />
                  <span>
                    {lang === "bn"
                      ? "কোম্পানি প্রোফাইল (PDF)"
                      : "Company profile (PDF)"}
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-white transition-colors"
                >
                  {lang === "bn" ? "অফিস ও যোগাযোগ" : "Mirpur office & contact"}
                </Link>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Hairline Meta Bar (.foot) */}
        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#b8c8dc]">
          <div>
            © {new Date().getFullYear()} {t(COMPANY_INFO.name)}.{" "}
            {lang === "bn"
              ? "পূর্ব শেওড়াপাড়া, মিরপুর, ঢাকা-১২১৬।"
              : "East Shewrapara, Mirpur, Dhaka-1216."}
          </div>
          <div className="flex items-center gap-5">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>{lang === "bn" ? "উপরে ফিরুন" : "Back to top"}</span>
            </a>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1 text-[#b8c8dc]/60 hover:text-white transition-colors"
              title="Staff Portal"
            >
              <Lock className="w-3 h-3" />
              <span>{lang === "bn" ? "পোর্টাল" : "Staff"}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Signature Bottom-Cropped Glowing Wordmark (.footer-signature) */}
      <div className="relative w-full overflow-hidden pt-4">
        <div className="ib-footer-glow absolute inset-0 pointer-events-none" />
        <div
          aria-hidden="true"
          className="ib-footer-signature relative text-center whitespace-nowrap px-4"
        >
          Eshayat Enterprise
        </div>
      </div>
    </footer>
  );
}
