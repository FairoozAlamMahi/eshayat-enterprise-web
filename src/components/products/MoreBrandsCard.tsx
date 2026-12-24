"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { getCustomSourcingWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/trackClient";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

/** Closes a product grid: the item may exist, just not on the site. */
export function MoreBrandsCard({
  topic,
  title,
  text,
  image,
}: {
  topic: string;
  title: string;
  text: string;
  image?: string;
}) {
  const { t, lang } = useLanguage();
  return (
    <div className="flex h-full flex-col rounded-card bg-brand-tint p-[10px] pb-4 text-center sm:p-[15px] sm:pb-5">
      {image && (
        <span className="relative block aspect-[4/3] sm:aspect-[5/4]">
          <Image src={image} alt="" fill sizes="(min-width: 1024px) 24vw, 48vw" className="on-tint object-contain p-2" />
        </span>
      )}
      <div className="my-auto py-3">
        <h3 className="text-[15px] font-semibold text-ink sm:text-[17px]">{title}</h3>
        <p className="mx-auto mt-2 max-w-[260px] text-[13px] leading-[1.55] sm:text-[14px]">{text}</p>
      </div>
      <a
        href={getCustomSourcingWhatsAppUrl(topic, lang)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent({ type: "whatsapp_click" })}
        className="btn btn-leaf mx-auto max-sm:w-full"
      >
        <WhatsAppIcon className="size-4" />
        {t({ en: "Ask for a model", bn: "মডেল জানতে চান" })}
      </a>
    </div>
  );
}
