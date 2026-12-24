"use client";

import { Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useRfqBasket } from "@/context/RfqBasketContext";
import { COMPANY_INFO } from "@/data/translations";
import { trackEvent } from "@/lib/trackClient";
import { Sheet } from "@/components/ui/Sheet";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function CallPickerModal() {
  const { t } = useLanguage();
  const { isCallModalOpen, setIsCallModalOpen } = useRfqBasket();
  const close = () => setIsCallModalOpen(false);

  const lines = [
    {
      number: "01862-679456" as const,
      raw: COMPANY_INFO.phonePrimaryRaw,
      who: t({ en: "Sales office", bn: "সেলস অফিস" }),
      about: t({ en: "Prices, stock and orders", bn: "দর, স্টক ও অর্ডার" }),
    },
    {
      number: "01309-816266" as const,
      raw: COMPANY_INFO.phoneSalesRaw,
      who: `${t(COMPANY_INFO.managerName)}, ${t(COMPANY_INFO.managerRole)}`,
      about: t({ en: "Tenders and bulk supply", bn: "টেন্ডার ও বাল্ক সরবরাহ" }),
    },
  ];

  const greeting = t({
    en: "Hello M/S Eshayat Enterprise, I would like to discuss a wholesale inquiry.",
    bn: "আসসালামু আলাইকুম এম/এস এশায়াত এন্টারপ্রাইজ, আমি পাইকারি পণ্য ও কোটেশন সম্পর্কে কথা বলতে চাচ্ছি।",
  });

  return (
    <Sheet open={isCallModalOpen} onClose={close} side="center" title={t({ en: "Call us", bn: "কল করুন" })}>
      <div className="space-y-[10px] overflow-y-auto p-5">
        {lines.map((line) => (
          <a
            key={line.number}
            href={`tel:${line.raw}`}
            onClick={() => {
              trackEvent({ type: "call_click", phoneLine: line.number });
              close();
            }}
            className="group flex items-center gap-4 rounded-card border border-line p-4 hover:border-brand hover:bg-brand-wash"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand text-white">
              <Phone className="size-5" strokeWidth={1.8} />
            </span>
            <span className="min-w-0">
              <span className="block text-[14px]">{line.who}</span>
              <span className="block text-[20px] font-semibold leading-tight text-ink group-hover:text-brand">
                {line.number}
              </span>
              <span className="block text-[13px] text-quiet">{line.about}</span>
            </span>
          </a>
        ))}
        <a
          href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(greeting)}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => {
            trackEvent({ type: "whatsapp_click" });
            close();
          }}
          className="btn btn-leaf min-h-[46px] w-full text-[14px]"
        >
          <WhatsAppIcon className="size-[18px]" />
          {t({ en: "Message on WhatsApp", bn: "হোয়াটসঅ্যাপে মেসেজ দিন" })}
        </a>
        <p className="pt-1 text-center text-[13px] text-quiet">
          {t({ en: "Open Saturday to Thursday, 9 AM to 8 PM", bn: "শনি থেকে বৃহস্পতি, সকাল ৯টা – রাত ৮টা" })}
        </p>
      </div>
    </Sheet>
  );
}
