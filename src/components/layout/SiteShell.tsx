"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { BackToTop } from "@/components/layout/BackToTop";
import { CatalogueParams } from "@/components/layout/CatalogueParams";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { MobileTabBar } from "@/components/layout/MobileTabBar";
import { CallPickerModal } from "@/components/rfq/CallPickerModal";
import { RfqDrawer } from "@/components/rfq/RfqDrawer";
import { QuoteToast } from "@/components/rfq/QuoteToast";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { lang, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const openMenu = () => setMenuOpen(true);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // The admin panel has its own header and does not need the storefront frame.
  if (pathname.startsWith("/admin")) return <main className="grid min-h-dvh [&>*]:min-w-0">{children}</main>;

  return (
    <div className="pb-[calc(62px+env(safe-area-inset-bottom))] lg:pb-0 print:pb-0">
      <a
        href="#content"
        className="btn btn-lime sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[80]"
      >
        {t({ en: "Skip to content", bn: "মূল অংশে যান" })}
      </a>
      <CatalogueParams>
        <Header onMenu={openMenu} />
      </CatalogueParams>
      <main id="content" className="min-h-[60vh]">
        {children}
      </main>
      <Footer />
      <BackToTop />
      <MobileTabBar onMenu={openMenu} />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <CallPickerModal />
      <RfqDrawer />
      <QuoteToast />
    </div>
  );
}
