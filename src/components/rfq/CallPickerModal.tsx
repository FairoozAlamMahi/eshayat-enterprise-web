"use client";

import React from "react";
import { PhoneCall, MessageCircle, X, UserCheck, Building2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useRfqBasket } from "@/context/RfqBasketContext";
import { COMPANY_INFO, UI_TEXT } from "@/data/translations";
import { trackEvent } from "@/lib/trackClient";

export function CallPickerModal() {
  const { lang, t } = useLanguage();
  const { isCallModalOpen, setIsCallModalOpen } = useRfqBasket();

  if (!isCallModalOpen) return null;

  const whatsappUrl = `https://wa.me/${
    COMPANY_INFO.whatsappNumber
  }?text=${encodeURIComponent(
    lang === "bn"
      ? "আসসালামু আলাইকুম এম/এস এশায়াত এন্টারপ্রাইজ, আমি পাইকারি পণ্য ও কোটেশন সম্পর্কে কথা বলতে চাচ্ছি।"
      : "Hello M/S Eshayat Enterprise, I would like to discuss a wholesale inquiry."
  )}`;

  return (
    <div className="fixed inset-0 z-50 bg-[#0b182b]/65 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#fffefd] rounded-[20px] max-w-md w-full border border-white/80 shadow-[0_24px_64px_rgba(11,24,43,0.35)] overflow-hidden">
        {/* Modal Header */}
        <div className="bg-[#101d30] text-white px-6 py-5 flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-lg tracking-[-0.03em]">
              {t(UI_TEXT.callModal.title)}
            </h3>
            <p className="text-xs text-[#b8c8dc] mt-0.5">
              {t(UI_TEXT.callModal.subtitle)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsCallModalOpen(false)}
            className="p-2 rounded-[10px] bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Phone Options */}
        <div className="p-6 space-y-3 bg-[#f7f4ee]">
          <a
            href={`tel:${COMPANY_INFO.phonePrimaryRaw}`}
            onClick={() => {
              trackEvent({ type: "call_click", phoneLine: "01862-679456" });
              setIsCallModalOpen(false);
            }}
            className="ib-surface-card flex items-center justify-between p-4 rounded-[16px] group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[12px] bg-[#101d30] text-white flex items-center justify-center shrink-0">
                <Building2 className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-medium text-[#59616a]">
                  {t(UI_TEXT.callModal.line1Label)}
                </div>
                <div className="text-base font-bold text-[#14212e] group-hover:text-[#2462a9]">
                  {COMPANY_INFO.phonePrimary}
                </div>
              </div>
            </div>
            <span className="px-3 py-1.5 rounded-[10px] bg-[#101d30] text-white text-xs font-semibold inline-flex items-center gap-1">
              <PhoneCall className="w-3.5 h-3.5" />
              {lang === "bn" ? "কল" : "Call"}
            </span>
          </a>

          <a
            href={`tel:${COMPANY_INFO.phoneSalesRaw}`}
            onClick={() => {
              trackEvent({ type: "call_click", phoneLine: "01309-816266" });
              setIsCallModalOpen(false);
            }}
            className="ib-surface-card flex items-center justify-between p-4 rounded-[16px] group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[12px] bg-[#2462a9] text-white flex items-center justify-center shrink-0">
                <UserCheck className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-medium text-[#59616a]">
                  {t(UI_TEXT.callModal.line2Label)}
                </div>
                <div className="text-base font-bold text-[#14212e] group-hover:text-[#2462a9]">
                  {COMPANY_INFO.phoneSales}
                </div>
              </div>
            </div>
            <span className="px-3 py-1.5 rounded-[10px] bg-[#2462a9] text-white text-xs font-semibold inline-flex items-center gap-1">
              <PhoneCall className="w-3.5 h-3.5" />
              {lang === "bn" ? "কল" : "Call"}
            </span>
          </a>

          <div className="pt-2 border-t border-[#deded8]">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackEvent({ type: "whatsapp_click" });
                setIsCallModalOpen(false);
              }}
              className="ib-btn ib-btn-secondary w-full text-sm"
            >
              <MessageCircle className="w-4 h-4 text-[#2462a9]" />
              <span>{t(UI_TEXT.callModal.whatsappInstead)}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
