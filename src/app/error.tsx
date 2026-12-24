"use client";

import { useLanguage } from "@/context/LanguageContext";
import { COMPANY_INFO } from "@/data/translations";
import { CategoryTiles } from "@/components/layout/CategoryTiles";
import { PageHeader } from "@/components/ui/PageHeader";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const { t } = useLanguage();
  return (
    <>
      <PageHeader title={t({ en: "This page did not load", bn: "পেজটি লোড হয়নি" })}>
        <p className="mt-4 max-w-[520px] text-[17px]">
          {t({
            en: "Please try again. If it keeps happening, message us on WhatsApp and we will help you there.",
            bn: "আবার চেষ্টা করুন। সমস্যা থাকলে হোয়াটসঅ্যাপে মেসেজ দিন, আমরা সেখানেই সাহায্য করব।",
          })}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-[10px]">
          <button type="button" onClick={reset} className="btn btn-lime">
            {t({ en: "Try again", bn: "আবার চেষ্টা করুন" })}
          </button>
          <a
            href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
          >
            <WhatsAppIcon className="size-4" />
            WhatsApp
          </a>
        </div>
      </PageHeader>
      <CategoryTiles />
    </>
  );
}
