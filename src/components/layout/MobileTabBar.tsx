"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ClipboardList, House, LayoutGrid, Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useRfqBasket } from "@/context/RfqBasketContext";
import { COMPANY_INFO } from "@/data/translations";
import { trackEvent } from "@/lib/trackClient";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function MobileTabBar() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const { items, setIsOpen, setIsCallModalOpen } = useRfqBasket();
  const tab =
    "relative flex flex-1 flex-col items-center justify-center gap-[3px] text-[12px] font-semibold text-ink aria-[current]:text-brand";
  const icon = "size-[21px]";

  return (
    <nav
      aria-label={t({ en: "Shortcuts", bn: "শর্টকাট" })}
      className="no-print fixed inset-x-0 bottom-0 z-40 flex h-[calc(60px+env(safe-area-inset-bottom))] border-t border-line bg-white pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <Link href="/" className={tab} aria-current={pathname === "/" ? "page" : undefined}>
        <House className={icon} strokeWidth={1.7} />
        {t({ en: "Home", bn: "হোম" })}
      </Link>
      <Link
        href="/products"
        className={tab}
        aria-current={pathname.startsWith("/products") ? "page" : undefined}
      >
        <LayoutGrid className={icon} strokeWidth={1.7} />
        {t({ en: "Products", bn: "পণ্য" })}
      </Link>
      <button type="button" onClick={() => setIsOpen(true)} className={tab}>
        <span className="relative">
          <ClipboardList className={icon} strokeWidth={1.7} />
          <span className="absolute -right-[13px] -top-[7px] grid h-[17px] min-w-[17px] place-items-center rounded-full bg-brand px-1 text-[10px] text-white">
            {items.length}
          </span>
        </span>
        {t({ en: "Quote list", bn: "লিস্ট" })}
      </button>
      <button type="button" onClick={() => setIsCallModalOpen(true)} className={tab}>
        <Phone className={icon} strokeWidth={1.7} />
        {t({ en: "Call", bn: "কল" })}
      </button>
      <a
        href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent({ type: "whatsapp_click" })}
        className={`${tab} text-leaf`}
      >
        <WhatsAppIcon className={icon} />
        WhatsApp
      </a>
    </nav>
  );
}
