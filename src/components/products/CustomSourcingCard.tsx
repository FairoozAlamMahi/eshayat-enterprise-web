"use client";

import React from "react";
import { MessageCircle, ClipboardList, PhoneCall } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useRfqBasket } from "@/context/RfqBasketContext";
import { UI_TEXT } from "@/data/translations";
import { getCustomSourcingWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/trackClient";

export function CustomSourcingCard({
  divisionName,
  sourcingNote,
}: {
  divisionName: string;
  sourcingNote?: string;
}) {
  const { lang, t } = useLanguage();
  const { setIsOpen, setIsCallModalOpen } = useRfqBasket();

  const whatsappUrl = getCustomSourcingWhatsAppUrl(divisionName, lang);

  return (
    <div className="ib-panel-tinted rounded-[16px] p-6 flex flex-col justify-between text-[#14212e]">
      <div>
        <span className="ib-eyebrow block mb-2">
          {t(UI_TEXT.sourcingCard.badge)}
        </span>

        <h3 className="font-[family-name:var(--font-bricolage)] font-medium text-xl text-[#14212e] leading-[1.2] mb-3">
          {t(UI_TEXT.sourcingCard.title)}
        </h3>

        <p className="text-sm text-[#4e5864] leading-relaxed mb-5">
          {sourcingNote || t(UI_TEXT.sourcingCard.desc)}
        </p>

        <div className="border-t border-[rgba(20,33,46,0.09)] divide-y divide-[rgba(20,33,46,0.09)] text-xs text-[#4e5864] mb-6">
          <div className="py-2.5 text-[#14212e] font-medium">
            {lang === "bn"
              ? "হাসপাতাল ও ফ্যাক্টরি এনলিস্টমেন্ট সাপ্লাই"
              : "Enlisted hospital and factory sourcing"}
          </div>
          <div className="py-2.5">
            {lang === "bn"
              ? "২০+ অতিরিক্ত ব্র্যান্ডের সেফটি সুজ, ল্যাব গ্লাসওয়্যার ও মেডিকেল ফার্নিচার"
              : "20+ additional shoe brands, lab models and hospital beds"}
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent({ type: "whatsapp_click" })}
          className="ib-btn ib-btn-navy w-full h-10 text-xs"
        >
          <MessageCircle className="w-4 h-4 stroke-[1.5]" />
          <span>{t(UI_TEXT.sourcingCard.ctaWhatsapp)}</span>
        </a>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="ib-btn ib-btn-light h-9 px-3 text-xs border border-[rgba(20,33,46,0.1)]"
          >
            <ClipboardList className="w-4 h-4 stroke-[1.5] text-[#4e5864]" />
            <span>{t(UI_TEXT.sourcingCard.ctaRfq)}</span>
          </button>
          <button
            type="button"
            onClick={() => setIsCallModalOpen(true)}
            className="ib-btn ib-btn-light h-9 px-3 text-xs border border-[rgba(20,33,46,0.1)]"
          >
            <PhoneCall className="w-4 h-4 stroke-[1.5] text-[#4e5864]" />
            <span>{lang === "bn" ? "সরাসরি কল" : "Call desk"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
