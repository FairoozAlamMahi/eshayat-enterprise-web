"use client";

import { ChevronUp } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useScrolled } from "@/components/layout/useScrolled";

export function BackToTop() {
  const { t } = useLanguage();
  const shown = useScrolled(700);
  return (
    <button
      type="button"
      inert={!shown}
      onClick={() => window.scrollTo({ top: 0 })}
      aria-label={t({ en: "Back to top", bn: "উপরে যান" })}
      className={`no-print fixed bottom-[calc(78px+env(safe-area-inset-bottom))] right-3 z-30 grid size-12 place-items-center rounded-full bg-white text-ink shadow-[0_0_7px_rgb(30_45_10/0.28)] transition-opacity duration-200 hover:text-brand lg:bottom-5 lg:right-5 ${
        shown ? "opacity-100" : "opacity-0"
      }`}
    >
      <ChevronUp className="size-5" strokeWidth={1.8} />
    </button>
  );
}
