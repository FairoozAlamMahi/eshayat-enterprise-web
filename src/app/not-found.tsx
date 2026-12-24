"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { CategoryTiles } from "@/components/layout/CategoryTiles";
import { PageHeader } from "@/components/ui/PageHeader";

export default function NotFound() {
  const { t } = useLanguage();
  return (
    <>
      <PageHeader title={t({ en: "This page does not exist", bn: "এই পেজটি নেই" })}>
        <p className="mt-4 max-w-[520px] text-[17px]">
          {t({
            en: "The link may be old or mistyped. Search above, pick a category below, or go to all products.",
            bn: "লিংকটি পুরোনো বা ভুল হতে পারে। উপরে সার্চ করুন, নিচে একটি বিভাগ বেছে নিন বা সকল পণ্যে যান।",
          })}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-[10px]">
          <Link href="/products" className="btn btn-lime">
            {t({ en: "All products", bn: "সকল পণ্য" })}
          </Link>
          <Link href="/" className="btn btn-ghost">
            {t({ en: "Home page", bn: "হোম পেজ" })}
          </Link>
        </div>
      </PageHeader>
      <CategoryTiles />
    </>
  );
}
