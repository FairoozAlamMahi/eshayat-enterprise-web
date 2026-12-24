"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { CatalogueParams } from "@/components/layout/CatalogueParams";
import { CategoryRail } from "@/components/layout/CategoryRail";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileTabBar } from "@/components/layout/MobileTabBar";
import { CallPickerModal } from "@/components/rfq/CallPickerModal";
import { RfqDrawer } from "@/components/rfq/RfqDrawer";
import { QuoteToast } from "@/components/rfq/QuoteToast";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { lang, t } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // The admin panel has its own header and does not need the storefront frame.
  if (pathname.startsWith("/admin")) return <main className="grid min-h-dvh [&>*]:min-w-0">{children}</main>;

  return (
    <div className="shell pb-[62px] lg:pb-0 lg:pl-[60px]">
      <a
        href="#content"
        className="btn btn-brand sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[80]"
      >
        {t({ en: "Skip to content", bn: "মূল অংশে যান" })}
      </a>
      <CategoryRail />
      <CatalogueParams>
        <Header />
      </CatalogueParams>
      <main id="content" className="min-h-[60vh]">
        {children}
      </main>
      <Footer />
      <MobileTabBar />
      <CallPickerModal />
      <RfqDrawer />
      <QuoteToast />
    </div>
  );
}
