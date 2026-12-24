"use client";

import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { COMPANY_INFO } from "@/data/translations";
import { trackEvent } from "@/lib/trackClient";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { MAP_LINK, OfficeMap } from "@/components/layout/Footer";
import { FacebookIcon, WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export default function ContactPage() {
  const { t } = useLanguage();
  const row = "flex gap-4 border-t border-line py-4 first:border-0 first:pt-0";
  const icon = "mt-[2px] size-5 shrink-0 text-brand";
  const strong = "font-semibold text-ink hover:text-brand";

  return (
    <div className="wrap pt-[10px]">
      <header className="card px-5 py-5 sm:py-[22px]">
        <Breadcrumb
          items={[
            { label: t({ en: "Home", bn: "হোম" }), href: "/" },
            { label: t({ en: "Contact", bn: "যোগাযোগ" }) },
          ]}
        />
        <h1 className="mt-2 text-[24px] font-medium text-ink sm:text-[29px]">
          {t({ en: "Contact us", bn: "যোগাযোগ" })}
        </h1>
        <p className="mt-4 max-w-[860px] text-ink">
          {t({
            en: "Call, message or fill in the form. For the fastest reply on prices, send your list to our WhatsApp number.",
            bn: "কল করুন, মেসেজ দিন বা ফর্ম পূরণ করুন। দ্রুত দর জানতে আপনার লিস্ট হোয়াটসঅ্যাপে পাঠান।",
          })}
        </p>
      </header>

      <div className="mt-5 grid items-start gap-5 lg:grid-cols-[1.35fr_1fr]">
        <section id="quote" className="card scroll-mt-20 px-5 py-6 sm:px-8 sm:py-8">
          <h2 className="mb-6 text-[21px] font-semibold text-ink">
            {t({ en: "Ask for a quote", bn: "কোটেশন চান" })}
          </h2>
          <InquiryForm kind="wholesale" />
        </section>

        <section className="card px-5 py-6 sm:px-7">
          <div className={row}>
            <Phone className={icon} strokeWidth={1.8} />
            <p>
              {t({ en: "Sales office", bn: "সেলস অফিস" })}
              <br />
              <a
                href={`tel:${COMPANY_INFO.phonePrimaryRaw}`}
                onClick={() => trackEvent({ type: "call_click", phoneLine: "01862-679456" })}
                className={`text-[19px] ${strong}`}
              >
                {COMPANY_INFO.phonePrimary}
              </a>
            </p>
          </div>
          <div className={row}>
            <Phone className={icon} strokeWidth={1.8} />
            <p>
              {t(COMPANY_INFO.managerName)}, {t(COMPANY_INFO.managerRole)}
              <br />
              <a
                href={`tel:${COMPANY_INFO.phoneSalesRaw}`}
                onClick={() => trackEvent({ type: "call_click", phoneLine: "01309-816266" })}
                className={`text-[19px] ${strong}`}
              >
                {COMPANY_INFO.phoneSales}
              </a>
            </p>
          </div>
          <div className={row}>
            <WhatsAppIcon className={`${icon} text-leaf`} />
            <p>
              WhatsApp
              <br />
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent({ type: "whatsapp_click" })}
                className={strong}
              >
                {COMPANY_INFO.phonePrimary}
              </a>
            </p>
          </div>
          <div className={row}>
            <Mail className={icon} strokeWidth={1.8} />
            <p className="min-w-0">
              {t({ en: "Email", bn: "ইমেইল" })}
              <br />
              <a href={`mailto:${COMPANY_INFO.email}`} className={`break-all ${strong}`}>
                {COMPANY_INFO.email}
              </a>
            </p>
          </div>
          <div className={row}>
            <FacebookIcon className={icon} />
            <p>
              Facebook
              <br />
              <a href={COMPANY_INFO.facebookUrl} target="_blank" rel="noopener noreferrer" className={strong}>
                mseshayatenterprise
              </a>
            </p>
          </div>
        </section>
      </div>

      <section className="card mt-5 grid overflow-hidden lg:grid-cols-[1.35fr_1fr]">
        <OfficeMap className="block h-[260px] lg:h-[320px]" />
        <div className="flex flex-col justify-center px-5 py-7 sm:px-9">
          <h2 className="mb-5 text-[21px] font-semibold text-ink">
            {t({ en: "Visit the office", bn: "অফিসে আসুন" })}
          </h2>
          <div className="flex gap-4">
            <MapPin className={icon} strokeWidth={1.8} />
            <p>
              <span className="text-ink">{t(COMPANY_INFO.address)}</span>
              <br />
              <a href={MAP_LINK} target="_blank" rel="noopener noreferrer" className="text-link font-semibold">
                {t({ en: "Open in Google Maps", bn: "গুগল ম্যাপে দেখুন" })}
              </a>
            </p>
          </div>
          <div className="mt-4 flex gap-4">
            <Clock className={icon} strokeWidth={1.8} />
            <p className="text-ink">
              {t({ en: "Saturday to Thursday, 9 AM to 8 PM", bn: "শনি থেকে বৃহস্পতি, সকাল ৯টা – রাত ৮টা" })}
              <br />
              <span className="text-body">{t({ en: "Closed on Friday", bn: "শুক্রবার বন্ধ" })}</span>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
