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
  const { setIsOpen } = useRfqBasket();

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
          : "Compare ready stock and direct-import pricing across 20+ certified global and regional brands.",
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
          : "Scheduled wholesale fulfillment with institutional documentation delivered to your facility nationwide.",
    },
  ];

  const sectors = [
    {
      title:
        lang === "bn"
          ? "হাসপাতাল, ক্লিনিক ও ডায়াগনস্টিক সেন্টার"
          : "Hospitals, clinics and diagnostics",
      detail:
        lang === "bn"
          ? "রোগীর বেড, ক্লিনিক্যাল ফার্নিচার, সার্জিক্যাল পিপিই এবং প্যাথলজি গ্লাসওয়্যার"
          : "Patient beds, clinical furniture, surgical PPE and pathology glassware",
    },
    {
      title:
        lang === "bn"
          ? "ফার্মাসিউটিক্যালস ও কিউসি ল্যাবরেটরি"
          : "Pharmaceuticals and QC laboratories",
      detail:
        lang === "bn"
          ? "বোরোসিলিকেট ৩.৩ গ্লাসওয়্যার, ক্লাস-এ পিপেট, ভায়াল এবং দৈনিক ল্যাব কনজিউমেবলস"
          : "Borosilicate 3.3 glassware, Class A pipettes, autosampler vials and daily consumables",
    },
    {
      title:
        lang === "bn"
          ? "শিল্পকারখানা ও ইপিসি ঠিকাদার"
          : "Factories, plants and EPC contractors",
      detail:
        lang === "bn"
          ? "২০+ ব্র্যান্ডের স্টিল-টো সেফটি সুজ, ১০০০ ভোল্ট গ্লাভস, লোটো (LOTO) এবং MRO হার্ডওয়্যার"
          : "20+ safety footwear brands, 1000V electrical gloves, LOTO kits and routine MRO items",
    },
    {
      title:
        lang === "bn"
          ? "বিশ্ববিদ্যালয় ও গবেষণা প্রতিষ্ঠান"
          : "Universities and research institutes",
      detail:
        lang === "bn"
          ? "শিক্ষা ও গবেষণার জন্য নির্ভুল যন্ত্রপাতি, রিএজেন্ট বোতল এবং স্টেরিলাইজেশন সাপ্লাই"
          : "Precision lab instruments, Schott Duran reagent bottles and sterilization supplies",
    },
    {
      title:
        lang === "bn"
          ? "সরকারি ও কর্পোরেট টেন্ডার এনলিস্টমেন্ট"
          : "Government and corporate tenders",
      detail:
        lang === "bn"
          ? "তালিকাভুক্ত ভেন্ডর হিসেবে প্রতিযোগিতামূলক সর্বনিম্ন দরে কাস্টম ইনডেন্টিং ও সরবরাহ"
          : "Enlisted vendor participation with competitive proforma invoices and custom brand indenting",
    },
  ];

  const briefingRows = [
    {
      label: lang === "bn" ? "চাহিদাপত্র" : "Requisition",
      value:
        lang === "bn"
          ? "হাসপাতাল, ল্যাব বা ফ্যাক্টরির BOQ ও নির্দিষ্ট ব্র্যান্ড তালিকা"
          : "Hospital, QC lab or plant BOQ with unlisted brand requests",
    },
    {
      label: lang === "bn" ? "সোর্সিং" : "Sourcing",
      value:
        lang === "bn"
          ? "Schott Duran, BKMAM, DLAB, Safety Jogger ও ২০+ ব্র্যান্ড তুলনা"
          : "Multi-origin comparison across Schott Duran, BKMAM, DLAB and 20+ PPE brands",
    },
    {
      label: lang === "bn" ? "মানদণ্ড" : "Compliance",
      value:
        lang === "bn"
          ? "CE, EN ISO 20345, Class A, FDA সনদ ও ফিজিক্যাল স্যাম্পল যাচাই"
          : "CE, EN ISO 20345, Class A and FDA specs verified with physical samples",
    },
    {
      label: lang === "bn" ? "সরবরাহ" : "Dispatch",
      value:
        lang === "bn"
          ? "প্রতিযোগিতামূলক পাইকারি কোটেশন (PI) ও সারা দেশে ডেলিভারি"
          : "Competitive wholesale proforma invoice and nationwide dispatch",
    },
  ];

  return (
    <div id="top">
      {/* =========================================================
          1. ASYMMETRIC SPLIT HERO (Unslop Layout + Real Product Preview)
         ========================================================= */}
      <section className="ib-hero text-[#f4f6f9] pt-28 sm:pt-32 pb-16 sm:pb-24">
        <div className="w-[min(1160px,calc(100%-32px))] sm:w-[min(1160px,calc(100%-64px))] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 5 Cols: Calm Space, Left-Aligned Copy, Search, 1 Primary + 1 Secondary CTA */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-sm text-[#9aa8ba]">
              {lang === "bn"
                ? "পূর্ব শেওড়াপাড়া, মিরপুর · ঢাকা-১২১৬"
                : "East Shewrapara, Mirpur · Dhaka-1216"}
            </p>

            <h1 className="font-[family-name:var(--font-bricolage)] font-medium text-[clamp(36px,4.5vw,58px)] leading-[1.05] tracking-[-0.025em] text-[#fdfbf7]">
              {lang === "bn"
                ? "ল্যাব গ্লাসওয়্যার, সেফটি সুজ ও হাসপাতাল সরবরাহ"
                : "Lab glassware, safety footwear and hospital supply"}
            </h1>

            <p className="text-base sm:text-lg text-[#a8b6c7] leading-[1.55] max-w-xl">
              {lang === "bn"
                ? "মেসার্স এশায়েত এন্টারপ্রাইজ — হাসপাতাল, ফার্মাসিউটিক্যালস, গবেষণা ল্যাব ও শিল্পকারখানার জন্য সরাসরি আমদানিকারক ও তালিকাভুক্ত ভেন্ডর।"
                : "M/S Eshayat Enterprise is a direct importer and enlisted institutional vendor serving hospitals, pharmaceutical QC labs, and industrial plants across Bangladesh."}
            </p>

            <div className="relative z-30 pt-1">
              <SearchAutocomplete
                value={searchTerm}
                onChange={setSearchTerm}
                products={products}
                variant="hero"
              />
            </div>

            {/* Strictly 1 Primary + 1 Secondary Action */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link href="/products" className="ib-btn ib-btn-light">
                <span>
                  {lang === "bn" ? "ক্যাটালগ দেখুন" : "Explore catalogue"}
                </span>
                <ArrowRight className="w-4 h-4 stroke-[1.5]" />
              </Link>

              <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="ib-btn ib-btn-dark"
              >
                <span>
                  {lang === "bn" ? "টেন্ডার কোটেশন পাঠান" : "Request quote"}
                </span>
              </button>
            </div>
          </div>

          {/* Right 6 Cols: Real Material Product & Supply Stage Board */}
          <div className="lg:col-span-6">
            <div className="ib-panel-dark rounded-[20px] p-5 sm:p-6 space-y-5">
              {/* Board Header + Segmented Stage Tabs */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
                <div>
                  <div className="text-sm font-medium text-[#f4f6f9]">
                    {lang === "bn"
                      ? "চাহিদাপত্র থেকে ডেলিভারি"
                      : "Requisition to delivery"}
                  </div>
                  <div className="font-mono text-xs text-[#8396ad] tabular-nums">
                    {lang === "bn"
                      ? "৬ বিভাগ · ২০+ ব্র্যান্ড"
                      : "06 divisions · 20+ brands"}
                  </div>
                </div>

                <div
                  className="inline-flex items-center gap-1 p-1 rounded-[8px] bg-white/6 border border-white/10"
                  role="tablist"
                  aria-label="Supply stages"
                >
                  {(
                    [
                      { id: "source", en: "Source", bn: "সোর্সিং" },
                      { id: "verify", en: "Verify", bn: "যাচাই" },
                      { id: "deliver", en: "Deliver", bn: "ডেলিভারি" },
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
                        className={`px-3 h-7 rounded-[6px] text-xs font-medium transition-colors cursor-pointer ${
                          isActive
                            ? "bg-[#fdfbf7] text-[#101d30]"
                            : "text-[#a8b6c7] hover:text-white"
                        }`}
                      >
                        {lang === "bn" ? tab.bn : tab.en}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Real Studio Product Strip (The bright crafted moment) */}
              <div className="grid grid-cols-2 gap-3">
                <Link
                  href="/products?division=lab-glassware"
                  className="rounded-[12px] bg-[#fdfbf7] p-3 flex items-center gap-3 text-[#14212e] hover:bg-white transition-colors"
                >
                  <div className="w-14 h-14 rounded-[8px] bg-white border border-[rgba(20,33,46,0.08)] p-1.5 shrink-0 flex items-center justify-center">
                    <img
                      src="/images/products/reagent-bottle.jpg"
                      alt="Borosilicate Reagent Bottle"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[11px] text-[#1f5594] truncate">
                      Borosilicate 3.3
                    </div>
                    <div className="text-sm font-medium text-[#14212e] truncate">
                      {lang === "bn" ? "ল্যাব গ্লাসওয়্যার" : "Lab glassware"}
                    </div>
                    <div className="text-xs text-[#687380] truncate">
                      Schott Duran · DLAB
                    </div>
                  </div>
                </Link>

                <Link
                  href="/products?division=ppe-products"
                  className="rounded-[12px] bg-[#fdfbf7] p-3 flex items-center gap-3 text-[#14212e] hover:bg-white transition-colors"
                >
                  <div className="w-14 h-14 rounded-[8px] bg-white border border-[rgba(20,33,46,0.08)] p-1.5 shrink-0 flex items-center justify-center">
                    <img
                      src="/images/products/safety-shoes-runner.jpg"
                      alt="Steel-Toe Safety Footwear"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[11px] text-[#1f5594] truncate">
                      EN ISO 20345
                    </div>
                    <div className="text-sm font-medium text-[#14212e] truncate">
                      {lang === "bn" ? "সেফটি সুজ ও পিপিই" : "Safety footwear"}
                    </div>
                    <div className="text-xs text-[#687380] truncate">
                      20+ brands on order
                    </div>
                  </div>
                </Link>
              </div>

              {/* 3-Tier Interactive Workflow Diagram */}
              <div>
                <div className="grid grid-cols-3 gap-2">
                  <Link
                    href="/products?division=lab-glassware"
                    className={`ib-diagram-node rounded-[10px] p-3 block ${
                      activeStage === "source" ? "is-active" : ""
                    }`}
                  >
                    <div className="font-mono text-[11px] text-[#8396ad] tabular-nums">
                      01
                    </div>
                    <div className="text-xs font-medium text-[#f4f6f9] mt-0.5 truncate">
                      {lang === "bn" ? "ল্যাব" : "Lab"}
                    </div>
                  </Link>
                  <Link
                    href="/products?division=ppe-products"
                    className={`ib-diagram-node rounded-[10px] p-3 block ${
                      activeStage === "source" ? "is-active" : ""
                    }`}
                  >
                    <div className="font-mono text-[11px] text-[#8396ad] tabular-nums">
                      02
                    </div>
                    <div className="text-xs font-medium text-[#f4f6f9] mt-0.5 truncate">
                      {lang === "bn" ? "পিপিই" : "PPE"}
                    </div>
                  </Link>
                  <Link
                    href="/institutional-supply"
                    className={`ib-diagram-node rounded-[10px] p-3 block ${
                      activeStage === "source" ? "is-active" : ""
                    }`}
                  >
                    <div className="font-mono text-[11px] text-[#8396ad] tabular-nums">
                      03
                    </div>
                    <div className="text-xs font-medium text-[#f4f6f9] mt-0.5 truncate">
                      {lang === "bn" ? "হাসপাতাল" : "Hospital"}
                    </div>
                  </Link>
                </div>

                <div className="ib-flow-line" />

                <div
                  className={`ib-diagram-node rounded-[10px] p-3 mt-3 text-center ${
                    activeStage === "verify" ? "is-active" : ""
                  }`}
                >
                  <div className="text-xs font-medium text-[#f4f6f9]">
                    {lang === "bn"
                      ? "মাল্টি-ব্র্যান্ড ইনডেন্টিং ও স্যাম্পল যাচাই"
                      : "Multi-brand indenting and physical sample verification"}
                  </div>
                  <div className="font-mono text-[11px] text-[#8396ad] mt-0.5">
                    CE · EN ISO 20345 · Class A · FDA
                  </div>
                </div>

                <div className="ib-flow-stem" />

                <div
                  className={`ib-diagram-node rounded-[10px] p-3.5 flex items-center justify-between gap-3 ${
                    activeStage === "deliver" ? "is-active" : ""
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-[#f4f6f9] truncate">
                      {lang === "bn"
                        ? "প্রাতিষ্ঠানিক ডেলিভারি ও পাইকারি দরপত্র (PI)"
                        : "Institutional fulfillment and wholesale PI"}
                    </div>
                    <div className="text-[11px] text-[#9aa8ba] truncate">
                      {lang === "bn"
                        ? "সরাসরি তত্ত্বাবধান: ইফাজ আলম (বিজনেস ম্যানেজার)"
                        : "Supervised by Efaz Alam · Business Manager"}
                    </div>
                  </div>
                  <Link
                    href="/institutional-supply"
                    className="text-xs font-medium text-[#fdfbf7] hover:underline inline-flex items-center gap-1 shrink-0"
                  >
                    <span>{lang === "bn" ? "টেন্ডার" : "Tenders"}</span>
                    <ArrowRight className="w-3.5 h-3.5 stroke-[1.5]" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Spec Strip */}
      <section className="border-b border-[rgba(20,33,46,0.08)] bg-[#fdfbf7]">
        <div className="w-[min(1160px,calc(100%-32px))] sm:w-[min(1160px,calc(100%-64px))] mx-auto py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#4e5864]">
          <span>
            {lang === "bn"
              ? "সোর্সিং · স্যাম্পল যাচাই · প্রাতিষ্ঠানিক ডেলিভারি"
              : "Source · Verify · Deliver"}
          </span>
          <span className="font-mono tabular-nums text-[#14212e]">
            {lang === "bn"
              ? "৬ বিভাগ · ২০+ ব্র্যান্ড · সারা বাংলাদেশ"
              : "06 Divisions · 20+ Brands · Nationwide BD"}
          </span>
        </div>
      </section>

      {/* =========================================================
          2. SIX SPECIALIZED SUPPLY DIVISIONS
         ========================================================= */}
      <section
        id="divisions"
        className="py-20 w-[min(1160px,calc(100%-32px))] sm:w-[min(1160px,calc(100%-64px))] mx-auto"
      >
        <div className="max-w-2xl mb-10">
          <div className="ib-eyebrow mb-2">
            {lang === "bn" ? "পণ্য বিভাগসমূহ" : "Supply divisions"}
          </div>
          <h2 className="font-[family-name:var(--font-bricolage)] font-medium text-[clamp(28px,3.6vw,42px)] tracking-[-0.02em] text-[#14212e] mb-3">
            {lang === "bn"
              ? "ছয়টি বিশেষায়িত সরবরাহ বিভাগ"
              : "Six specialized supply divisions"}
          </h2>
          <p className="text-base text-[#4e5864] leading-relaxed">
            {lang === "bn"
              ? "যেকোনো বিভাগে ক্লিক করে সাব-ক্যাটাগরি ও টেকনিক্যাল স্পেসিফিকেশন দেখুন এবং হোয়াটসঅ্যাপে পাইকারি দর জানুন।"
              : "Select a division to filter subcategories, inspect technical specifications, and request volume-based wholesale pricing."}
          </p>
        </div>

        <DivisionGrid />
      </section>

      {/* =========================================================
          3. INSTITUTIONAL INDENTING SPLIT + FEATURED STOCK
         ========================================================= */}
      <section
        id="catalogue"
        className="py-20 border-t border-[rgba(20,33,46,0.08)] w-[min(1160px,calc(100%-32px))] sm:w-[min(1160px,calc(100%-64px))] mx-auto"
      >
        {/* Asymmetric 2-Column Split Panel (outer 20px, p-2 -> inner 12px) */}
        <div className="ib-surface-card rounded-[20px] p-2 grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-2 mb-16">
          <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="ib-eyebrow mb-2">
                {lang === "bn" ? "প্রাতিষ্ঠানিক ডেস্ক" : "Institutional desk"}
              </div>
              <h2 className="font-[family-name:var(--font-bricolage)] font-medium text-[clamp(26px,3vw,36px)] tracking-[-0.02em] text-[#14212e] leading-[1.1] mb-3">
                {lang === "bn"
                  ? "তালিকাভুক্ত টেন্ডার এবং কাস্টম ব্র্যান্ড সোর্সিং"
                  : "Enlisted tender supply across unlisted brands"}
              </h2>
              <p className="text-sm sm:text-base text-[#4e5864] leading-relaxed mb-5">
                {lang === "bn"
                  ? "ওয়েবসাইটে প্রদর্শিত মডেলের বাইরেও আমরা হাসপাতাল বেড, ক্লিনিক্যাল ফার্নিচার, ২০+ ব্র্যান্ডের সেফটি সুজ এবং বোরোসিলিকেট গ্লাসওয়্যার আপনার BOQ অনুযায়ী সরবরাহ করি।"
                  : "Beyond our displayed catalog models, our importer network sources 20+ additional footwear brands, hospital patient beds, and analytical glassware directly to your BOQ."}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {[
                  "Schott Duran",
                  "BKMAM · DLAB",
                  "20+ Footwear Brands",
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
              <Link href="/products" className="ib-btn ib-btn-navy">
                <span className="tabular-nums">
                  {lang === "bn"
                    ? `সম্পূর্ণ ক্যাটালগ (${products.length}+)`
                    : `Browse all ${products.length}+ items`}
                </span>
                <ArrowRight className="w-4 h-4 stroke-[1.5]" />
              </Link>
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="ib-btn ib-btn-secondary"
              >
                <span>
                  {lang === "bn" ? "কোটেশন লিস্ট" : "Open quote list"}
                </span>
              </button>
            </div>
          </div>

          <div className="ib-panel-tinted rounded-[12px] p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="bg-[#fdfbf7] rounded-[10px] p-5 border border-[rgba(20,33,46,0.08)]">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div>
                  <div className="text-xs font-medium text-[#1f5594]">
                    {lang === "bn"
                      ? "টেন্ডার ব্রিফিং"
                      : "Tender briefing"}
                  </div>
                  <h3 className="font-[family-name:var(--font-bricolage)] font-medium text-lg text-[#14212e]">
                    {lang === "bn"
                      ? "প্রাতিষ্ঠানিক প্রকিউরমেন্ট প্রবাহ"
                      : "Institutional quotation workflow"}
                  </h3>
                </div>
                <span className="font-mono text-xs text-[#687380]">
                  B2B · PI
                </span>
              </div>

              <div className="divide-y divide-[rgba(20,33,46,0.08)]">
                {briefingRows.map((row) => (
                  <div
                    key={row.label}
                    className="py-3 grid grid-cols-1 sm:grid-cols-[108px_1fr] gap-1 sm:gap-4 text-sm"
                  >
                    <span className="font-medium text-[#14212e]">
                      {row.label}
                    </span>
                    <span className="text-[#4e5864]">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Featured Wholesale Stock */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="ib-eyebrow mb-1">
              {lang === "bn" ? "নির্বাচিত স্টক" : "Featured stock"}
            </div>
            <h3 className="font-[family-name:var(--font-bricolage)] font-medium text-2xl sm:text-3xl tracking-[-0.02em] text-[#14212e]">
              {lang === "bn"
                ? "জনপ্রিয় পাইকারি ও টেকনিক্যাল সাপ্লাই"
                : "Popular technical and safety supplies"}
            </h3>
          </div>
          <Link
            href="/products"
            className="text-sm font-medium text-[#1f5594] hover:text-[#101d30] inline-flex items-center gap-1.5 transition-colors"
          >
            <span>
              {lang === "bn" ? "সব পণ্য দেখুন" : "View full catalogue"}
            </span>
            <ArrowRight className="w-4 h-4 stroke-[1.5]" />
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
          4. PROCUREMENT APPROACH (4-Column Row)
         ========================================================= */}
      <section className="py-20 border-t border-[rgba(20,33,46,0.08)] w-[min(1160px,calc(100%-32px))] sm:w-[min(1160px,calc(100%-64px))] mx-auto">
        <div className="max-w-2xl mb-10">
          <div className="ib-eyebrow mb-2">
            {lang === "bn" ? "আমাদের কর্মপদ্ধতি" : "Our approach"}
          </div>
          <h2 className="font-[family-name:var(--font-bricolage)] font-medium text-[clamp(28px,3.6vw,42px)] tracking-[-0.02em] text-[#14212e]">
            {lang === "bn"
              ? "BOQ থেকে সাইট ডেলিভারি পর্যন্ত স্বচ্ছ প্রক্রিয়া"
              : "Structured procurement from BOQ to site"}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {approachSteps.map((step) => (
            <div
              key={step.num}
              className="ib-surface-card rounded-[16px] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="font-mono text-xs tabular-nums text-[#1f5594] mb-3">
                  {step.num}
                </div>
                <h3 className="font-[family-name:var(--font-bricolage)] font-medium text-xl text-[#14212e] mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-[#4e5864] leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================
          5. SECTORS SERVED (Tinted Warm-Paper Split Panel)
         ========================================================= */}
      <section className="py-12 w-[min(1160px,calc(100%-32px))] sm:w-[min(1160px,calc(100%-64px))] mx-auto">
        <div className="ib-panel-tinted rounded-[20px] p-6 sm:p-12 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div className="space-y-4">
            <div className="ib-eyebrow">
              {lang === "bn" ? "প্রাতিষ্ঠানিক খাতসমূহ" : "Institutional sectors"}
            </div>
            <h2 className="font-[family-name:var(--font-bricolage)] font-medium text-[clamp(28px,3.6vw,42px)] tracking-[-0.02em] text-[#14212e] leading-[1.08]">
              {lang === "bn"
                ? "গুরুত্বপূর্ণ খাতজুড়ে নির্ভরযোগ্য সরবরাহ"
                : "Reliable supply across critical sectors"}
            </h2>
            <p className="text-base text-[#4e5864] leading-relaxed">
              {lang === "bn"
                ? "সরকারি ও বেসরকারি হাসপাতাল, ফার্মাসিউটিক্যালস এবং শিল্পকারখানায় তালিকাভুক্ত ভেন্ডর হিসেবে আমরা নিয়মিত সরবরাহ করে আসছি।"
                : "We operate as an enlisted vendor for hospitals, diagnostic centers, pharmaceutical labs, and industrial facilities across Bangladesh."}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/institutional-supply" className="ib-btn ib-btn-navy">
                <span>
                  {lang === "bn"
                    ? "টেন্ডার ও এনলিস্টমেন্ট"
                    : "Tender enlistment"}
                </span>
                <ArrowRight className="w-4 h-4 stroke-[1.5]" />
              </Link>
              <Link href="/catalog-print" className="ib-btn ib-btn-light border border-[rgba(20,33,46,0.1)]">
                <FileDown className="w-4 h-4 stroke-[1.5] text-[#4e5864]" />
                <span>
                  {lang === "bn" ? "কোম্পানি প্রোফাইল PDF" : "Company profile PDF"}
                </span>
              </Link>
            </div>
          </div>

          <div className="divide-y divide-[rgba(20,33,46,0.1)] border-t border-b border-[rgba(20,33,46,0.1)]">
            {sectors.map((sec) => (
              <div key={sec.title} className="py-4">
                <h3 className="font-[family-name:var(--font-bricolage)] font-medium text-lg text-[#14212e] mb-1">
                  {sec.title}
                </h3>
                <p className="text-sm text-[#4e5864] leading-relaxed">
                  {sec.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          6. MIRPUR OFFICE & DIRECT INSTITUTIONAL DESK
         ========================================================= */}
      <section className="py-20 w-[min(1160px,calc(100%-32px))] sm:w-[min(1160px,calc(100%-64px))] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div className="space-y-5">
            <div className="ib-eyebrow">
              {lang === "bn" ? "আমাদের অফিস ও তত্ত্বাবধান" : "Mirpur office"}
            </div>
            <h2 className="font-[family-name:var(--font-bricolage)] font-medium text-[clamp(28px,3.6vw,42px)] tracking-[-0.02em] text-[#14212e] leading-[1.08]">
              {lang === "bn"
                ? "সরাসরি সোর্সিং, যাচাইকৃত মান ও ব্যক্তিগত তত্ত্বাবধান"
                : "Direct sourcing, verified standards and human accountability"}
            </h2>
            <p className="text-base text-[#4e5864] leading-relaxed">
              {lang === "bn"
                ? "বড় পাইকারি অর্ডার বা টেন্ডারের আগে পণ্যের গুণমান ও স্যাম্পল সরাসরি দেখে নিতে আমাদের পূর্ব শেওড়াপাড়া, মিরপুর অফিসে আপনাকে স্বাগতম।"
                : "Institutional buyers and procurement officers are welcome to inspect physical product samples and certifications at our East Shewrapara, Mirpur office."}
            </p>

            <div className="ib-surface-card rounded-[16px] p-2 overflow-hidden">
              <div className="rounded-[10px] overflow-hidden h-56 sm:h-64 bg-[#efeae0]">
                <iframe
                  title="M/S Eshayat Enterprise Mirpur Dhaka Map"
                  loading="lazy"
                  src="https://www.google.com/maps?q=East+Shewrapara,+Mirpur,+Dhaka+1216,+Bangladesh&output=embed"
                  className="w-full h-full border-0"
                />
              </div>
              <div className="px-3 py-2.5 flex items-center justify-between gap-2 text-xs">
                <span className="text-[#4e5864] truncate">
                  {t(COMPANY_INFO.address)}
                </span>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=East+Shewrapara+Mirpur+Dhaka+1216"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#1f5594] hover:text-[#101d30] inline-flex items-center gap-1 shrink-0"
                >
                  <span>{lang === "bn" ? "ম্যাপ" : "Directions"}</span>
                  <ExternalLink className="w-3.5 h-3.5 stroke-[1.5]" />
                </a>
              </div>
            </div>
          </div>

          <div className="ib-surface-card rounded-[16px] p-6 sm:p-8 divide-y divide-[rgba(20,33,46,0.08)]">
            <div className="pb-5 flex items-center gap-3">
              <div className="w-12 h-12 rounded-[10px] bg-white border border-[rgba(20,33,46,0.08)] p-1.5 flex items-center justify-center shrink-0">
                <img
                  src="/images/brand/emblem.png"
                  alt="M/S Eshayat Enterprise"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <div className="text-xs font-medium text-[#1f5594]">
                  {lang === "bn"
                    ? "সরাসরি প্রাতিষ্ঠানিক ডেস্ক"
                    : "Direct institutional desk"}
                </div>
                <div className="font-[family-name:var(--font-bricolage)] font-medium text-xl text-[#14212e]">
                  {t(COMPANY_INFO.managerName)}
                </div>
                <div className="text-xs text-[#687380]">
                  {t(COMPANY_INFO.managerRole)} · {t(COMPANY_INFO.name)}
                </div>
              </div>
            </div>

            <div className="py-5 flex items-center justify-between gap-4">
              <div>
                <div className="text-xs text-[#687380]">
                  {lang === "bn"
                    ? "বিজনেস ম্যানেজার (সরাসরি কল)"
                    : "Business manager (direct line)"}
                </div>
                <div className="font-mono text-lg font-medium tabular-nums text-[#14212e] mt-0.5">
                  {COMPANY_INFO.phoneSales}
                </div>
              </div>
              <a
                href={`tel:${COMPANY_INFO.phoneSalesRaw}`}
                onClick={() =>
                  trackEvent({ type: "call_click", phoneLine: "01309-816266" })
                }
                className="ib-btn ib-btn-secondary h-9 px-4 text-xs"
              >
                <PhoneCall className="w-4 h-4 stroke-[1.5]" />
                <span>{lang === "bn" ? "কল করুন" : "Call"}</span>
              </a>
            </div>

            <div className="py-5 flex items-center justify-between gap-4">
              <div>
                <div className="text-xs text-[#687380]">
                  {lang === "bn"
                    ? "অফিস ও হোয়াটসঅ্যাপ লাইন"
                    : "Primary office and WhatsApp"}
                </div>
                <div className="font-mono text-lg font-medium tabular-nums text-[#14212e] mt-0.5">
                  {COMPANY_INFO.phonePrimary}
                </div>
              </div>
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent({ type: "whatsapp_click" })}
                className="ib-btn ib-btn-navy h-9 px-4 text-xs"
              >
                <MessageCircle className="w-4 h-4 stroke-[1.5]" />
                <span>WhatsApp</span>
              </a>
            </div>

            <div className="py-5">
              <div className="text-xs text-[#687380] mb-1">
                {lang === "bn"
                  ? "টেন্ডার ও কোটেশন ইমেইল"
                  : "Official tender email"}
              </div>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="inline-flex items-center gap-2 font-medium text-sm text-[#14212e] hover:text-[#1f5594] transition-colors break-all"
              >
                <Mail className="w-4 h-4 stroke-[1.5] text-[#687380] shrink-0" />
                <span>{COMPANY_INFO.email}</span>
              </a>
            </div>

            <div className="pt-5">
              <div className="text-xs text-[#687380] mb-1">
                {lang === "bn" ? "নিবন্ধিত অফিস" : "Registered office"}
              </div>
              <div className="flex items-start gap-2 text-sm text-[#4e5864]">
                <MapPin className="w-4 h-4 stroke-[1.5] text-[#687380] shrink-0 mt-0.5" />
                <span>{t(COMPANY_INFO.address)}</span>
              </div>
            </div>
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
