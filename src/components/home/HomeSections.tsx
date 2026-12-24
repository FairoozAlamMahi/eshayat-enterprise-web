"use client";

import Image from "next/image";
import Link from "next/link";
import {
  BedDouble,
  BookOpen,
  ChevronRight,
  FileText,
  FlaskConical,
  Footprints,
  HardHat,
  PackageCheck,
  Ship,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CATEGORIES, catalogueHref } from "@/data/categories";
import type { BilingualText } from "@/data/divisions";

export function IntroBand() {
  const { t } = useLanguage();
  return (
    <section>
      <div className="bg-brand px-5 py-4 text-center text-white">
        <h1 className="text-[21px] font-bold leading-[1.25] sm:text-[25px]">
          {t({
            en: "Laboratory, safety and industrial supplies in Dhaka",
            bn: "ঢাকায় ল্যাবরেটরি, সেফটি ও ইন্ডাস্ট্রিয়াল সামগ্রী",
          })}
        </h1>
      </div>
      <div className="space-y-3 bg-panel px-5 py-6 text-[16px] leading-[1.65] text-ink sm:px-8 sm:text-[17px]">
        <p>
          {t({
            en: "M/S Eshayat Enterprise imports and wholesales supplies for laboratories, factories and hospitals from East Shewrapara, Mirpur. We keep lab glassware and consumables, protective wear, industrial safety gear and maintenance items.",
            bn: "এম/এস এশায়াত এন্টারপ্রাইজ মিরপুরের পূর্ব শেওড়াপাড়া থেকে ল্যাবরেটরি, কারখানা ও হাসপাতালের সামগ্রী আমদানি ও পাইকারি সরবরাহ করে। আমাদের কাছে ল্যাব গ্লাসওয়্যার ও কনজিউমেবলস, পিপিই, ইন্ডাস্ট্রিয়াল সেফটি ও রক্ষণাবেক্ষণ সামগ্রী পাবেন।",
          })}
        </p>
        <p>
          {t({
            en: "Rates depend on quantity, so prices are given on request. Send your list on WhatsApp or through the quote form, with a model number or photo for anything you do not see here.",
            bn: "পরিমাণের ওপর দর নির্ভর করে, তাই অনুরোধে দর জানানো হয়। হোয়াটসঅ্যাপে বা কোটেশন ফর্মে আপনার তালিকা পাঠান। যা এখানে নেই, তার মডেল নম্বর বা ছবি দিন।",
          })}
        </p>
      </div>
    </section>
  );
}

const BUYERS: { icon: LucideIcon; title: BilingualText; text: BilingualText; href: string }[] = [
  {
    icon: FlaskConical,
    title: { en: "Laboratories and pharma", bn: "ল্যাবরেটরি ও ফার্মা" },
    text: {
      en: "Reagent bottles, Class A pipettes, HPLC vials, petri dishes and filters for daily QC work.",
      bn: "প্রতিদিনের কিউসি কাজের জন্য রিএজেন্ট বোতল, ক্লাস-এ পিপেট, এইচপিএলসি ভায়াল, পেট্রি ডিশ ও ফিল্টার।",
    },
    href: catalogueHref("lab-glassware"),
  },
  {
    icon: HardHat,
    title: { en: "Factories and contractors", bn: "কারখানা ও ঠিকাদার" },
    text: {
      en: "Safety shoes in bulk, helmets, harnesses, insulating mats, fire gear and maintenance stock.",
      bn: "বাল্ক সেফটি সুজ, হেলমেট, হারনেস, ইনসুলেটিং ম্যাট, ফায়ার গিয়ার ও রক্ষণাবেক্ষণ সামগ্রী।",
    },
    href: catalogueHref("ppe-products"),
  },
  {
    icon: BedDouble,
    title: { en: "Hospitals and tenders", bn: "হাসপাতাল ও টেন্ডার" },
    text: {
      en: "Beds, ward furniture and clinical supplies, quoted against your tender or requisition.",
      bn: "বেড, ওয়ার্ড ফার্নিচার ও ক্লিনিক্যাল সামগ্রী, আপনার টেন্ডার বা চাহিদাপত্র অনুযায়ী কোটেশন।",
    },
    href: "/institutional-supply",
  },
];

export function BuyerFeatures() {
  const { t } = useLanguage();
  return (
    <section aria-label={t({ en: "Who we supply", bn: "আমরা কাদের সরবরাহ করি" })}>
      <ul className="grid gap-8 md:grid-cols-3 md:gap-10">
        {BUYERS.map(({ icon: Icon, ...b }) => (
          <li key={b.href} className="flex gap-4">
            <Icon className="mt-[2px] size-9 shrink-0 text-brand" strokeWidth={1.4} aria-hidden="true" />
            <div>
              <h2 className="text-[18px] font-semibold text-ink">
                <Link href={b.href} className="hover:text-brand hover:underline hover:underline-offset-4">
                  {t(b.title)}
                </Link>
              </h2>
              <p className="mt-2 text-[15px]">{t(b.text)}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-9 flex justify-center">
        <Link href="/catalog-print" className="btn btn-lime min-h-[44px] px-7 text-[15px]">
          <BookOpen className="size-[18px]" aria-hidden="true" />
          {t({ en: "Open the printable catalogue", bn: "প্রিন্টযোগ্য ক্যাটালগ দেখুন" })}
        </Link>
      </div>
    </section>
  );
}

const SERVICES: { icon: LucideIcon; title: BilingualText; text: BilingualText }[] = [
  {
    icon: Ship,
    title: { en: "Direct import", bn: "সরাসরি আমদানি" },
    text: { en: "Wholesale rates from the importer", bn: "আমদানিকারকের পাইকারি দর" },
  },
  {
    icon: Footprints,
    title: { en: "20+ shoe brands", bn: "২০+ সুজ ব্র্যান্ড" },
    text: { en: "Beyond the models shown here", bn: "এখানে দেখানো মডেলের বাইরেও" },
  },
  {
    icon: PackageCheck,
    title: { en: "Samples first", bn: "আগে নমুনা" },
    text: { en: "For your purchase committee to inspect", bn: "ক্রয় কমিটির যাচাইয়ের জন্য" },
  },
  {
    icon: FileText,
    title: { en: "One quotation", bn: "এক কোটেশন" },
    text: { en: "For the whole list, listed items or not", bn: "তালিকার সব পণ্য একসাথে" },
  },
];

export function ServiceRow() {
  const { t } = useLanguage();
  return (
    <ul className="grid grid-cols-1 gap-x-6 gap-y-6 min-[480px]:grid-cols-2 lg:grid-cols-4">
      {SERVICES.map(({ icon: Icon, title, text }) => (
        <li key={title.en} className="flex gap-4">
          <Icon className="mt-[3px] size-7 shrink-0 text-brand" strokeWidth={1.5} aria-hidden="true" />
          <div>
            <p className="text-[17px] font-semibold text-ink">{t(title)}</p>
            <p className="text-[14px]">{t(text)}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

const HEIGHT_KIT: { label: BilingualText; slug: string }[] = [
  {
    label: { en: "Full-body harness with shock lanyard", bn: "শক ল্যানিয়ার্ডসহ ফুল-বডি হারনেস" },
    slug: "full-body-fall-arrest-safety-harness-with-lanyard",
  },
  {
    label: { en: "EN 50365 helmet with visor", bn: "ভাইজরসহ EN 50365 হেলমেট" },
    slug: "en50365-electrically-insulating-safety-helmet-with-visor",
  },
  {
    label: { en: "High-visibility reflective vest", bn: "হাই-ভিজিবিলিটি রিফ্লেক্টিভ ভেস্ট" },
    slug: "high-visibility-reflective-safety-vest-orange-yellow",
  },
];

export function HeightPromo() {
  const { t } = useLanguage();
  return (
    <section className="relative isolate flex min-w-0 flex-col overflow-hidden bg-brand-dark text-white sm:min-h-[480px] sm:flex-row">
      <div className="flex flex-col justify-center px-6 py-9 sm:w-[56%] sm:py-10 sm:pl-10 sm:pr-6">
        <h2 className="text-[34px] font-bold leading-[1.05] sm:text-[42px] xl:text-[50px]">
          {t({ en: "Gear for work at height", bn: "উঁচুতে কাজের সরঞ্জাম" })}
        </h2>
        <ul className="mt-6 divide-y divide-white/25 border-y border-white/25">
          {HEIGHT_KIT.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/products/${item.slug}`}
                className="flex min-h-[46px] items-center justify-between gap-3 py-2 text-[16px] font-semibold hover:text-lime focus-visible:outline-white"
              >
                {t(item.label)}
                <ChevronRight className="size-4 shrink-0" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href={catalogueHref("ppe-products", "head-body-fall")}
          className="btn btn-lime mt-7 min-h-[44px] self-start px-7 text-[15px] focus-visible:outline-white"
        >
          {t({ en: "See the range", bn: "সব দেখুন" })}
        </Link>
      </div>
      <div className="relative min-h-[380px] grow">
        <Image
          src="/images/scenes/site-worker.webp"
          alt={t({
            en: "Site worker in a harness, reflective vest and Eshayat helmet",
            bn: "হারনেস, রিফ্লেক্টিভ ভেস্ট ও এশায়াত হেলমেট পরা সাইট কর্মী",
          })}
          fill
          sizes="(min-width: 640px) 380px, 100vw"
          className="object-cover object-[50%_4%]"
        />
      </div>
    </section>
  );
}

export function BedPromo() {
  const { t } = useLanguage();
  return (
    <section className="flex min-w-0 flex-col overflow-hidden bg-brand-tint sm:min-h-[480px]">
      <div className="px-6 pt-9 sm:px-10">
        <h2 className="max-w-[560px] text-[34px] font-bold leading-[1.05] text-ink sm:text-[42px] xl:text-[50px]">
          {t({ en: "Hospital beds and ward furniture", bn: "হাসপাতাল বেড ও ওয়ার্ড ফার্নিচার" })}
        </h2>
      </div>
      <div className="flex grow flex-col sm:flex-row">
        <div className="flex flex-col items-start px-6 pt-4 sm:w-[40%] sm:shrink-0 sm:pb-9 sm:pl-10 sm:pr-0">
          <p className="text-[16px] text-ink sm:text-[17px]">
            {t({
              en: "Manual, semi-fowler and full-electric beds, trolleys and lockers. We source to your specification and quote the whole ward together.",
              bn: "ম্যানুয়াল, সেমি-ফাউলার ও ফুল-ইলেকট্রিক বেড, ট্রলি ও লকার। আপনার স্পেসিফিকেশন অনুযায়ী সংগ্রহ করে পুরো ওয়ার্ডের দর একসাথে দিই।",
            })}
          </p>
          <Link href="/institutional-supply" className="btn btn-brand mt-6 min-h-[44px] px-7 text-[15px] sm:mt-auto">
            {t({ en: "Send a requisition", bn: "চাহিদাপত্র পাঠান" })}
          </Link>
        </div>
        <div className="relative m-4 min-h-[260px] grow sm:mb-6 sm:mt-0">
          <Image
            src="/images/photos/bed.webp"
            alt=""
            fill
            sizes="(min-width: 640px) 480px, 92vw"
            className="on-tint object-contain object-bottom"
          />
        </div>
      </div>
    </section>
  );
}

const BANNERS: { photo: string; position: string; title: BilingualText; text: BilingualText; href: string }[] = [
  {
    photo: "/images/scenes/caliper-kit.webp",
    position: "50% 8%",
    title: { en: "Calipers and precision tools", bn: "ক্যালিপার ও প্রিসিশন টুলস" },
    text: { en: "Digital, 0.01 mm resolution", bn: "ডিজিটাল, ০.০১ মিমি রেজোলিউশন" },
    href: catalogueHref("mro-items", "precision-tools-hardware"),
  },
  {
    photo: "/images/scenes/sintered-filters.webp",
    position: "50% 40%",
    title: { en: "Sintered and mesh filters", bn: "সিন্টার্ড ও মেশ ফিল্টার" },
    text: { en: "SS 304 and 316L, cleanable", bn: "SS 304 ও 316L, পরিষ্কারযোগ্য" },
    href: "/products/stainless-steel-sintered-and-mesh-filters",
  },
];

export function PhotoBanners() {
  const { t } = useLanguage();
  return (
    <section
      aria-label={t({ en: "Tools and filters", bn: "টুলস ও ফিল্টার" })}
      className="grid gap-5 md:grid-cols-2"
    >
      {BANNERS.map((b) => (
        <Link
          key={b.href}
          href={b.href}
          className="group relative isolate flex h-[240px] flex-col items-center justify-center overflow-hidden px-6 text-center text-white sm:h-[300px]"
        >
          <Image
            src={b.photo}
            alt=""
            fill
            sizes="(min-width: 768px) 600px, 100vw"
            style={{ objectPosition: b.position }}
            className="-z-20 object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
          <span className="absolute inset-0 -z-10 bg-[#12180b]/58" />
          <span className="text-[16px]">{t(b.text)}</span>
          <span className="mt-1 text-[25px] font-bold leading-tight sm:text-[29px]">{t(b.title)}</span>
          <span className="mt-3 border-b-2 border-lime pb-[3px] text-[14px] font-semibold uppercase">
            {t({ en: "View more", bn: "আরও দেখুন" })}
          </span>
        </Link>
      ))}
    </section>
  );
}

/** Two upright banners for the narrow column beside the shoe tabs. */
export function TallBanners() {
  const { t } = useLanguage();
  const tile = "group relative isolate flex flex-col overflow-hidden min-h-[330px] lg:min-h-0 lg:grow";
  return (
    <div className="grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 lg:flex lg:flex-col">
      <Link href="/catalog-print" className={`${tile} bg-strip p-5 text-ink`}>
        <span className="text-[30px] font-bold leading-[1.05]">
          {t({ en: "The full product list on paper", bn: "সব পণ্যের তালিকা কাগজে" })}
        </span>
        <span className="mt-3 text-[15px] leading-[1.45]">
          {t({
            en: "Models, sizes and standards for your tender file.",
            bn: "টেন্ডার ফাইলের জন্য মডেল, সাইজ ও মানদণ্ড।",
          })}
        </span>
        <span className="relative my-3 block min-h-[110px] grow">
          <Image
            src="/images/photos/helmet-yellow.webp"
            alt=""
            fill
            sizes="240px"
            className="object-contain transition-transform duration-300 ease-out group-hover:scale-[1.04]"
          />
        </span>
        <span className="btn self-start bg-ink px-5 text-[14px] text-white group-hover:bg-brand-dark">
          {t({ en: "Print or save as PDF", bn: "প্রিন্ট বা PDF" })}
        </span>
      </Link>
      <Link href="/products/high-voltage-electrical-switchboard-isolation-mat" className={`${tile} justify-end p-5 text-white`}>
        <Image
          src="/images/scenes/switchroom.webp"
          alt=""
          fill
          sizes="(min-width: 1024px) 270px, 50vw"
          className="-z-20 object-cover object-[50%_70%] transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        <span className="-m-5 mt-auto bg-[#12180b]/80 p-5">
          <span className="block text-[21px] font-bold leading-tight">
            {t({ en: "Switchroom matting", bn: "সুইচরুম ম্যাট" })}
          </span>
          <span className="mt-1 block text-[14px]">
            {t({ en: "Ribbed dielectric rubber, IEC 61111", bn: "রিবড ডাই-ইলেকট্রিক রাবার, IEC 61111" })}
          </span>
          <span className="mt-3 inline-block border-b-2 border-lime pb-[3px] text-[14px] font-semibold uppercase">
            {t({ en: "See the mat", bn: "ম্যাটটি দেখুন" })}
          </span>
        </span>
      </Link>
    </div>
  );
}

export function CategoryTiles() {
  const { t } = useLanguage();
  return (
    <section className="bg-panel py-11">
      <div className="wrap">
        <div className="title-rule mb-6">
          <h2>{t({ en: "Product categories", bn: "পণ্যের বিভাগ" })}</h2>
        </div>
        <ul className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-6">
          {CATEGORIES.map((c) => (
            <li key={c.id}>
              <Link href={catalogueHref(c.id)} className="group block text-center">
                <span className="relative block aspect-square overflow-hidden bg-white">
                  <Image
                    src={c.photo}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 190px, (min-width: 640px) 31vw, 46vw"
                    className="object-contain p-[12%] transition-transform duration-300 ease-out group-hover:scale-[1.05]"
                  />
                </span>
                <span className="mt-3 block text-[15px] font-semibold uppercase leading-snug text-ink group-hover:text-brand">
                  {t(c.label)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
