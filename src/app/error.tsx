"use client";

import { useLanguage } from "@/context/LanguageContext";
import { COMPANY_INFO } from "@/data/translations";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const { t } = useLanguage();
  return (
    <div className="wrap pt-[10px]">
      <div className="card px-6 py-16 text-center">
        <h1 className="text-[28px] font-medium text-ink">
          {t({ en: "This page did not load", bn: "পেজটি লোড হয়নি" })}
        </h1>
        <p className="mx-auto mt-3 max-w-[440px]">
          {t({
            en: "Please try again. If it keeps happening, message us on WhatsApp and we will help you there.",
            bn: "আবার চেষ্টা করুন। সমস্যা থাকলে হোয়াটসঅ্যাপে মেসেজ দিন, আমরা সেখানেই সাহায্য করব।",
          })}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-[10px]">
          <button type="button" onClick={reset} className="btn btn-brand">
            {t({ en: "Try again", bn: "আবার চেষ্টা করুন" })}
          </button>
          <a
            href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-leaf"
          >
            <WhatsAppIcon className="size-4" />
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
