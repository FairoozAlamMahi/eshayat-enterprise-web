"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import type { BilingualText } from "@/data/divisions";
import { CATEGORIES, catalogueHref } from "@/data/categories";
import { RangeItem, rangeImage } from "@/data/ranges";
import { getCustomSourcingWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/trackClient";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function CategoryStrip() {
  const { t } = useLanguage();
  return (
    <nav aria-label={t({ en: "Shop by category", bn: "বিভাগ অনুযায়ী" })} className="card px-3 py-4 sm:py-5">
      <ul className="grid grid-cols-3 gap-y-5 md:grid-cols-6">
        {CATEGORIES.map((c) => (
          <li key={c.id}>
            <Link href={catalogueHref(c.id)} className="group block text-center">
              <span className="relative mx-auto block h-[74px] w-[100px] sm:h-[100px] sm:w-[130px]">
                <Image
                  src={c.photo}
                  alt=""
                  fill
                  sizes="130px"
                  className="object-contain transition-transform duration-300 ease-out group-hover:scale-105"
                />
              </span>
              <span className="mt-2 block px-1 text-[13px] leading-snug text-ink group-hover:text-brand sm:mt-3 sm:text-[15px]">
                {t(c.label)}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Image on one side, text with "|" separated links and a wide button. */
export function SupplyPromo() {
  const { t } = useLanguage();
  const links: { label: BilingualText; href: string }[] = [
    {
      label: { en: "Hospital beds", bn: "হাসপাতাল বেড" },
      href: catalogueHref("general-supply", "hospital-medical-supply"),
    },
    { label: { en: "Sterilization reels", bn: "স্টেরিলাইজেশন রিল" }, href: catalogueHref("lab-consumables", "sterilization-filtration") },
    { label: { en: "Tender sourcing", bn: "টেন্ডার সোর্সিং" }, href: catalogueHref("general-supply", "institutional-tender-sourcing") },
  ];
  return (
    <section className="card grid overflow-hidden md:grid-cols-2">
      <div className="relative min-h-[250px] bg-brand-tint md:min-h-[400px]">
        <Image
          src="/images/photos/bed.webp"
          alt={t({ en: "Electric hospital bed with drip stand and trolley", bn: "ড্রিপ স্ট্যান্ড ও ট্রলিসহ ইলেকট্রিক হাসপাতাল বেড" })}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="on-tint object-contain p-5 sm:p-8"
        />
      </div>
      <div className="flex flex-col justify-center px-5 py-8 sm:px-10 lg:px-12">
        <h2 className="text-[24px] font-medium text-ink sm:text-[28px]">
          {t({ en: "Supplying a hospital, clinic or project?", bn: "হাসপাতাল, ক্লিনিক বা প্রজেক্টে সরবরাহ লাগবে?" })}
        </h2>
        <p className="mt-4">
          {t({
            en: "Send us your tender notice or bill of quantities. We source beds, ward furniture, lab instruments and brands that are not on this site, and quote the whole list together. Samples and datasheets are available for committee approval.",
            bn: "আপনার টেন্ডার নোটিশ বা BOQ পাঠান। বেড, ওয়ার্ড ফার্নিচার, ল্যাব যন্ত্রপাতি এবং এই সাইটে নেই এমন ব্র্যান্ডও আমরা সংগ্রহ করে পুরো তালিকার দর একসাথে জানাই। কমিটির অনুমোদনের জন্য স্যাম্পল ও ডেটাশিট দেওয়া হয়।",
          })}
        </p>
        <ul className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px]">
          {links.map((l, i) => (
            <li key={l.href} className={i ? "border-l border-[#c5cddb] pl-3" : ""}>
              <Link href={l.href} className="text-link">
                {t(l.label)}
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/institutional-supply" className="btn btn-brand mt-7 min-h-[46px] w-full text-[14px]">
          {t({ en: "Send a requisition", bn: "চাহিদাপত্র পাঠান" })}
        </Link>
      </div>
    </section>
  );
}

/** Goods supplied to order that have no product page yet. */
export function RangePanel({
  title,
  items,
  topic,
  columns,
}: {
  title: BilingualText;
  items: RangeItem[];
  topic: string;
  columns: string;
}) {
  const { t, lang } = useLanguage();
  return (
    <section className="card px-[15px] py-5 sm:px-6 sm:py-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <h3 className="text-[18px] font-semibold text-ink">{t(title)}</h3>
        <a
          href={getCustomSourcingWhatsAppUrl(topic, lang)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent({ type: "whatsapp_click" })}
          className="flex items-center gap-2 text-[14px] font-semibold text-leaf hover:underline"
        >
          <WhatsAppIcon className="size-[18px]" />
          {t({ en: "Ask for prices", bn: "দর জানুন" })}
        </a>
      </div>
      <ul className={`no-scrollbar -mx-[15px] flex snap-x gap-3 overflow-x-auto px-[15px] sm:mx-0 sm:grid sm:gap-x-3 sm:gap-y-6 sm:px-0 ${columns}`}>
        {items.map((item) => (
          <li key={item.id} className="w-[104px] shrink-0 snap-start sm:w-auto">
            <Link
              href={`/contact?item=${encodeURIComponent(item.name.en)}#quote`}
              className="group block text-center"
            >
              <span className="relative mx-auto block h-[84px] w-full max-w-[120px]">
                <Image
                  src={rangeImage(item.id)}
                  alt=""
                  fill
                  sizes="120px"
                  className="object-contain transition-transform duration-300 ease-out group-hover:scale-105"
                />
              </span>
              <span className="mt-2 block text-[13px] leading-[1.4] text-ink group-hover:text-brand">
                {t(item.name)}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

const TILES: { src: string; position: string; label: BilingualText; href: string }[] = [
  {
    src: "site-worker",
    position: "object-[50%_4%]",
    label: { en: "Working at height", bn: "উচ্চতায় কাজের সরঞ্জাম" },
    href: catalogueHref("ppe-products", "head-body-fall"),
  },
  {
    src: "switchgear-mat",
    position: "object-[62%_50%]",
    label: { en: "Switchroom matting", bn: "সুইচরুম ম্যাট" },
    href: catalogueHref("industrial-safety", "electrical-safety-mats"),
  },
  {
    src: "cleanroom",
    position: "object-[60%_70%]",
    label: { en: "Cleanroom design and fit-out", bn: "ক্লিনরুম ডিজাইন ও নির্মাণ" },
    href: `/contact?item=${encodeURIComponent("Cleanroom design and fit-out")}#quote`,
  },
  {
    src: "firefighter",
    position: "object-[50%_30%]",
    label: { en: "Fire protection", bn: "অগ্নি নিরাপত্তা" },
    href: catalogueHref("industrial-safety", "fire-protection"),
  },
];

export function CollectionTiles() {
  const { t } = useLanguage();
  return (
    <ul className="grid grid-cols-2 gap-[10px] sm:gap-5 lg:grid-cols-4">
      {TILES.map((tile) => (
        <li key={tile.src}>
          <Link href={tile.href} className="group relative block aspect-[4/5] overflow-hidden rounded-card bg-navy sm:aspect-square lg:aspect-[6/7]">
            <Image
              src={`/images/scenes/${tile.src}.webp`}
              alt=""
              fill
              sizes="(min-width: 1024px) 25vw, 50vw"
              className={`object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] ${tile.position}`}
            />
            <span className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4">
              <span className="inline-block rounded-btn bg-brand px-3 py-[7px] text-[13px] font-semibold leading-snug text-white group-hover:bg-brand-dark sm:text-[14px]">
                {t(tile.label)}
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function AboutText() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  return (
    <section className="card px-5 py-7 sm:px-9 sm:py-9">
      <h2 className="text-[22px] font-medium text-ink sm:text-[24px]">
        {t({
          en: "Laboratory, safety and industrial supplies in Dhaka",
          bn: "ঢাকায় ল্যাবরেটরি, সেফটি ও ইন্ডাস্ট্রিয়াল সরঞ্জাম",
        })}
      </h2>
      <div className={`relative mt-4 max-w-[980px] space-y-4 ${open ? "" : "max-h-[118px] overflow-hidden"}`}>
        <p>
          {t({
            en: "M/S Eshayat Enterprise imports and wholesales supplies for laboratories, factories and hospitals from East Shewrapara, Mirpur. The catalogue covers six areas: lab glassware, lab consumables, PPE, industrial safety, maintenance and repair items, and general institutional supply.",
            bn: "এম/এস এশায়াত এন্টারপ্রাইজ মিরপুরের পূর্ব শেওড়াপাড়া থেকে ল্যাবরেটরি, কারখানা ও হাসপাতালের সরঞ্জাম আমদানি ও পাইকারি বিক্রি করে। ক্যাটালগে ছয়টি বিভাগ আছে: ল্যাব গ্লাসওয়্যার, ল্যাব কনজিউমেবলস, পিপিই, ইন্ডাস্ট্রিয়াল সেফটি, এমআরও সামগ্রী এবং জেনারেল সাপ্লাই।",
          })}
        </p>
        <p>
          {t({
            en: "What you see here is the core range. If you need another brand, size or specification, send us the model number or a photo. We also supply many safety shoe brands, hospital furniture and instruments that are not listed.",
            bn: "এখানে মূল পণ্যগুলো দেখানো হয়েছে। অন্য ব্র্যান্ড, সাইজ বা স্পেসিফিকেশন লাগলে মডেল নম্বর বা ছবি পাঠান। তালিকায় নেই এমন অনেক ব্র্যান্ডের সেফটি সুজ, হাসপাতাল ফার্নিচার ও যন্ত্রপাতিও আমরা সরবরাহ করি।",
          })}
        </p>
        <p>
          {t({
            en: "Prices depend on quantity, so they are given on request. Add products to your quote list and send it once, or message the same list on WhatsApp. The office is open Saturday to Thursday, 9 AM to 8 PM.",
            bn: "পরিমাণের ওপর দর নির্ভর করে, তাই অনুরোধে জানানো হয়। পণ্যগুলো কোটেশন লিস্টে যোগ করে একবারে পাঠান, অথবা একই লিস্ট হোয়াটসঅ্যাপে দিন। অফিস খোলা শনি থেকে বৃহস্পতি, সকাল ৯টা থেকে রাত ৮টা।",
          })}
        </p>
        {!open && <span className="absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-white to-transparent" />}
      </div>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="btn btn-tint mt-4 rounded-full px-5"
      >
        {open ? t({ en: "Read less", bn: "কম দেখুন" }) : t({ en: "Read more", bn: "আরও পড়ুন" })}
      </button>
    </section>
  );
}
