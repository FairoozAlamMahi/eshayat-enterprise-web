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
      className="ib-footer-canvas relative overflow-hidden border-t border-white/10 pb-20 md:pb-0 print:hidden"
    >
      <div className="w-[min(1120px,calc(100%-32px))] sm:w-[min(1120px,calc(100%-64px))] mx-auto pt-20 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)] gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Institutional Contact Panel */}
          <div className="ib-panel-dark rounded-[16px] p-6 sm:p-8 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[8px] bg-[#fdfbf7] p-1.5 flex items-center justify-center shrink-0">
                <img
                  src="/images/brand/emblem.png"
                  alt="M/S Eshayat Enterprise"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <div className="font-[family-name:var(--font-bricolage)] font-medium text-base text-[#f4f6f9]">
                  {t(COMPANY_INFO.name)}
                </div>
                <div className="text-xs text-[#9aa8ba]">
                  {t(COMPANY_INFO.shortTagline)}
                </div>
              </div>
            </div>

            <h2 className="font-[family-name:var(--font-bricolage)] font-medium text-[clamp(26px,3vw,36px)] text-[#f4f6f9] leading-[1.1] tracking-[-0.02em]">
              {lang === "bn"
                ? "আপনার প্রাতিষ্ঠানিক বা পাইকারি চাহিদা নিয়ে কথা বলুন"
                : "Discuss your institutional supply requirements"}
            </h2>

            <p className="text-sm text-[#a8b6c7] leading-relaxed max-w-lg">
              {lang === "bn"
                ? "ল্যাব গ্লাসওয়্যার, পিপিই, ইন্ডাস্ট্রিয়াল সেফটি এবং হাসপাতাল টেন্ডারের জন্য সরাসরি আমাদের মিরপুর ডেস্কে যোগাযোগ করুন।"
                : "Direct importer and enlisted institutional vendor serving hospitals, pharmaceutical laboratories, and industrial plants across Bangladesh."}
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent({ type: "whatsapp_click" })}
                className="ib-btn ib-btn-light"
              >
                <MessageCircle className="w-4 h-4 stroke-[1.5]" />
                <span className="tabular-nums">
                  {lang === "bn"
                    ? `হোয়াটসঅ্যাপ (${COMPANY_INFO.phonePrimary})`
                    : `WhatsApp ${COMPANY_INFO.phonePrimary}`}
                </span>
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="ib-btn ib-btn-dark"
              >
                <Mail className="w-4 h-4 stroke-[1.5]" />
                <span>{lang === "bn" ? "ইমেইল পাঠান" : "Email tender desk"}</span>
              </a>
            </div>

            <div className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#a8b6c7]">
              <a
                href={`tel:${COMPANY_INFO.phoneSalesRaw}`}
                onClick={() =>
                  trackEvent({ type: "call_click", phoneLine: "01309-816266" })
                }
                className="flex items-center gap-2 hover:text-white transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 stroke-[1.5] text-[#8396ad] shrink-0" />
                <span>
                  {t(COMPANY_INFO.managerName)} · {COMPANY_INFO.phoneSales}
                </span>
              </a>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 stroke-[1.5] text-[#8396ad] shrink-0 mt-0.5" />
                <span>{t(COMPANY_INFO.shortAddress)}</span>
              </div>
            </div>
          </div>

          {/* Column 2: Divisions */}
          <div className="space-y-4 pt-2">
            <h3 className="text-sm font-medium text-[#f4f6f9]">
              {lang === "bn" ? "পণ্য বিভাগসমূহ" : "Divisions"}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#a8b6c7]">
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
            <h3 className="text-sm font-medium text-[#f4f6f9]">
              {lang === "bn" ? "যোগাযোগ ও তথ্য" : "Connect"}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#a8b6c7]">
              <li>
                <Link
                  href="/institutional-supply"
                  className="hover:text-white transition-colors"
                >
                  {lang === "bn"
                    ? "প্রাতিষ্ঠানিক ও টেন্ডার সাপ্লাই"
                    : "Institutional tenders"}
                </Link>
              </li>
              <li>
                <Link
                  href="/catalog-print"
                  className="hover:text-white transition-colors inline-flex items-center gap-2"
                >
                  <FileDown className="w-4 h-4 stroke-[1.5] text-[#8396ad]" />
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
                  {lang === "bn" ? "অফিস ও যোগাযোগ" : "Mirpur office"}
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

        {/* Hairline Meta Bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8396ad]">
          <div>
            © {new Date().getFullYear()} {t(COMPANY_INFO.name)} ·{" "}
            {lang === "bn"
              ? "পূর্ব শেওড়াপাড়া, মিরপুর, ঢাকা-১২১৬"
              : "East Shewrapara, Mirpur, Dhaka-1216"}
          </div>
          <div className="flex items-center gap-6">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <ArrowUp className="w-4 h-4 stroke-[1.5]" />
              <span>{lang === "bn" ? "উপরে ফিরুন" : "Back to top"}</span>
            </a>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              title="Staff portal"
            >
              <Lock className="w-3.5 h-3.5 stroke-[1.5]" />
              <span>{lang === "bn" ? "পোর্টাল" : "Staff"}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Quiet Cropped Architectural Wordmark (No neon glow) */}
      <div className="relative w-full overflow-hidden pt-2">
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
