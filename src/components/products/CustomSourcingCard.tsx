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
    <div className="ib-glass-panel-blue rounded-[18px] p-6 flex flex-col justify-between text-[#14212e]">
      <div>
        <span className="ib-eyebrow block mb-2">
          {t(UI_TEXT.sourcingCard.badge)}
        </span>

        <h3 className="font-[family-name:var(--font-bricolage)] font-semibold text-[22px] text-[#101d30] leading-[1.15] tracking-[-0.035em] mb-3">
          {t(UI_TEXT.sourcingCard.title)}
        </h3>

        <p className="text-[13px] text-[#263d56] leading-relaxed mb-5">
          {sourcingNote || t(UI_TEXT.sourcingCard.desc)}
        </p>

        <div className="border-t border-[#365d85]/18 divide-y divide-[#365d85]/18 text-xs text-[#14212e] mb-6">
          <div className="py-2.5 font-medium">
            {lang === "bn"
              ? "হাসপাতাল ও ফ্যাক্টরি এনলিস্টমেন্ট সাপ্লাই"
              : "Enlisted hospital & factory sourcing"}
          </div>
          <div className="py-2.5 text-[#263d56]">
            {lang === "bn"
              ? "২০+ অতিরিক্ত ব্র্যান্ডের সেফটি সুজ, ল্যাব গ্লাসওয়্যার ও মেডিকেল ফার্নিচার"
              : "20+ additional shoe brands, lab models & hospital beds"}
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent({ type: "whatsapp_click" })}
          className="ib-btn ib-btn-navy w-full text-xs"
        >
          <MessageCircle className="w-4 h-4 text-[#77b6f0]" />
          <span>{t(UI_TEXT.sourcingCard.ctaWhatsapp)}</span>
        </a>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="ib-btn ib-btn-light text-xs px-3 min-h-[40px]"
          >
            <ClipboardList className="w-3.5 h-3.5 text-[#2462a9]" />
            <span>{t(UI_TEXT.sourcingCard.ctaRfq)}</span>
          </button>
          <button
            type="button"
            onClick={() => setIsCallModalOpen(true)}
            className="ib-btn ib-btn-light text-xs px-3 min-h-[40px]"
          >
            <PhoneCall className="w-3.5 h-3.5 text-[#2462a9]" />
            <span>{lang === "bn" ? "সরাসরি কল" : "Call desk"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
