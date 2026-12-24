"use client";

import type { ReactNode } from "react";
import { Clock, Mail, MapPin, Phone, UserRound } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { COMPANY_INFO } from "@/data/translations";
import { trackEvent } from "@/lib/trackClient";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { MAP_LINK, OfficeMap } from "@/components/layout/Footer";
import { PageHeader } from "@/components/ui/PageHeader";
import { FacebookIcon, WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

function Line({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <li className="flex gap-4">
      <span className="shrink-0 pt-1 text-brand">{icon}</span>
      <div className="min-w-0">
        <h2 className="text-[18px] font-semibold text-ink">{title}</h2>
        {children}
      </div>
    </li>
  );
}

export default function ContactPage() {
  const { t } = useLanguage();
  const big = "size-[34px]";
  const value = "block text-[17px] font-semibold text-brand-dark hover:underline";

  return (
    <>
      <PageHeader
        title={t({ en: "Contact us", bn: "যোগাযোগ" })}
        photo="/images/scenes/switchgear-mat.webp"
        crumbs={[
          { label: t({ en: "Home", bn: "হোম" }), href: "/" },
          { label: t({ en: "Contact", bn: "যোগাযোগ" }) },
        ]}
      />

      <div className="wrap">
        <ul className="grid gap-x-8 gap-y-8 border-b border-line py-10 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1.25fr]">
          <Line icon={<Phone className={big} strokeWidth={1.3} />} title={t({ en: "Sales office", bn: "সেলস অফিস" })}>
            <a
              href={`tel:${COMPANY_INFO.phonePrimaryRaw}`}
              onClick={() => trackEvent({ type: "call_click", phoneLine: "01862-679456" })}
              className={value}
            >
              {COMPANY_INFO.phonePrimary}
            </a>
            <p>{t({ en: "Prices, stock and orders", bn: "দর, স্টক ও অর্ডার" })}</p>
          </Line>
          <Line icon={<UserRound className={big} strokeWidth={1.3} />} title={t(COMPANY_INFO.managerName)}>
            <a
              href={`tel:${COMPANY_INFO.phoneSalesRaw}`}
              onClick={() => trackEvent({ type: "call_click", phoneLine: "01309-816266" })}
              className={value}
            >
              {COMPANY_INFO.phoneSales}
            </a>
            <p>
              {t({
                en: "Business Manager, tenders and bulk supply",
                bn: "বিজনেস ম্যানেজার, টেন্ডার ও বাল্ক সরবরাহ",
              })}
            </p>
          </Line>
          <Line icon={<WhatsAppIcon className={big} />} title="WhatsApp">
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent({ type: "whatsapp_click" })}
              className={value}
            >
              {COMPANY_INFO.phonePrimary}
            </a>
            <p>{t({ en: "Fastest way to send a list", bn: "লিস্ট পাঠানোর দ্রুততম উপায়" })}</p>
          </Line>
          <Line icon={<Mail className={big} strokeWidth={1.3} />} title={t({ en: "Email", bn: "ইমেইল" })}>
            <a href={`mailto:${COMPANY_INFO.email}`} className={`${value} break-words`}>
              {COMPANY_INFO.email}
            </a>
            <p>{t({ en: "Tender notices and circulars", bn: "টেন্ডার নোটিশ ও সার্কুলার" })}</p>
          </Line>
        </ul>

        <div className="mt-11 grid items-start gap-x-8 gap-y-11 lg:grid-cols-[1fr_2fr]">
          <section id="quote" className="lg:order-2">
            <div className="title-rule">
              <h2>{t({ en: "Ask for a quote", bn: "কোটেশন চান" })}</h2>
            </div>
            <p className="mb-6 mt-4">
              {t({
                en: "Write what you need and how many. We reply by phone, WhatsApp or email.",
                bn: "কী প্রয়োজন এবং কতটি, লিখে পাঠান। আমরা ফোন, হোয়াটসঅ্যাপ বা ইমেইলে উত্তর দিই।",
              })}
            </p>
            <InquiryForm kind="wholesale" />
          </section>

          <section className="frame">
            <h2 className="px-6 pb-4 pt-5 text-[22px] font-semibold text-ink">
              {t({ en: "Visit the office", bn: "অফিসে আসুন" })}
            </h2>
            <OfficeMap className="block h-[270px]" />
            <div className="space-y-4 px-6 py-6">
              <p className="flex gap-3">
                <MapPin className="mt-[3px] size-[18px] shrink-0 text-brand" strokeWidth={1.8} />
                <span>
                  {t(COMPANY_INFO.address)}
                  <br />
                  <a href={MAP_LINK} target="_blank" rel="noopener noreferrer" className="text-link font-semibold">
                    {t({ en: "Open in Google Maps", bn: "গুগল ম্যাপে দেখুন" })}
                  </a>
                </span>
              </p>
              <p className="flex gap-3">
                <Clock className="mt-[3px] size-[18px] shrink-0 text-brand" strokeWidth={1.8} />
                <span>
                  {t({ en: "Saturday to Thursday, 9 AM to 8 PM", bn: "শনি থেকে বৃহস্পতি, সকাল ৯টা – রাত ৮টা" })}
                  <br />
                  {t({ en: "Closed on Friday", bn: "শুক্রবার বন্ধ" })}
                </span>
              </p>
              <p className="flex gap-3">
                <FacebookIcon className="mt-[3px] size-[18px] shrink-0 text-brand" />
                <a href={COMPANY_INFO.facebookUrl} target="_blank" rel="noopener noreferrer" className="text-link">
                  mseshayatenterprise
                </a>
              </p>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
