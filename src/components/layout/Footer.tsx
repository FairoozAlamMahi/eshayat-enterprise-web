"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { COMPANY_INFO } from "@/data/translations";
import { CATEGORIES, catalogueHref } from "@/data/categories";
import { trackEvent } from "@/lib/trackClient";
import { Logo } from "@/components/layout/Header";
import { FacebookIcon, WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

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
      className={`w-full border-0 bg-brand-wash ${className}`}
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
  const heading = "mb-4 text-[16px] font-semibold text-ink";
  const box = "rounded-card border-2 border-leaf/70 px-5 py-4";

  return (
    <footer className="no-print mt-[60px] bg-white">
      <div className="wrap grid gap-x-10 gap-y-9 pb-9 pt-11 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_1fr_1.35fr]">
        <div>
          <Logo className="h-[58px] w-auto" />
          <p className="mt-5 max-w-[340px]">
            {t({
              en: "Importer and wholesaler of laboratory glassware, protective equipment, industrial safety gear and maintenance supplies in Mirpur, Dhaka.",
              bn: "ঢাকার মিরপুরে ল্যাব গ্লাসওয়্যার, পিপিই, ইন্ডাস্ট্রিয়াল সেফটি ও রক্ষণাবেক্ষণ সামগ্রীর আমদানিকারক ও পাইকারি বিক্রেতা।",
            })}
          </p>
          <div className="mt-5 flex gap-[10px]">
            <a
              href={COMPANY_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="grid size-10 place-items-center rounded-full bg-[#1877f2] text-white hover:brightness-90"
            >
              <FacebookIcon className="size-5" />
            </a>
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent({ type: "whatsapp_click" })}
              aria-label="WhatsApp"
              className="grid size-10 place-items-center rounded-full bg-leaf text-white hover:bg-leaf-dark"
            >
              <WhatsAppIcon className="size-5" />
            </a>
          </div>
        </div>

        <nav aria-label={t({ en: "Categories", bn: "বিভাগ" })}>
          <h2 className={heading}>{t({ en: "Categories", bn: "বিভাগ" })}</h2>
          <ul className="space-y-[9px]">
            {CATEGORIES.map((c) => (
              <li key={c.id}>
                <Link href={catalogueHref(c.id)} className="hover:text-brand">
                  {t(c.label)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={t({ en: "Company", bn: "প্রতিষ্ঠান" })}>
          <h2 className={heading}>{t({ en: "Company", bn: "প্রতিষ্ঠান" })}</h2>
          <ul className="space-y-[9px]">
            {pages.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className="hover:text-brand">
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={heading}>{t({ en: "Find us", bn: "আমাদের ঠিকানা" })}</h2>
          <OfficeMap className="h-[190px] rounded-card" />
        </div>
      </div>

      <div className="wrap grid gap-[15px] pb-9 md:grid-cols-3">
        <div className={box}>
          <h3 className="text-[16px] font-semibold text-ink">
            {t({ en: "Sales and WhatsApp", bn: "সেলস ও হোয়াটসঅ্যাপ" })}
          </h3>
          <p className="mt-1">
            <a href={`tel:${COMPANY_INFO.phonePrimaryRaw}`} className="font-semibold text-brand-dark hover:underline">
              {COMPANY_INFO.phonePrimary}
            </a>
          </p>
          <p>
            <a href={`mailto:${COMPANY_INFO.email}`} className="break-all hover:text-brand">
              {COMPANY_INFO.email}
            </a>
          </p>
        </div>
        <div className={box}>
          <h3 className="text-[16px] font-semibold text-ink">
            {t(COMPANY_INFO.managerName)}, {t(COMPANY_INFO.managerRole)}
          </h3>
          <p className="mt-1">
            <a href={`tel:${COMPANY_INFO.phoneSalesRaw}`} className="font-semibold text-brand-dark hover:underline">
              {COMPANY_INFO.phoneSales}
            </a>
          </p>
          <p>{t({ en: "Tenders, bulk orders and samples", bn: "টেন্ডার, বাল্ক অর্ডার ও স্যাম্পল" })}</p>
        </div>
        <div className={box}>
          <h3 className="text-[16px] font-semibold text-ink">{t({ en: "Office", bn: "অফিস" })}</h3>
          <p className="mt-1">
            <a href={MAP_LINK} target="_blank" rel="noopener noreferrer" className="hover:text-brand">
              {t(COMPANY_INFO.address)}
            </a>
          </p>
          <p>{t({ en: "Saturday to Thursday, 9 AM to 8 PM", bn: "শনি থেকে বৃহস্পতি, সকাল ৯টা – রাত ৮টা" })}</p>
        </div>
      </div>

      <div className="bg-brand-tint">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-4 text-[14px]">
          <p>
            © {new Date().getFullYear()} {t(COMPANY_INFO.name)}
          </p>
          <Link href="/admin" className="hover:text-brand">
            {t({ en: "Staff login", bn: "স্টাফ লগইন" })}
          </Link>
        </div>
      </div>
    </footer>
  );
}
