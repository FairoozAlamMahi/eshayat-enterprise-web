"use client";

import Image from "next/image";
import Link from "next/link";
import { Phone, Printer } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useRfqBasket } from "@/context/RfqBasketContext";
import type { BilingualText } from "@/data/divisions";
import { COMPANY_INFO } from "@/data/translations";
import { getCustomSourcingWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/trackClient";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { InquiryForm } from "@/components/forms/InquiryForm";

const BUYERS: { photo: string; title: BilingualText; text: BilingualText }[] = [
  {
    photo: "/images/photos/heat-seal-reel.webp",
    title: { en: "Hospitals, clinics and diagnostic centres", bn: "হাসপাতাল, ক্লিনিক ও ডায়াগনস্টিক সেন্টার" },
    text: {
      en: "Patient beds, ward and clinical furniture, surgical PPE, autoclaves and pathology glassware, quoted against your vendor enlistment or email tender.",
      bn: "রোগীর বেড, ওয়ার্ড ও ক্লিনিক্যাল ফার্নিচার, সার্জিক্যাল পিপিই, অটোক্লেভ ও প্যাথলজি গ্লাসওয়্যার, আপনার ভেন্ডর তালিকাভুক্তি বা ইমেইল টেন্ডার অনুযায়ী।",
    },
  },
  {
    photo: "/images/photos/lab-set.webp",
    title: { en: "Pharmaceuticals, universities and labs", bn: "ফার্মাসিউটিক্যাল, বিশ্ববিদ্যালয় ও ল্যাব" },
    text: {
      en: "Borosilicate 3.3 glassware, micropipettes, analytical balances, fume hood accessories and daily QC consumables from several international brands.",
      bn: "বোরোসিলিকেট ৩.৩ গ্লাসওয়্যার, মাইক্রোপিপেট, অ্যানালিটিক্যাল ব্যালেন্স, ফিউম হুড সামগ্রী ও দৈনিক কিউসি কনজিউমেবলস, একাধিক আন্তর্জাতিক ব্র্যান্ডের।",
    },
  },
  {
    photo: "/images/range/safety-ppe.webp",
    title: { en: "Factories, contractors and plants", bn: "কারখানা, ঠিকাদার ও ইন্ডাস্ট্রিয়াল প্ল্যান্ট" },
    text: {
      en: "Safety shoes in bulk, harnesses, gas detectors, lockout-tagout kits, fire fighting gear and routine maintenance hardware.",
      bn: "বাল্ক সেফটি সুজ, হারনেস, গ্যাস ডিটেক্টর, লকআউট-ট্যাগআউট কিট, ফায়ার ফাইটিং সরঞ্জাম ও নিয়মিত রক্ষণাবেক্ষণ হার্ডওয়্যার।",
    },
  },
];

const STEPS: { title: BilingualText; text: BilingualText }[] = [
  {
    title: { en: "Send the requirement", bn: "চাহিদা পাঠান" },
    text: {
      en: "Add our email to your procurement mailing list, or send the tender notice or bill of quantities on WhatsApp.",
      bn: "আপনার প্রকিউরমেন্ট মেইলিং লিস্টে আমাদের ইমেইল যুক্ত করুন, অথবা টেন্ডার নোটিশ বা BOQ হোয়াটসঅ্যাপে পাঠান।",
    },
  },
  {
    title: { en: "Compare the quotation", bn: "দরপত্র যাচাই করুন" },
    text: {
      en: "We check several importers and manufacturers for each line, then send one quotation with brand, origin and lead time.",
      bn: "প্রতিটি পণ্যের জন্য একাধিক আমদানিকারক ও প্রস্তুতকারকের দর দেখে ব্র্যান্ড, উৎস ও সময়সহ একটি কোটেশন দিই।",
    },
  },
  {
    title: { en: "Approve samples and take delivery", bn: "স্যাম্পল অনুমোদন ও ডেলিভারি" },
    text: {
      en: "Your committee can inspect samples or datasheets first. We then deliver to your store or project site.",
      bn: "আপনার কমিটি আগে স্যাম্পল বা ডেটাশিট যাচাই করতে পারে। এরপর আপনার স্টোর বা প্রজেক্ট সাইটে পৌঁছে দিই।",
    },
  },
];

export default function InstitutionalSupplyPage() {
  const { t, lang } = useLanguage();
  const { setIsCallModalOpen } = useRfqBasket();

  return (
    <div className="wrap pt-[10px]">
      <header className="card grid overflow-hidden md:grid-cols-[1.1fr_1fr]">
        <div className="px-5 py-6 sm:px-9 sm:py-9">
          <Breadcrumb
            items={[
              { label: t({ en: "Home", bn: "হোম" }), href: "/" },
              { label: t({ en: "Hospital and tender supply", bn: "হাসপাতাল ও টেন্ডার সরবরাহ" }) },
            ]}
          />
          <h1 className="mt-3 text-[26px] font-medium leading-tight text-ink sm:text-[34px]">
            {t({ en: "Supply for hospitals, labs and tenders", bn: "হাসপাতাল, ল্যাব ও টেন্ডারে সরবরাহ" })}
          </h1>
          <p className="mt-4 max-w-[560px]">
            {t({
              en: "The products on this site are our core range. For institutions we also source hospital beds, laboratory instruments, maintenance goods and more than 20 other safety footwear brands, and quote the full list together.",
              bn: "এই সাইটের পণ্যগুলো আমাদের মূল তালিকা। প্রতিষ্ঠানের জন্য আমরা হাসপাতালের বেড, ল্যাব যন্ত্রপাতি, রক্ষণাবেক্ষণ সামগ্রী এবং আরও ২০টির বেশি ব্র্যান্ডের সেফটি সুজ সংগ্রহ করি এবং পুরো তালিকার দর একসাথে জানাই।",
            })}
          </p>
          <div className="mt-6 flex flex-wrap gap-[10px]">
            <a href="#tender-form" className="btn btn-brand min-h-[46px] px-6 text-[14px]">
              {t({ en: "Send a requisition", bn: "চাহিদাপত্র পাঠান" })}
            </a>
            <a
              href={getCustomSourcingWhatsAppUrl("Institutional Tender & Custom Sourcing", lang)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent({ type: "whatsapp_click", lang })}
              className="btn btn-leaf min-h-[46px] px-5 text-[14px]"
            >
              <WhatsAppIcon className="size-[18px]" />
              WhatsApp
            </a>
            <button type="button" onClick={() => setIsCallModalOpen(true)} className="btn btn-tint min-h-[46px] px-5 text-[14px]">
              <Phone className="size-4" />
              {t({ en: "Call", bn: "কল" })}
            </button>
          </div>
        </div>
        <div className="relative min-h-[230px] bg-brand-tint">
          <Image
            src="/images/photos/bed.webp"
            alt={t({ en: "Electric hospital bed with drip stand and trolley", bn: "ড্রিপ স্ট্যান্ড ও ট্রলিসহ ইলেকট্রিক হাসপাতাল বেড" })}
            fill
            priority
            sizes="(min-width: 768px) 45vw, 100vw"
            className="on-tint object-contain p-6"
          />
        </div>
      </header>

      <section className="mt-10">
        <SectionHeading title={t({ en: "Who we supply", bn: "যাদের সরবরাহ করি" })} />
        <ul className="grid gap-[15px] md:grid-cols-3 md:gap-5">
          {BUYERS.map((b) => (
            <li key={b.title.en} className="card p-5 sm:p-7">
              <span className="relative block h-[150px]">
                <Image src={b.photo} alt="" fill sizes="(min-width: 768px) 30vw, 90vw" className="object-contain object-left" />
              </span>
              <h3 className="mt-5 text-[18px] font-semibold text-ink">{t(b.title)}</h3>
              <p className="mt-2">{t(b.text)}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="card mt-10 px-5 py-7 sm:px-9 sm:py-9">
        <h2 className="text-[22px] font-medium text-ink sm:text-[26px]">
          {t({ en: "How a tender order works", bn: "টেন্ডার অর্ডার যেভাবে হয়" })}
        </h2>
        <ol className="mt-6 grid gap-7 md:grid-cols-3 md:gap-0">
          {STEPS.map((s) => (
            <li key={s.title.en} className="md:border-l md:border-line md:px-7 md:first:border-0 md:first:pl-0">
              <h3 className="text-[17px] font-semibold text-ink">{t(s.title)}</h3>
              <p className="mt-2">{t(s.text)}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="mt-10 grid items-start gap-5 lg:grid-cols-[1.6fr_1fr]">
        <section id="tender-form" className="card scroll-mt-20 px-5 py-6 sm:px-8 sm:py-8">
          <h2 className="mb-6 text-[21px] font-semibold text-ink">
            {t({ en: "Send your requisition", bn: "আপনার চাহিদাপত্র পাঠান" })}
          </h2>
          <InquiryForm kind="tender" />
        </section>
        <aside className="space-y-5">
          <div className="card px-5 py-6 sm:px-7">
            <h2 className="text-[17px] font-semibold text-ink">
              {t({ en: "Tender email", bn: "টেন্ডার ইমেইল" })}
            </h2>
            <a href={`mailto:${COMPANY_INFO.email}`} className="text-link mt-1 block break-all text-[16px] font-semibold">
              {COMPANY_INFO.email}
            </a>
            <p className="mt-3">
              {t({
                en: "Add this address to your vendor list to include us in quotation requests and circulars.",
                bn: "কোটেশন অনুরোধ ও সার্কুলারে আমাদের রাখতে এই ঠিকানাটি ভেন্ডর লিস্টে যুক্ত করুন।",
              })}
            </p>
          </div>
          <div className="card px-5 py-6 sm:px-7">
            <h2 className="text-[17px] font-semibold text-ink">
              {t({ en: "Company profile and catalogue", bn: "কোম্পানি প্রোফাইল ও ক্যাটালগ" })}
            </h2>
            <p className="mt-2">
              {t({
                en: "A printable list of all divisions, models and standards for your tender file.",
                bn: "টেন্ডার ফাইলের জন্য সকল বিভাগ, মডেল ও মানদণ্ডের প্রিন্টযোগ্য তালিকা।",
              })}
            </p>
            <Link href="/catalog-print" className="btn btn-tint mt-4">
              <Printer className="size-4" />
              {t({ en: "Open printable catalogue", bn: "প্রিন্ট ক্যাটালগ খুলুন" })}
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
