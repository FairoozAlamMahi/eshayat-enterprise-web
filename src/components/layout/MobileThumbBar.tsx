"use client";

import React from "react";
import { PhoneCall, MessageCircle, ClipboardList } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useRfqBasket } from "@/context/RfqBasketContext";
import { COMPANY_INFO } from "@/data/translations";
import { trackEvent } from "@/lib/trackClient";

export function MobileThumbBar() {
  const { lang } = useLanguage();
  const { items, setIsOpen, setIsCallModalOpen } = useRfqBasket();

  const whatsappUrl = `https://wa.me/${
    COMPANY_INFO.whatsappNumber
  }?text=${encodeURIComponent(
    lang === "bn"
      ? "আসসালামু আলাইকুম এম/এস এশায়াত এন্টারপ্রাইজ, আমি আপনাদের ওয়েবসাইট থেকে পাইকারি পণ্য ও দরদাম সম্পর্কে জানতে চাচ্ছি।"
      : "Hello M/S Eshayat Enterprise, I am visiting your website and would like to inquire about wholesale supply."
  )}`;

  return (
    <div className="md:hidden fixed bottom-3 left-3 right-3 z-40 print:hidden">
      <div className="ib-nav-pill on-light mx-auto max-w-md p-1.5 grid grid-cols-3 gap-1.5">
        <button
          type="button"
          onClick={() => setIsCallModalOpen(true)}
          className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-[12px] bg-[#101d30] text-white font-semibold text-xs transition-transform active:scale-95 cursor-pointer"
        >
          <PhoneCall className="w-3.5 h-3.5 text-[#77b6f0] shrink-0" />
          <span className="truncate">
            {lang === "bn" ? "কল করুন" : "Call"}
          </span>
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent({ type: "whatsapp_click" })}
          className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-[12px] bg-[#2462a9] text-white font-semibold text-xs transition-transform active:scale-95"
        >
          <MessageCircle className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">
            {lang === "bn" ? "হোয়াটসঅ্যাপ" : "WhatsApp"}
          </span>
        </a>

        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="relative flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-[12px] bg-[#e7eef7] text-[#101d30] border border-[#deded8] font-semibold text-xs transition-transform active:scale-95 cursor-pointer"
        >
          <ClipboardList className="w-3.5 h-3.5 text-[#2462a9] shrink-0" />
          <span className="truncate">
            {lang === "bn" ? "কোটেশন" : "Quote"}
          </span>
          {items.length > 0 && (
            <span className="bg-[#2462a9] text-white font-bold text-[10px] px-1.5 py-0.5 rounded-full leading-none">
              {items.length}
            </span>
          )}
        </button>
      </div>
    </div>
  );
}
