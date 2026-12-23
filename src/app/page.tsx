"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  PhoneCall,
  MessageCircle,
  FileDown,
  MapPin,
  Mail,
  ExternalLink,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useRfqBasket } from "@/context/RfqBasketContext";
import { COMPANY_INFO } from "@/data/translations";
import { INITIAL_PRODUCTS, Product } from "@/data/initialProducts";
import { DivisionGrid } from "@/components/products/DivisionGrid";
import { ProductCard } from "@/components/products/ProductCard";
import { ImageLightbox } from "@/components/products/ImageLightbox";
import SearchAutocomplete from "@/components/products/SearchAutocomplete";
import { trackEvent } from "@/lib/trackClient";

type SupplyStage = "source" | "verify" | "deliver";

export default function HomePage() {
  const { lang, t } = useLanguage();
  const { setIsOpen, setIsCallModalOpen } = useRfqBasket();

  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeStage, setActiveStage] = useState<SupplyStage>("source");
  const [lightbox, setLightbox] = useState<{
    src: string | null;
    title?: string;
  }>({ src: null });

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then((d) => {
        if (d.products && d.products.length > 0) {
          setProducts(d.products);
        }
      })
      .catch(() => {});
  }, []);

  const featuredProducts = products.filter((p) => p.featured).slice(0, 8);

  const approachSteps = [
    {
      num: "01",
      title: lang === "bn" ? "চাহিদা নির্ধারণ" : "Define",
      desc:
        lang === "bn"
          ? "আপনার ল্যাব, হাসপাতাল বা কারখানার BOQ, ব্র্যান্ড ও টেকনিক্যাল স্পেসিফিকেশন সংগ্রহ করি।"
          : "Review your BOQ, tender specs, certifications, and budget tier across any of our six supply divisions.",
    },
    {
      num: "02",
      title: lang === "bn" ? "মাল্টি-ব্র্যান্ড সোর্সিং" : "Source",
      desc:
        lang === "bn"
          ? "সরাসরি আমদানিকারক ও ২০+ আন্তর্জাতিক ব্র্যান্ডের নেটওয়ার্ক থেকে সেরা পাইকারি দর নিশ্চিত করি।"
          : "Compare stock and direct-import pricing across 20+ certified global and regional brands.",
    },
    {
      num: "03",
      title: lang === "bn" ? "স্যাম্পল ও মান যাচাই" : "Verify",
      desc:
        lang === "bn"
          ? "বাল্ক অর্ডারের আগে আমাদের মিরপুর অফিসে সরাসরি স্যাম্পল ও CE/EN/ISO/Class A মান যাচাই করুন।"
          : "Inspect physical samples and datasheets at our Mirpur desk for tender committee sign-off.",
    },
    {
      num: "04",
      title: lang === "bn" ? "প্রাতিষ্ঠানিক ডেলিভারি" : "Deliver",
      desc:
        lang === "bn"
          ? "সঠিক চালান, ইনভয়েস এবং সময়মতো সারা বাংলাদেশে আপনার স্টোর বা সাইটে সরবরাহ করি।"
          : "Scheduled wholesale fulfillment with institutional documentation directly to your facility nationwide.",
    },
  ];

  const sectors = [
    {
      title:
        lang === "bn"
          ? "হাসপাতাল, ক্লিনিক ও ডায়াগনস্টিক সেন্টার"
          : "Hospitals, clinics & diagnostics",
      detail:
        lang === "bn"
          ? "রোগীর বেড, ক্লিনিক্যাল ফার্নিচার, সার্জিক্যাল পিপিই এবং প্যাথলজি গ্লাসওয়্যার।"
          : "Patient beds, clinical furniture, surgical PPE, and pathology glassware.",
    },
    {
      title:
        lang === "bn"
          ? "ফার্মাসিউটিক্যালস ও কিউসি ল্যাবরেটরি"
          : "Pharmaceuticals & QC laboratories",
      detail:
        lang === "bn"
          ? "বোরোসিলিকেট ৩.৩ গ্লাসওয়্যার, ক্লাস-এ পিপেট, ভায়াল এবং দৈনিক ল্যাব কনজিউমেবলস।"
          : "Borosilicate 3.3 glassware, Class A pipettes, autosampler vials, and daily consumables.",
    },
    {
      title:
        lang === "bn"
          ? "শিল্পকারখানা ও ইপিসি ঠিকাদার"
          : "Factories, plants & EPC contractors",
      detail:
        lang === "bn"
          ? "২০+ ব্র্যান্ডের স্টিল-টো সেফটি সুজ, ১০০০ ভোল্ট গ্লাভস, লোটো (LOTO) এবং MRO হার্ডওয়্যার।"
          : "20+ safety footwear brands, 1000V electrical gloves, LOTO kits, and routine MRO items.",
    },
    {
      title:
        lang === "bn"
          ? "বিশ্ববিদ্যালয় ও গবেষণা প্রতিষ্ঠান"
          : "Universities & research institutes",
      detail:
        lang === "bn"
          ? "শিক্ষা ও গবেষণার জন্য নির্ভুল যন্ত্রপাতি, রিএজেন্ট বোতল এবং স্টেরিলাইজেশন সাপ্লাই।"
          : "Precision lab instruments, Schott Duran reagent bottles, and sterilization supplies.",
    },
    {
      title:
        lang === "bn"
          ? "সরকারি ও কর্পোরেট টেন্ডার এনলিস্টমেন্ট"
          : "Government & corporate tenders",
      detail:
        lang === "bn"
          ? "তালিকাভুক্ত ভেন্ডর হিসেবে প্রতিযোগিতামূলক সর্বনিম্ন দরে কাস্টম ইনডেন্টিং ও সরবরাহ।"
          : "Enlisted vendor participation with competitive proforma invoices and custom brand indenting.",
    },
  ];

  const briefingRows = [
    {
      label: lang === "bn" ? "চাহিদাপত্র" : "Requisition",
      value:
        lang === "bn"
          ? "হাসপাতাল, ল্যাব বা ফ্যাক্টরির BOQ ও নির্দিষ্ট ব্র্যান্ড তালিকা"
          : "Hospital, QC lab, or plant BOQ with unlisted brand requests",
    },
    {
      label: lang === "bn" ? "সোর্সিং" : "Sourcing",
      value:
        lang === "bn"
          ? "Schott Duran, BKMAM, DLAB, Safety Jogger ও ২০+ ব্র্যান্ড তুলনা"
          : "Multi-origin comparison across Schott Duran, BKMAM, DLAB & 20+ PPE brands",
    },
    {
      label: lang === "bn" ? "মানদণ্ড" : "Compliance",
      value:
        lang === "bn"
          ? "CE, EN ISO 20345, Class A, FDA সনদ ও ফিজিক্যাল স্যাম্পল যাচাই"
          : "CE, EN ISO 20345, Class A & FDA specs verified with physical samples",
    },
    {
      label: lang === "bn" ? "সরবরাহ" : "Dispatch",
      value:
        lang === "bn"
          ? "প্রতিযোগিতামূলক পাইকারি কোটেশন (PI) ও সারা দেশে ডেলিভারি"
          : "Lowest competitive wholesale PI and direct institutional dispatch",
    },
  ];

  return (
    <div id="top">
      {/* =========================================================
          1. ATMOSPHERIC HERO SECTION (Navy -> Azure -> Warm Paper)
         ========================================================= */}
      <section className="ib-hero relative pt-32 sm:pt-36 pb-16 sm:pb-20 text-white">
        <div className="w-[min(1040px,calc(100%-32px))] sm:w-[min(1040px,calc(100%-48px))] mx-auto text-center">
          {/* Pill Eyebrow */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/25 text-[#d2e7fd] text-[13px] font-semibold tracking-[-0.01em] mb-6 backdrop-blur-md">
            <span>
              {lang === "bn"
                ? "প্রাতিষ্ঠানিক সরবরাহ · মিরপুর, ঢাকা"
                : "Institutional B2B supply · Dhaka, Bangladesh"}
            </span>
          </div>

          {/* Display H1 */}
          <h1 className="font-[family-name:var(--font-bricolage)] font-semibold text-[clamp(38px,5.8vw,78px)] leading-[1.05] tracking-[-0.045em] text-white max-w-4xl mx-auto mb-5">
            {lang === "bn" ? (
              <>
                ল্যাব, পিপিই ও ইন্ডাস্ট্রিয়াল সাপ্লাই{" "}
                <span className="text-[#dfeeff]">নির্ভরযোগ্য মানদণ্ডে</span>
              </>
            ) : (
              <>
                Lab, PPE &amp; industrial supply{" "}
                <span className="text-[#dfeeff]">for institutional scale</span>
              </>
            )}
          </h1>

          {/* Lead Copy */}
          <p className="text-[#e0eaf8] text-[clamp(16px,1.9vw,19px)] leading-[1.6] max-w-2xl mx-auto mb-8">
            {lang === "bn"
              ? "মেসার্স এশায়েত এন্টারপ্রাইজ — হাসপাতাল, ফার্মাসিউটিক্যালস, গবেষণা ল্যাব ও শিল্পকারখানার জন্য সরাসরি আমদানিকারক, পাইকারি ও তালিকাভুক্ত ভেন্ডর।"
              : "Direct importer, wholesaler, and enlisted institutional vendor of laboratory glassware, scientific instruments, PPE, MRO hardware, and hospital supplies across Bangladesh."}
          </p>

          {/* Instant Catalogue Search Bar */}
          <div className="mb-7 relative z-30">
            <SearchAutocomplete
              value={searchTerm}
              onChange={setSearchTerm}
              products={products}
              variant="hero"
            />
          </div>

          {/* Dual Optical-Glass Hero Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
            <Link href="/products" className="ib-btn ib-btn-light">
              <span>
                {lang === "bn" ? "ক্যাটালগ দেখুন" : "Explore our catalogue"}
              </span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="ib-btn ib-btn-dark"
            >
              <span>
                {lang === "bn"
                  ? "কোটেশন / টেন্ডার পাঠান"
                  : "Discuss your tender"}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsCallModalOpen(true)}
              className="ib-btn ib-btn-dark"
            >
              <PhoneCall className="w-4 h-4 text-[#b9d8ff]" />
              <span>{COMPANY_INFO.phonePrimary}</span>
            </button>
          </div>

          {/* =========================================================
              INTERACTIVE 3-STAGE OPTICAL GLASS WORKFLOW DIAGRAM
             ========================================================= */}
          <div className="max-w-3xl mx-auto">
            {/* Segmented Control (.preview-tabs) */}
            <div
              className="inline-flex items-center gap-1 p-1.5 rounded-[14px] bg-white/45 backdrop-blur-md border border-white/60 shadow-[0_8px_24px_-12px_rgba(16,29,48,0.22)] mb-4"
              role="tablist"
              aria-label="Supply workflow stages"
            >
              {(
                [
                  {
                    id: "source",
                    en: "Source",
                    bn: "সোর্সিং",
                  },
                  {
                    id: "verify",
                    en: "Verify",
                    bn: "যাচাই",
                  },
                  {
                    id: "deliver",
                    en: "Deliver",
                    bn: "ডেলিভারি",
                  },
                ] as const
              ).map((tab) => {
                const isActive = activeStage === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveStage(tab.id)}
                    className={`px-4 py-1.5 rounded-[10px] text-[13px] font-semibold transition-all cursor-pointer ${
                      isActive
                        ? "bg-white/90 text-[#101d30] shadow-xs"
                        : "text-[#14212e]/75 hover:text-[#101d30]"
                    }`}
                  >
                    {lang === "bn" ? tab.bn : tab.en}
                  </button>
                );
              })}
            </div>

            {/* Glassmorphic Evidence / Supply Map (.heroart) */}
            <div className="ib-hero-diagram rounded-[24px] p-5 sm:p-7 text-left text-[#13263c]">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <span className="text-[13px] font-semibold text-[#2462a9]">
                  {lang === "bn"
                    ? "চাহিদাপত্র থেকে প্রাতিষ্ঠানিক ডেলিভারি"
                    : "From requisition to delivery"}
                </span>
                <span className="text-[12px] text-[#263d56]">
                  {lang === "bn"
                    ? "৬ বিভাগ · ২০+ ব্র্যান্ড · ঢাকা"
                    : "6 divisions · 20+ brands · Dhaka"}
                </span>
              </div>

              {/* Tier 1: 3 Source Nodes */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <Link
                  href="/products?division=lab-glassware"
                  className={`ib-diagram-node rounded-[14px] p-3.5 block ${
                    activeStage === "source" ? "is-active" : ""
                  }`}
                >
                  <div className="text-[13px] font-semibold text-[#13263c]">
                    {lang === "bn" ? "ল্যাব ও সায়েন্টিফিক" : "Lab & scientific"}
                  </div>
                  <div className="text-[11px] text-[#263d56] mt-0.5">
                    Schott Duran · BKMAM · DLAB
                  </div>
                </Link>

                <Link
                  href="/products?division=ppe-products"
                  className={`ib-diagram-node rounded-[14px] p-3.5 block ${
                    activeStage === "source" ? "is-active" : ""
                  }`}
                >
                  <div className="text-[13px] font-semibold text-[#13263c]">
                    {lang === "bn" ? "পিপিই ও সেফটি সুজ" : "PPE & safety gear"}
                  </div>
                  <div className="text-[11px] text-[#263d56] mt-0.5">
                    {lang === "bn"
                      ? "২০+ ব্র্যান্ড · ১০০০ ভোল্ট গ্লাভস"
                      : "20+ shoe brands · 1000V gloves"}
                  </div>
                </Link>

                <Link
                  href="/institutional-supply"
                  className={`ib-diagram-node rounded-[14px] p-3.5 block ${
                    activeStage === "source" ? "is-active" : ""
                  }`}
                >
                  <div className="text-[13px] font-semibold text-[#13263c]">
                    {lang === "bn" ? "হাসপাতাল ও এমআরও" : "Hospital & MRO"}
                  </div>
                  <div className="text-[11px] text-[#263d56] mt-0.5">
                    {lang === "bn"
                      ? "বেড, ক্লিনিক্যাল ও টেন্ডার আইটেম"
                      : "Beds, clinical & tender BOQs"}
                  </div>
                </Link>
              </div>

              {/* Pure CSS T-Bracket Connector */}
              <div className="hidden sm:block ib-flow-line my-0" />
              <div className="sm:hidden ib-flow-stem" />

              {/* Tier 2: Central Verification Node */}
              <div
                className={`ib-diagram-node rounded-[14px] p-4 sm:mt-4 max-w-md mx-auto text-center ${
                  activeStage === "verify" ? "is-active" : ""
                }`}
              >
                <div className="text-[13px] font-semibold text-[#13263c]">
                  {lang === "bn"
                    ? "মাল্টি-ব্র্যান্ড ইনডেন্টিং ও মান যাচাই"
                    : "Multi-brand indenting & quality verification"}
                </div>
                <div className="text-[11px] text-[#263d56] mt-0.5">
                  CE · EN ISO 20345 · Class A · FDA ·{" "}
                  {lang === "bn"
                    ? "মিরপুর অফিসে স্যাম্পল পরিদর্শন"
                    : "Physical sample check in Mirpur"}
                </div>
              </div>

              {/* Vertical Stem */}
              <div className="ib-flow-stem" />

              {/* Tier 3: Institutional Fulfillment Sheet */}
              <div
                className={`ib-diagram-node rounded-[14px] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  activeStage === "deliver" ? "is-active" : ""
                }`}
              >
                <div>
                  <div className="text-[14px] font-semibold text-[#13263c]">
                    {lang === "bn"
                      ? "তালিকাভুক্ত প্রাতিষ্ঠানিক সরবরাহ ও সর্বনিম্ন পাইকারি দর"
                      : "Enlisted institutional fulfillment & wholesale quotation"}
                  </div>
                  <div className="text-[12px] text-[#263d56]">
                    {lang === "bn"
                      ? "হাসপাতাল, ফার্মা ও ফ্যাক্টরি টেন্ডারে সরাসরি বিজনেস ম্যানেজারের তত্ত্বাবধানে ডেলিভারি"
                      : "Competitive proforma invoices supervised directly by Efaz Alam (Business Manager)"}
                  </div>
                </div>
                <Link
                  href="/institutional-supply"
                  className="text-xs font-semibold text-[#2462a9] hover:text-[#101d30] inline-flex items-center gap-1 shrink-0"
                >
                  <span>{lang === "bn" ? "টেন্ডার প্রক্রিয়া" : "Tender desk"}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          2. HERO FOOTER STRIP (.herofoot)
         ========================================================= */}
      <section className="border-y border-[#deded8] bg-[#f5f3ed]/80">
        <div className="w-[min(1120px,calc(100%-32px))] sm:w-[min(1120px,calc(100%-64px))] mx-auto py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[13px]">
          <span className="text-[#59616a] font-medium">
            {lang === "bn"
              ? "সোর্সিং · মান যাচাই · প্রাতিষ্ঠানিক ডেলিভারি"
              : "Source · Verify · Deliver"}
          </span>
          <span className="font-semibold text-[#14212e]">
            {lang === "bn"
              ? "ল্যাবরেটরি · নিরাপত্তা · হাসপাতাল ও ইন্ডাস্ট্রি"
              : "Laboratory · Safety · Institutional Supply"}
          </span>
        </div>
      </section>

      {/* =========================================================
          3. CAPABILITIES / 6 OFFICIAL DIVISIONS (#divisions)
         ========================================================= */}
      <section
        id="divisions"
        className="py-16 sm:py-20 w-[min(1120px,calc(100%-32px))] sm:w-[min(1120px,calc(100%-64px))] mx-auto"
      >
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="ib-eyebrow mb-2">
            {lang === "bn" ? "আমাদের সক্ষমতা" : "Capabilities"}
          </div>
          <h2 className="font-[family-name:var(--font-bricolage)] font-semibold text-[clamp(30px,4vw,50px)] text-[#14212e] mb-3">
            {lang === "bn"
              ? "ছয়টি বিশেষায়িত সরবরাহ বিভাগ"
              : "Six specialized supply divisions"}
          </h2>
          <p className="text-[16px] sm:text-[17px] text-[#59616a] leading-[1.6]">
            {lang === "bn"
              ? "যেকোনো বিভাগে ক্লিক করে সাব-ক্যাটাগরি ও টেকনিক্যাল স্পেসিফিকেশন দেখুন এবং হোয়াটসঅ্যাপে পাইকারি দর জানুন।"
              : "Select any division below to filter subcategories, review technical specifications, and request volume-based wholesale pricing."}
          </p>
        </div>

        <DivisionGrid />
      </section>

      {/* =========================================================
          4. FLAGSHIP PROCUREMENT SPLIT SHOWCASE + FEATURED PRODUCTS
         ========================================================= */}
      <section
        id="catalogue"
        className="py-16 sm:py-20 w-[min(1120px,calc(100%-32px))] sm:w-[min(1120px,calc(100%-64px))] mx-auto"
      >
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="ib-eyebrow mb-2">
            {lang === "bn" ? "পাইকারি ক্যাটালগ ও সোর্সিং" : "Catalogue & indenting"}
          </div>
          <h2 className="font-[family-name:var(--font-bricolage)] font-semibold text-[clamp(30px,4vw,50px)] text-[#14212e] mb-3">
            {lang === "bn"
              ? "রেডি স্টক এবং কাস্টম ব্র্যান্ড সোর্সিং"
              : "Ready wholesale stock & custom brand indenting"}
          </h2>
          <p className="text-[16px] sm:text-[17px] text-[#59616a] leading-[1.6]">
            {lang === "bn"
              ? "ওয়েবসাইটে প্রদর্শিত পণ্যের বাইরেও আমরা ২০+ ব্র্যান্ডের সেফটি সুজ, ল্যাব যন্ত্রপাতি ও হাসপাতালের বেড সরবরাহ করি।"
              : "Beyond our displayed catalog models, our importer network sources 20+ additional brands and tender-specific items at competitive wholesale rates."}
          </p>
        </div>

        {/* Signature Asymmetric 2-Column Split Card (.product) */}
        <div className="ib-glass-card rounded-[28px] p-2 sm:p-2.5 grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-2 mb-14">
          {/* Left Copy Column */}
          <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="ib-eyebrow mb-2">
                {lang === "bn" ? "প্রাতিষ্ঠানিক ডেস্ক" : "Institutional desk"}
              </div>
              <h3 className="font-[family-name:var(--font-bricolage)] font-semibold text-[clamp(28px,3.2vw,38px)] text-[#14212e] leading-[1.08] tracking-[-0.04em] mb-3">
                {lang === "bn"
                  ? "যেকোনো টেন্ডার বা তালিকাভুক্ত ব্র্যান্ডের সরাসরি সোর্সিং"
                  : "Enlisted tender supply across unlisted brands"}
              </h3>
              <p className="text-[15px] text-[#59616a] leading-[1.6] mb-5">
                {lang === "bn"
                  ? "হাসপাতালের বেড থেকে শুরু করে দেশি-বিদেশি সেফটি সুজ ও বোরোসিলিকেট গ্লাসওয়্যার — আপনার বাজেট ও স্পেসিফিকেশন অনুযায়ী আমরা সর্বনিম্ন পাইকারি দরপত্র প্রদান করি।"
                  : "Whether you need 200 pairs of certified safety footwear across budget tiers, hospital patient beds, or precision analytical glassware, we source directly to your BOQ."}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {[
                  "Schott Duran",
                  "BKMAM · DLAB",
                  "20+ Safety Shoe Brands",
                  "Hospital Beds",
                  "CE · EN · ISO · Class A",
                ].map((tag) => (
                  <span key={tag} className="ib-chip">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link href="/products" className="ib-btn ib-btn-blue">
                <span>
                  {lang === "bn"
                    ? `সম্পূর্ণ ক্যাটালগ (${products.length}+)`
                    : `Browse all ${products.length}+ items`}
                </span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="ib-btn ib-btn-light"
              >
                <span>
                  {lang === "bn" ? "কোটেশন লিস্ট খুলুন" : "Open RFQ list"}
                </span>
              </button>
            </div>
          </div>

          {/* Right Frosted Ice-Blue Visual Card (.product-visual) */}
          <div className="ib-glass-panel-blue rounded-[22px] p-5 sm:p-7 flex flex-col justify-between gap-5">
            <div className="bg-[#fffefd]/92 rounded-[18px] p-5 sm:p-6 shadow-[0_12px_32px_-16px_rgba(16,29,48,0.18)] border border-white">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div>
                  <div className="text-[12px] font-semibold text-[#2462a9]">
                    {lang === "bn"
                      ? "উদাহরণ টেন্ডার ব্রিফ"
                      : "Example tender briefing"}
                  </div>
                  <h4 className="font-[family-name:var(--font-bricolage)] font-semibold text-[21px] text-[#14212e] tracking-[-0.03em]">
                    {lang === "bn"
                      ? "প্রাতিষ্ঠানিক প্রকিউরমেন্ট প্রবাহ"
                      : "Institutional quotation workflow"}
                  </h4>
                </div>
                <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#e7eef7] text-[#2462a9]">
                  B2B · PI
                </span>
              </div>

              <div className="divide-y divide-[#deded8]">
                {briefingRows.map((row) => (
                  <div
                    key={row.label}
                    className="py-3 grid grid-cols-1 sm:grid-cols-[110px_1fr] gap-1 sm:gap-4 text-[13px]"
                  >
                    <span className="font-semibold text-[#2462a9]">
                      {row.label}
                    </span>
                    <span className="text-[#14212e]">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Compact Product Visual Strip */}
            <div className="grid grid-cols-2 gap-3">
              <Link
                href="/products?division=ppe-products"
                className="bg-[#fffefd]/80 hover:bg-white rounded-[14px] p-3 border border-white/80 flex items-center gap-3 transition-colors"
              >
                <img
                  src="/images/products/safety-shoes-runner.jpg"
                  alt="Safety Shoes"
                  className="w-12 h-12 rounded-[8px] object-contain bg-white p-1 shrink-0"
                />
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[#14212e] truncate">
                    {lang === "bn" ? "সেফটি সুজ" : "Safety footwear"}
                  </div>
                  <div className="text-[11px] text-[#59616a] truncate">
                    20+ brands on order
                  </div>
                </div>
              </Link>
              <Link
                href="/products?division=lab-glassware"
                className="bg-[#fffefd]/80 hover:bg-white rounded-[14px] p-3 border border-white/80 flex items-center gap-3 transition-colors"
              >
                <img
                  src="/images/products/reagent-bottle.jpg"
                  alt="Lab Glassware"
                  className="w-12 h-12 rounded-[8px] object-contain bg-white p-1 shrink-0"
                />
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[#14212e] truncate">
                    {lang === "bn" ? "ল্যাব গ্লাসওয়্যার" : "Lab glassware"}
                  </div>
                  <div className="text-[11px] text-[#59616a] truncate">
                    Borosilicate 3.3
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Featured Wholesale Product Cards */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <div className="ib-eyebrow">
              {lang === "bn" ? "নির্বাচিত পণ্যসমূহ" : "Featured stock"}
            </div>
            <h3 className="font-[family-name:var(--font-bricolage)] font-semibold text-[26px] sm:text-[32px] text-[#14212e] mt-1">
              {lang === "bn"
                ? "জনপ্রিয় পাইকারি ও টেকনিক্যাল সাপ্লাই"
                : "Popular technical & safety supplies"}
            </h3>
          </div>
          <Link
            href="/products"
            className="text-sm font-semibold text-[#2462a9] hover:text-[#101d30] inline-flex items-center gap-1.5"
          >
            <span>
              {lang === "bn" ? "সব পণ্য দেখুন" : "View full catalogue"}
            </span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onImageClick={(src, title) => setLightbox({ src, title })}
            />
          ))}
        </div>
      </section>

      {/* =========================================================
          5. OUR APPROACH (4-Column Horizontal Grid)
         ========================================================= */}
      <section className="py-16 sm:py-20 w-[min(1120px,calc(100%-32px))] sm:w-[min(1120px,calc(100%-64px))] mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="ib-eyebrow mb-2">
            {lang === "bn" ? "আমাদের কর্মপদ্ধতি" : "Our approach"}
          </div>
          <h2 className="font-[family-name:var(--font-bricolage)] font-semibold text-[clamp(30px,4vw,50px)] text-[#14212e]">
            {lang === "bn"
              ? "সহজ ও স্বচ্ছ প্রকিউরমেন্ট প্রক্রিয়া"
              : "Structured procurement from BOQ to site"}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {approachSteps.map((step) => (
            <div
              key={step.num}
              className="ib-glass-card rounded-[18px] p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="text-[14px] font-semibold text-[#2462a9] mb-3">
                  {step.num}
                </div>
                <h3 className="font-[family-name:var(--font-bricolage)] font-semibold text-[23px] text-[#14212e] mb-2.5 tracking-[-0.035em]">
                  {step.title}
                </h3>
                <p className="text-[14px] text-[#59616a] leading-[1.6]">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================
          6. APPLICATIONS / SECTORS (Signature Frosted Ice-Blue Panel)
         ========================================================= */}
      <section className="py-12 sm:py-16 w-[min(1120px,calc(100%-32px))] sm:w-[min(1120px,calc(100%-64px))] mx-auto">
        <div className="ib-glass-panel-blue rounded-[28px] p-7 sm:p-12 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div className="space-y-5">
            <div className="ib-eyebrow">
              {lang === "bn" ? "প্রাতিষ্ঠানিক খাতসমূহ" : "Institutional sectors"}
            </div>
            <h2 className="font-[family-name:var(--font-bricolage)] font-semibold text-[clamp(30px,3.8vw,48px)] text-[#101d30] leading-[1.06]">
              {lang === "bn"
                ? "গুরুত্বপূর্ণ খাতজুড়ে নির্ভরযোগ্য সরবরাহ"
                : "Reliable supply across critical sectors"}
            </h2>
            <p className="text-[15px] sm:text-[16px] text-[#263d56] leading-[1.65]">
              {lang === "bn"
                ? "সরকারি ও বেসরকারি হাসপাতাল, ফার্মাসিউটিক্যালস, এবং শিল্পকারখানায় তালিকাভুক্ত ভেন্ডর হিসেবে আমরা নিয়মিত সরবরাহ করে আসছি।"
                : "We operate as an enlisted vendor for hospitals, diagnostic centers, pharmaceutical labs, and industrial facilities across Bangladesh."}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/institutional-supply"
                className="ib-btn ib-btn-navy text-xs sm:text-sm"
              >
                <span>
                  {lang === "bn"
                    ? "টেন্ডার ও এনলিস্টমেন্ট"
                    : "Tender & enlistment"}
                </span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/catalog-print"
                className="ib-btn ib-btn-light text-xs sm:text-sm"
              >
                <FileDown className="w-4 h-4 text-[#2462a9]" />
                <span>
                  {lang === "bn" ? "কোম্পানি প্রোফাইল PDF" : "Company profile PDF"}
                </span>
              </Link>
            </div>
          </div>

          <div className="divide-y divide-[#365d85]/18 border-t border-b border-[#365d85]/18">
            {sectors.map((sec) => (
              <div key={sec.title} className="py-4 sm:py-5">
                <h3 className="font-[family-name:var(--font-bricolage)] font-semibold text-[19px] text-[#101d30] tracking-[-0.03em] mb-1">
                  {sec.title}
                </h3>
                <p className="text-[14px] text-[#263d56] leading-[1.55]">
                  {sec.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          7. THE COMPANY & MIRPUR DIRECT DESK (2-Column Split)
         ========================================================= */}
      <section className="py-16 sm:py-20 w-[min(1120px,calc(100%-32px))] sm:w-[min(1120px,calc(100%-64px))] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Left Editorial + Map */}
          <div className="space-y-5">
            <div className="ib-eyebrow">
              {lang === "bn" ? "আমাদের অফিস ও তত্ত্বাবধান" : "The company"}
            </div>
            <h2 className="font-[family-name:var(--font-bricolage)] font-semibold text-[clamp(30px,3.8vw,48px)] text-[#14212e] leading-[1.06]">
              {lang === "bn"
                ? "সরাসরি সোর্সিং, যাচাইকৃত মান ও ব্যক্তিগত তত্ত্বাবধান"
                : "Direct sourcing, verified standards and human accountability"}
            </h2>
            <p className="text-[15px] sm:text-[16px] text-[#59616a] leading-[1.65]">
              {lang === "bn"
                ? "বড় পাইকারি অর্ডার বা টেন্ডারের আগে পণ্যের গুণমান ও স্যাম্পল সরাসরি দেখে নিতে আমাদের পূর্ব শেওড়াপাড়া, মিরপুর অফিসে আপনাকে স্বাগতম।"
                : "Prospective institutional buyers and procurement officers are welcome to inspect physical product samples and certifications at our East Shewrapara, Mirpur office."}
            </p>

            {/* Clean Rounded Map Frame */}
            <div className="ib-glass-card rounded-[20px] p-2 overflow-hidden">
              <div className="rounded-[14px] overflow-hidden h-56 sm:h-64 bg-[#e7eef7]">
                <iframe
                  title="M/S Eshayat Enterprise Mirpur Dhaka Map"
                  loading="lazy"
                  src="https://www.google.com/maps?q=East+Shewrapara,+Mirpur,+Dhaka+1216,+Bangladesh&output=embed"
                  className="w-full h-full border-0"
                />
              </div>
              <div className="px-3 py-2.5 flex items-center justify-between gap-2 text-xs">
                <span className="text-[#59616a] truncate">
                  {t(COMPANY_INFO.address)}
                </span>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=East+Shewrapara+Mirpur+Dhaka+1216"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#2462a9] hover:text-[#101d30] inline-flex items-center gap-1 shrink-0"
                >
                  <span>{lang === "bn" ? "ম্যাপ" : "Directions"}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Single Rounded Card with Hairline-Divided Contact Principles */}
          <div className="ib-glass-card rounded-[22px] p-6 sm:p-8 divide-y divide-[#deded8]">
            <div className="pb-5 flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-[12px] bg-white border border-[#deded8] p-1.5 flex items-center justify-center shrink-0">
                <img
                  src="/images/brand/emblem.png"
                  alt="M/S Eshayat Enterprise"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <div className="text-xs font-semibold text-[#2462a9]">
                  {lang === "bn"
                    ? "সরাসরি প্রাতিষ্ঠানিক ডেস্ক"
                    : "Direct institutional desk"}
                </div>
                <div className="font-[family-name:var(--font-bricolage)] font-semibold text-xl text-[#14212e] tracking-[-0.03em]">
                  {t(COMPANY_INFO.managerName)}
                </div>
                <div className="text-xs text-[#59616a]">
                  {t(COMPANY_INFO.managerRole)} · {t(COMPANY_INFO.name)}
                </div>
              </div>
            </div>

            <div className="py-5 flex items-center justify-between gap-4">
              <div>
                <div className="text-xs font-semibold text-[#2462a9]">
                  {lang === "bn"
                    ? "বিজনেস ম্যানেজার (সরাসরি কল)"
                    : "Business manager (direct line)"}
                </div>
                <div className="font-[family-name:var(--font-bricolage)] font-semibold text-lg text-[#14212e] mt-0.5">
                  {COMPANY_INFO.phoneSales}
                </div>
              </div>
              <a
                href={`tel:${COMPANY_INFO.phoneSalesRaw}`}
                onClick={() =>
                  trackEvent({ type: "call_click", phoneLine: "01309-816266" })
                }
                className="ib-btn ib-btn-blue min-h-[40px] px-4 text-xs"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>{lang === "bn" ? "কল করুন" : "Call"}</span>
              </a>
            </div>

            <div className="py-5 flex items-center justify-between gap-4">
              <div>
                <div className="text-xs font-semibold text-[#2462a9]">
                  {lang === "bn"
                    ? "অফিস ও হোয়াটসঅ্যাপ লাইন"
                    : "Primary office & WhatsApp"}
                </div>
                <div className="font-[family-name:var(--font-bricolage)] font-semibold text-lg text-[#14212e] mt-0.5">
                  {COMPANY_INFO.phonePrimary}
                </div>
              </div>
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent({ type: "whatsapp_click" })}
                className="ib-btn ib-btn-navy min-h-[40px] px-4 text-xs"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#77b6f0]" />
                <span>WhatsApp</span>
              </a>
            </div>

            <div className="py-5">
              <div className="text-xs font-semibold text-[#2462a9] mb-1">
                {lang === "bn"
                  ? "টেন্ডার ও কোটেশন ইমেইল"
                  : "Official tender & RFQ email"}
              </div>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="inline-flex items-center gap-2 font-semibold text-sm text-[#14212e] hover:text-[#2462a9] break-all"
              >
                <Mail className="w-4 h-4 text-[#2462a9] shrink-0" />
                <span>{COMPANY_INFO.email}</span>
              </a>
            </div>

            <div className="pt-5">
              <div className="text-xs font-semibold text-[#2462a9] mb-1">
                {lang === "bn" ? "নিবন্ধিত অফিস" : "Registered office"}
              </div>
              <div className="flex items-start gap-2 text-sm text-[#59616a]">
                <MapPin className="w-4 h-4 text-[#2462a9] shrink-0 mt-0.5" />
                <span>{t(COMPANY_INFO.address)}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          8. ATMOSPHERIC TRANSITION CURTAIN (Paper -> Azure Orb -> Midnight Navy)
         ========================================================= */}
      <section
        aria-label="Brand statement"
        className="relative overflow-hidden py-24 sm:py-32 text-center"
        style={{
          background:
            "radial-gradient(ellipse 68% 58% at 50% 52%, rgba(66, 136, 211, 0.34), rgba(33, 78, 144, 0.14) 45%, transparent 75%), linear-gradient(180deg, #f5f3ed 0%, #c6dcef 24%, #264d84 58%, #101d30 92%, #101d30 100%)",
        }}
      >
        <div className="w-[min(1200px,calc(100%-32px))] mx-auto relative z-10 space-y-4">
          <p className="text-sm sm:text-base font-medium text-[#dfeeff] tracking-[-0.01em]">
            {lang === "bn"
              ? "চাহিদাপত্র থেকে নির্ভরযোগ্য প্রাতিষ্ঠানিক সরবরাহ"
              : "From requisition to reliable fulfillment"}
          </p>
          <div className="ib-curtain-brand text-white uppercase tracking-[-0.06em]">
            ESHAYAT ENTERPRISE
          </div>
        </div>
      </section>

      <ImageLightbox
        src={lightbox.src}
        title={lightbox.title}
        onClose={() => setLightbox({ src: null })}
      />
    </div>
  );
}
