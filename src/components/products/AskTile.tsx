"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { getCustomSourcingWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/trackClient";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

/** Closes a product grid: the item may exist, just not on the site. */
export function AskTile({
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
    <div className="@container flex h-full min-w-0 flex-col justify-center bg-brand-tint p-4 sm:p-5">
      {image && (
        <span className="relative mb-3 block min-h-[90px] grow">
          <Image src={image} alt="" fill sizes="260px" className="on-tint object-contain" />
        </span>
      )}
      <h3 className="text-[16px] font-bold leading-[1.2] text-ink @min-[280px]:text-[25px]">{title}</h3>
      <p className="mt-1 max-w-[340px] text-[14px] leading-[1.5] @min-[280px]:mt-2 @min-[280px]:text-[16px]">{text}</p>
      <a
        href={getCustomSourcingWhatsAppUrl(topic, lang)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent({ type: "whatsapp_click" })}
        className="mt-1 inline-flex min-h-10 items-center gap-2 self-start text-[14px] font-semibold text-brand-dark hover:underline hover:underline-offset-3"
      >
        <WhatsAppIcon className="size-[18px] text-leaf" />
        {t({ en: "Ask for a model", bn: "মডেল জানতে চান" })}
      </a>
    </div>
  );
}
