"use client";

import Link from "next/link";
import { Mail } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { COMPANY_INFO } from "@/data/translations";
import { trackEvent } from "@/lib/trackClient";
import { FacebookIcon, WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { LanguageButton } from "@/components/layout/Header";

export function TopStrip() {
  const { t } = useLanguage();
  const cell =
    "flex h-full items-center gap-[7px] border-l border-ink/25 px-[13px] font-nav text-[12px] uppercase text-ink hover:bg-lime";
  const social = "grid size-8 place-items-center rounded-full text-ink hover:bg-lime";

  return (
    <div className="bg-strip text-ink">
      <div className="wrap flex h-[42px] items-center justify-between gap-4">
        <Link href="/contact#quote" className="truncate text-[14px] font-semibold hover:underline sm:text-[16px]">
          <span className="sm:hidden">
            {t({ en: "Request a workplace quote", bn: "আপনার প্রতিষ্ঠানের জন্য কোটেশন নিন" })}
          </span>
          <span className="max-sm:hidden">
            {t({ en: "Request a quote for your company or workplace", bn: "আপনার প্রতিষ্ঠানের জন্য কোটেশন নিন" })}
          </span>
        </Link>
        <LanguageButton className="h-full shrink-0 px-2 text-[14px] font-bold lg:hidden" />
        <div className="hidden h-full shrink-0 items-center lg:flex">
          <a href={COMPANY_INFO.facebookUrl} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className={social}>
            <FacebookIcon className="size-[18px]" />
          </a>
          <a
            href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent({ type: "whatsapp_click" })}
            aria-label="WhatsApp"
            className={social}
          >
            <WhatsAppIcon className="size-[18px]" />
          </a>
          <Link href="/contact#quote" className={`${cell} ml-3`}>
            <Mail className="size-[15px]" strokeWidth={1.8} />
            {t({ en: "Get a quote", bn: "কোটেশন নিন" })}
          </Link>
          <Link href="/contact" className={cell}>
            {t({ en: "Contact us", bn: "যোগাযোগ" })}
          </Link>
          <Link href="/catalog-print" className={cell}>
            {t({ en: "Printable catalogue", bn: "প্রিন্ট ক্যাটালগ" })}
          </Link>
          <LanguageButton className={`${cell} border-r font-bold`} />
        </div>
      </div>
    </div>
  );
}
