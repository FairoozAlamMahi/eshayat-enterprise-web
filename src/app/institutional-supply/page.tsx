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
import { PageHeader } from "@/components/ui/PageHeader";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { InquiryForm } from "@/components/forms/InquiryForm";

const BUYERS: { photo: string; cover?: boolean; title: BilingualText; text: BilingualText }[] = [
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
    photo: "/images/scenes/site-worker.webp",
    cover: true,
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
    <>
      <PageHeader
        title={t({ en: "Supply for hospitals, labs and tenders", bn: "হাসপাতাল, ল্যাব ও টেন্ডারে সরবরাহ" })}
        photo="/images/scenes/cleanroom.webp"
        crumbs={[
          { label: t({ en: "Home", bn: "হোম" }), href: "/" },
          { label: t({ en: "Hospital and tender supply", bn: "হাসপাতাল ও টেন্ডার সরবরাহ" }) },
        ]}
      >
        <div className="mt-6 flex flex-wrap justify-center gap-[10px]">
          <a href="#tender-form" className="btn btn-lime min-h-[44px] px-6">
            {t({ en: "Send a requisition", bn: "চাহিদাপত্র পাঠান" })}
          </a>
          <button type="button" onClick={() => setIsCallModalOpen(true)} className="btn btn-ghost min-h-[44px] px-6">
            <Phone className="size-4" />
            {t({ en: "Call", bn: "কল" })}
          </button>
        </div>
      </PageHeader>

      <div className="wrap pt-5">
        <section>
          <h2 className="bg-brand px-5 py-[15px] text-center text-[22px] font-semibold leading-[1.15] text-white sm:text-[25px]">
            {t({ en: "One quotation for the full list", bn: "পুরো তালিকার জন্য একটি কোটেশন" })}
          </h2>
          <p className="mx-auto max-w-[980px] px-1 pt-5 text-center text-[17px] sm:text-[18px]">
            {t({
              en: "The products on this site are our core range. For institutions we also source hospital beds, laboratory instruments, maintenance goods and more than 20 other safety footwear brands.",
              bn: "এই সাইটের পণ্যগুলো আমাদের মূল তালিকা। প্রতিষ্ঠানের জন্য আমরা হাসপাতালের বেড, ল্যাব যন্ত্রপাতি, রক্ষণাবেক্ষণ সামগ্রী এবং আরও ২০টির বেশি ব্র্যান্ডের সেফটি সুজও সংগ্রহ করি।",
            })}
          </p>
        </section>

        <section className="mt-11">
          <div className="title-rule">
            <h2>{t({ en: "Who we supply", bn: "যাদের সরবরাহ করি" })}</h2>
          </div>
          <ul className="mt-6 grid gap-5 md:grid-cols-3">
            {BUYERS.map((b) => (
              <li key={b.title.en} className="card">
                <span className="relative block h-[210px]">
                  <Image
                    src={b.photo}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 30vw, 90vw"
                    className={b.cover ? "object-cover object-[50%_14%]" : "object-contain p-5"}
                  />
                </span>
                <div className="px-5 pb-6 pt-5">
                  <h3 className="text-[18px] font-semibold text-ink">{t(b.title)}</h3>
                  <p className="mt-2">{t(b.text)}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="mt-12 bg-panel">
        <div className="wrap grid items-center gap-x-12 gap-y-7 py-10 lg:grid-cols-[1fr_1.15fr] lg:py-12">
          <div className="relative h-[270px] bg-white sm:h-[380px] lg:h-[430px]">
            <Image
              src="/images/photos/bed.webp"
              alt={t({ en: "Electric hospital bed with drip stand and trolley", bn: "ড্রিপ স্ট্যান্ড ও ট্রলিসহ ইলেকট্রিক হাসপাতাল বেড" })}
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-contain p-6"
            />
          </div>
          <div>
            <h2 className="text-[26px] font-semibold text-ink sm:text-[30px]">
              {t({ en: "How a tender order works", bn: "টেন্ডার অর্ডার যেভাবে হয়" })}
            </h2>
            <ol className="mt-4 divide-y divide-line">
              {STEPS.map((s) => (
                <li key={s.title.en} className="py-[18px]">
                  <h3 className="text-[18px] font-semibold text-ink">{t(s.title)}</h3>
                  <p className="mt-1">{t(s.text)}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <div className="wrap mt-12 grid items-start gap-x-8 gap-y-11 lg:grid-cols-[2fr_1fr]">
        <section id="tender-form">
          <div className="title-rule mb-6">
            <h2>{t({ en: "Send your requisition", bn: "আপনার চাহিদাপত্র পাঠান" })}</h2>
          </div>
          <InquiryForm kind="tender" />
        </section>

        <aside className="frame divide-y divide-line px-6">
          <div className="py-6">
            <h2 className="text-[20px] font-semibold text-ink">{t({ en: "Tender email", bn: "টেন্ডার ইমেইল" })}</h2>
            <a href={`mailto:${COMPANY_INFO.email}`} className="text-link mt-1 block break-words text-[16px] font-semibold">
              {COMPANY_INFO.email}
            </a>
            <p className="mt-2">
              {t({
                en: "Add this address to your vendor list to include us in quotation requests and circulars.",
                bn: "কোটেশন অনুরোধ ও সার্কুলারে আমাদের রাখতে এই ঠিকানাটি ভেন্ডর লিস্টে যুক্ত করুন।",
              })}
            </p>
          </div>
          <div className="py-6">
            <h2 className="text-[20px] font-semibold text-ink">
              {t({ en: "Send it on WhatsApp", bn: "হোয়াটসঅ্যাপে পাঠান" })}
            </h2>
            <p className="mt-2">
              {t({
                en: "A photo or PDF of the tender notice is enough to start.",
                bn: "শুরু করতে টেন্ডার নোটিশের ছবি বা PDF হলেই চলবে।",
              })}
            </p>
            <a
              href={getCustomSourcingWhatsAppUrl("Institutional Tender & Custom Sourcing", lang)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent({ type: "whatsapp_click", lang })}
              className="btn btn-leaf mt-4"
            >
              <WhatsAppIcon className="size-[17px]" />
              WhatsApp
            </a>
          </div>
          <div className="py-6">
            <h2 className="text-[20px] font-semibold text-ink">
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
              {t({ en: "Open catalogue", bn: "ক্যাটালগ খুলুন" })}
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}
