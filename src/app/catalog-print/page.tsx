"use client";

import Link from "next/link";
import { ChevronLeft, Printer } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useProducts } from "@/hooks/useProducts";
import { DIVISIONS } from "@/data/divisions";
import { COMPANY_INFO } from "@/data/translations";
import { trackEvent } from "@/lib/trackClient";
import { Logo } from "@/components/layout/Header";

export default function CatalogPrintPage() {
  const { lang, t } = useLanguage();
  const products = useProducts();

  const print = () => {
    trackEvent({ type: "pdf_download", lang });
    window.print();
  };

  return (
    <div className="wrap max-w-[1040px] pt-5 print:max-w-none print:p-0">
      <div className="no-print mb-4 flex flex-wrap items-center justify-between gap-3">
        <Link href="/products" className="flex items-center gap-1 font-semibold text-ink hover:text-brand">
          <ChevronLeft className="size-4" />
          {t({ en: "Back to products", bn: "পণ্যে ফিরে যান" })}
        </Link>
        <button type="button" onClick={print} className="btn btn-brand min-h-[44px] px-5 text-[14px]">
          <Printer className="size-4" />
          {t({ en: "Print or save as PDF", bn: "প্রিন্ট বা PDF সেভ করুন" })}
        </button>
      </div>

      <article className="card px-5 py-7 text-[13px] leading-[1.55] sm:px-10 sm:py-10 print:p-0">
        <header className="flex flex-col justify-between gap-5 border-b-2 border-navy pb-6 sm:flex-row sm:items-start print:flex-row">
          <div>
            <h1>
              <Logo className="h-[62px] w-auto" />
            </h1>
            <p className="mt-3 max-w-[380px] text-[14px] text-ink">
              {t({
                en: "Wholesale supplier of laboratory, PPE, industrial safety, MRO and institutional goods",
                bn: "ল্যাবরেটরি, পিপিই, ইন্ডাস্ট্রিয়াল সেফটি, এমআরও ও প্রাতিষ্ঠানিক পণ্যের পাইকারি সরবরাহকারী",
              })}
            </p>
          </div>
          <address className="not-italic sm:text-right print:text-right">
            <strong className="font-semibold text-ink">{COMPANY_INFO.phonePrimary}</strong> (WhatsApp)
            <br />
            <strong className="font-semibold text-ink">{COMPANY_INFO.phoneSales}</strong> ({t(COMPANY_INFO.managerName)})
            <br />
            {COMPANY_INFO.email}
            <br />
            <span className="inline-block max-w-[280px]">{t(COMPANY_INFO.address)}</span>
          </address>
        </header>

        <p className="border-b border-line py-5 text-[14px]">
          {t({
            en: "M/S Eshayat Enterprise supplies hospitals, diagnostic laboratories, pharmaceutical plants, universities and factories across Bangladesh. Beyond the items below we source more than 20 other safety footwear brands, clinical furniture and laboratory instruments to order. Rates are given on request and depend on quantity.",
            bn: "এম/এস এশায়াত এন্টারপ্রাইজ সারা বাংলাদেশে হাসপাতাল, ডায়াগনস্টিক ল্যাব, ফার্মাসিউটিক্যাল প্ল্যান্ট, বিশ্ববিদ্যালয় ও কারখানায় পণ্য সরবরাহ করে। নিচের তালিকার বাইরেও ২০টির বেশি ব্র্যান্ডের সেফটি সুজ, ক্লিনিক্যাল ফার্নিচার ও ল্যাব যন্ত্রপাতি অর্ডারে সংগ্রহ করা হয়। পরিমাণ অনুযায়ী দর জানানো হয়।",
          })}
        </p>

        {DIVISIONS.map((division) => {
          const rows = products.filter((p) => p.divisionId === division.id);
          if (rows.length === 0) return null;
          return (
            <section key={division.id} className="mt-7">
              <h2 className="mb-1 break-after-avoid text-[17px] font-semibold text-navy">{t(division.name)}</h2>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[620px] border-collapse text-left print:min-w-0">
                  <thead>
                    <tr className="border-b border-navy text-ink">
                      <th className="w-[40%] py-2 pr-4 font-semibold">{t({ en: "Product", bn: "পণ্য" })}</th>
                      <th className="w-[28%] py-2 pr-4 font-semibold">{t({ en: "Model or size", bn: "মডেল বা সাইজ" })}</th>
                      <th className="py-2 font-semibold">{t({ en: "Standards", bn: "মানদণ্ড" })}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((p) => (
                      <tr key={p.id} className="break-inside-avoid border-b border-line align-top">
                        <td className="py-[9px] pr-4 font-semibold text-ink">{t(p.title)}</td>
                        <td className="py-[9px] pr-4">{p.model}</td>
                        <td className="py-[9px]">{p.certifications.join(", ")}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          );
        })}

        <footer className="mt-9 flex flex-wrap justify-between gap-4 border-t-2 border-navy pt-5">
          <p>
            {t({ en: "For quotations and tender enlistment:", bn: "কোটেশন ও টেন্ডার তালিকাভুক্তির জন্য:" })}
            <br />
            <strong className="font-semibold text-ink">{COMPANY_INFO.email}</strong>
          </p>
          <p>
            <strong className="font-semibold text-ink">{t(COMPANY_INFO.managerName)}</strong>, {t(COMPANY_INFO.managerRole)}
            <br />
            {t(COMPANY_INFO.name)}
          </p>
        </footer>
      </article>
    </div>
  );
}
