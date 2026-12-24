"use client";

import Link from "next/link";
import { Printer } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useProducts } from "@/hooks/useProducts";
import { DIVISIONS } from "@/data/divisions";
import { COMPANY_INFO } from "@/data/translations";
import { trackEvent } from "@/lib/trackClient";
import { Logo } from "@/components/layout/Header";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProductImage } from "@/components/ui/ProductImage";

export default function CatalogPrintPage() {
  const { lang, t } = useLanguage();
  const products = useProducts();

  const print = () => {
    trackEvent({ type: "pdf_download", lang });
    window.print();
  };

  return (
    <>
      <div className="no-print">
        <PageHeader
          title={t({ en: "Printable catalogue", bn: "প্রিন্ট ক্যাটালগ" })}
          photo="/images/scenes/sintered-filters.webp"
          crumbs={[
            { label: t({ en: "Home", bn: "হোম" }), href: "/" },
            { label: t({ en: "Printable catalogue", bn: "প্রিন্ট ক্যাটালগ" }) },
          ]}
        >
          <div className="mt-6 flex flex-wrap justify-center gap-[10px]">
            <button type="button" onClick={print} className="btn btn-lime min-h-[44px] px-6">
              <Printer className="size-4" />
              {t({ en: "Print or save as PDF", bn: "প্রিন্ট বা PDF সেভ করুন" })}
            </button>
            <Link href="/products" className="btn btn-ghost min-h-[44px] px-6">
              {t({ en: "Back to products", bn: "পণ্যে ফিরে যান" })}
            </Link>
          </div>
        </PageHeader>
      </div>

      <article className="wrap max-w-[1060px] pt-10 text-[13px] leading-[1.5] print:max-w-none print:p-0">
        <header className="flex flex-col justify-between gap-6 border-b-4 border-lime-dark pb-6 sm:flex-row sm:items-end print:flex-row print:items-end">
          <div>
            <Logo className="h-[66px] w-auto" />
            <p className="mt-3 max-w-[400px] text-[15px] text-ink">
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
            <span className="inline-block max-w-[340px]">{t(COMPANY_INFO.address)}</span>
          </address>
        </header>

        <p className="py-5 text-[15px]">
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
              <div className="title-rule break-after-avoid">
                <h2>{t(division.name)}</h2>
              </div>
              <ul className="grid gap-x-9 md:grid-cols-2 print:grid-cols-2">
                {rows.map((p) => (
                  <li key={p.id} className="flex break-inside-avoid gap-4 border-b border-line py-[14px]">
                    <span className="relative size-[74px] shrink-0">
                      {/* Loaded at once: lazy photos would be missing from the print. */}
                      <ProductImage product={p} sizes="74px" priority />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-[15px] font-semibold leading-snug text-ink">{t(p.title)}</h3>
                      <p className="mt-[2px]">{p.model}</p>
                      <p className="text-quiet">{p.certifications.join(", ")}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}

        <footer className="mt-9 flex break-inside-avoid flex-wrap justify-between gap-4 border-t-4 border-lime-dark pt-5 text-[14px]">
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
    </>
  );
}
