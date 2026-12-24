"use client";

import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { COMPANY_INFO } from "@/data/translations";
import { CATEGORIES, catalogueHref } from "@/data/categories";
import { trackEvent } from "@/lib/trackClient";
import { Logo } from "@/components/layout/Header";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export const MAP_LINK =
  "https://maps.google.com/?q=1035/1+East+Shewrapara+Mirpur+Dhaka+1216";
export const MAP_EMBED =
  "https://maps.google.com/maps?q=East%20Shewrapara,%20Mirpur,%20Dhaka%201216,%20Bangladesh&t=&z=15&ie=UTF8&iwloc=&output=embed";

export function OfficeMap({ className = "" }: { className?: string }) {
  return (
    <iframe
      title="Map of East Shewrapara, Mirpur, Dhaka"
      src={MAP_EMBED}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      className={`w-full border-0 bg-panel ${className}`}
    />
  );
}

export function Footer() {
  const { t } = useLanguage();

  const pages = [
    { href: "/products", label: t({ en: "All products", bn: "সকল পণ্য" }) },
    { href: "/institutional-supply", label: t({ en: "Hospital and tender supply", bn: "হাসপাতাল ও টেন্ডার সরবরাহ" }) },
    { href: "/catalog-print", label: t({ en: "Printable catalogue", bn: "প্রিন্ট ক্যাটালগ" }) },
    { href: "/contact", label: t({ en: "Contact and office", bn: "যোগাযোগ ও অফিস" }) },
    { href: "/contact#quote", label: t({ en: "Request a quote", bn: "কোটেশন নিন" }) },
  ];
  const heading = "mb-[18px] text-[16px] font-semibold uppercase text-ink";
  const row = "flex gap-[11px]";
  const icon = "mt-[3px] size-[17px] shrink-0 text-brand";
  const link = "hover:text-brand hover:underline";

  return (
    <footer className="no-print mt-14 border-t border-line bg-white">
      <div className="wrap grid gap-x-10 gap-y-10 pb-11 pt-12 md:grid-cols-2 lg:grid-cols-3">
        <div>
          <Logo className="h-[84px] w-auto" />
          <p className="mt-6">
            {t({ en: "To see or collect products, visit the office:", bn: "পণ্য দেখতে বা নিতে অফিসে আসুন:" })}
          </p>
          <ul className="mt-3 space-y-[9px]">
            <li className={row}>
              <MapPin className={icon} strokeWidth={1.8} />
              <a href={MAP_LINK} target="_blank" rel="noopener noreferrer" className={link}>
                {t(COMPANY_INFO.address)}
              </a>
            </li>
            <li className={row}>
              <Phone className={icon} strokeWidth={1.8} />
              <a
                href={`tel:${COMPANY_INFO.phonePrimaryRaw}`}
                onClick={() => trackEvent({ type: "call_click", phoneLine: "01862-679456" })}
                className={link}
              >
                {COMPANY_INFO.phonePrimary}
              </a>
            </li>
            <li className={row}>
              <Mail className={icon} strokeWidth={1.8} />
              <a href={`mailto:${COMPANY_INFO.email}`} className={`break-all ${link}`}>
                {COMPANY_INFO.email}
              </a>
            </li>
            <li className={row}>
              <Clock className={icon} strokeWidth={1.8} />
              {t({ en: "Saturday to Thursday, 9 AM to 8 PM", bn: "শনি থেকে বৃহস্পতি, সকাল ৯টা – রাত ৮টা" })}
            </li>
          </ul>
        </div>

        <div>
          <h2 className={heading}>{t(COMPANY_INFO.managerRole)}</h2>
          <p className="text-[20px] font-semibold text-ink">{t(COMPANY_INFO.managerName)}</p>
          <p className="mt-2 max-w-[380px]">
            {t({
              en: "For tenders, bulk orders and samples, call the business manager directly. For day to day prices and stock, message the sales office on WhatsApp.",
              bn: "টেন্ডার, বাল্ক অর্ডার ও স্যাম্পলের জন্য সরাসরি বিজনেস ম্যানেজারকে কল করুন। দৈনন্দিন দর ও স্টক জানতে সেলস অফিসের হোয়াটসঅ্যাপে মেসেজ দিন।",
            })}
          </p>
          <div className="mt-5 flex flex-wrap gap-[10px]">
            <a
              href={`tel:${COMPANY_INFO.phoneSalesRaw}`}
              onClick={() => trackEvent({ type: "call_click", phoneLine: "01309-816266" })}
              className="btn btn-brand"
            >
              <Phone className="size-4" />
              {COMPANY_INFO.phoneSales}
            </a>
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
        </div>

        <div className="md:col-span-2 lg:col-span-1">
          <h2 className={heading}>{t({ en: "Find us", bn: "আমাদের ঠিকানা" })}</h2>
          <OfficeMap className="h-[212px]" />
        </div>
      </div>

      <div className="border-t border-line">
        <div className="wrap grid gap-x-10 gap-y-7 py-7 md:grid-cols-2">
          <nav aria-label={t({ en: "Categories", bn: "বিভাগ" })}>
            <h2 className="mb-2 font-semibold text-ink">{t({ en: "Categories", bn: "বিভাগ" })}</h2>
            <ul className="flex flex-wrap gap-x-5 gap-y-[7px]">
              {CATEGORIES.map((c) => (
                <li key={c.id}>
                  <Link href={catalogueHref(c.id)} className={link}>
                    {t(c.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label={t({ en: "Company", bn: "প্রতিষ্ঠান" })}>
            <h2 className="mb-2 font-semibold text-ink">{t({ en: "Company", bn: "প্রতিষ্ঠান" })}</h2>
            <ul className="flex flex-wrap gap-x-5 gap-y-[7px]">
              {pages.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className={link}>
                    {p.label}
                  </Link>
                </li>
              ))}
              <li>
                <a href={COMPANY_INFO.facebookUrl} target="_blank" rel="noopener noreferrer" className={link}>
                  Facebook
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      <div className="border-t border-line">
        <p className="wrap flex flex-wrap justify-center gap-x-3 py-5 text-[14px]">
          <span>
            <strong className="font-semibold text-ink">{t(COMPANY_INFO.name)}</strong> © {new Date().getFullYear()}
          </span>
          <Link href="/admin" className={link}>
            {t({ en: "Staff login", bn: "স্টাফ লগইন" })}
          </Link>
        </p>
      </div>
    </footer>
  );
}
