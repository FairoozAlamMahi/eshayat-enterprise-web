"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, LayoutGrid, Menu, Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useRfqBasket } from "@/context/RfqBasketContext";
import { COMPANY_INFO } from "@/data/translations";
import { trackEvent } from "@/lib/trackClient";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function MobileTabBar({ onMenu }: { onMenu: () => void }) {
  const { t } = useLanguage();
  const pathname = usePathname();
  const { setIsCallModalOpen } = useRfqBasket();
  const tab =
    "flex flex-1 flex-col items-center justify-end gap-[3px] pb-[9px] text-[12px] font-semibold text-ink aria-[current]:text-brand";
  const icon = "size-[22px]";

  return (
    <nav
      aria-label={t({ en: "Shortcuts", bn: "শর্টকাট" })}
      className="no-print fixed inset-x-0 bottom-0 z-40 flex h-[calc(62px+env(safe-area-inset-bottom))] bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_0_8px_rgb(30_45_10/0.22)] lg:hidden"
    >
      <Link href="/" className={tab} aria-current={pathname === "/" ? "page" : undefined}>
        <House className={icon} strokeWidth={1.6} />
        {t({ en: "Home", bn: "হোম" })}
      </Link>
      <button type="button" onClick={onMenu} className={tab}>
        <Menu className={icon} strokeWidth={1.6} />
        {t({ en: "Categories", bn: "বিভাগ" })}
      </button>
      <Link
        href="/products"
        className={`${tab} font-bold uppercase`}
        aria-current={pathname.startsWith("/products") ? "page" : undefined}
      >
        <span className="-mt-[18px] mb-[-1px] grid size-[46px] place-items-center rounded-full border-[3px] border-white bg-lime text-ink shadow-[0_0_6px_rgb(30_45_10/0.3)]">
          <LayoutGrid className="size-5" strokeWidth={1.8} />
        </span>
        {t({ en: "Products", bn: "পণ্য" })}
      </Link>
      <button type="button" onClick={() => setIsCallModalOpen(true)} className={tab}>
        <Phone className={icon} strokeWidth={1.6} />
        {t({ en: "Call", bn: "কল" })}
      </button>
      <a
        href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent({ type: "whatsapp_click" })}
        className={tab}
      >
        <WhatsAppIcon className={`${icon} text-leaf`} />
        WhatsApp
      </a>
    </nav>
  );
}
