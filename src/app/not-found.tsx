"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { CategoryStrip } from "@/components/home/HomeSections";

export default function NotFound() {
  const { t } = useLanguage();
  return (
    <div className="wrap pt-[10px]">
      <div className="card px-6 py-16 text-center">
        <h1 className="text-[28px] font-medium text-ink">
          {t({ en: "This page does not exist", bn: "এই পেজটি নেই" })}
        </h1>
        <p className="mx-auto mt-3 max-w-[440px]">
          {t({
            en: "The link may be old or mistyped. Search above, pick a category, or go back to all products.",
            bn: "লিংকটি পুরোনো বা ভুল হতে পারে। উপরে সার্চ করুন, একটি বিভাগ বেছে নিন বা সকল পণ্যে ফিরে যান।",
          })}
        </p>
        <Link href="/products" className="btn btn-brand mt-6">
          {t({ en: "See all products", bn: "সকল পণ্য দেখুন" })}
        </Link>
      </div>
      <div className="mt-5">
        <CategoryStrip />
      </div>
    </div>
  );
}
