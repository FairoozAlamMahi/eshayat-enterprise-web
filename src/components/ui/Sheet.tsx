"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const PLACEMENT = {
  left: "mr-auto h-dvh w-[min(320px,86vw)]",
  right: "ml-auto h-dvh w-[min(480px,100vw)]",
  center: "m-auto max-h-[90dvh] w-[min(440px,calc(100vw-30px))] rounded-card",
  full: "m-auto h-[94dvh] w-[min(1200px,96vw)] rounded-card",
};

/**
 * Modal panel on a native <dialog>, which gives us the focus trap, Escape key
 * and inert background for free.
 */
export function Sheet({
  open,
  onClose,
  title,
  side = "right",
  tone = "plain",
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: React.ReactNode;
  side?: keyof typeof PLACEMENT;
  /** "brand" gives the panel a green title bar. */
  tone?: "plain" | "brand";
  children: React.ReactNode;
}) {
  const { t } = useLanguage();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className={`sheet no-print fixed inset-y-0 max-h-none max-w-none overflow-hidden bg-white p-0 text-body ${PLACEMENT[side]}`}
    >
      {open && (
        <div className="flex h-full max-h-[inherit] flex-col">
          <div
            className={`flex min-h-[62px] shrink-0 items-center justify-between gap-4 pl-5 pr-3 ${
              tone === "brand" ? "on-brand bg-brand text-white" : "border-b-2 border-line text-ink"
            }`}
          >
            <h2 className="text-[18px] font-bold uppercase leading-tight">{title}</h2>
            <button
              type="button"
              onClick={onClose}
              aria-label={t({ en: "Close", bn: "বন্ধ করুন" })}
              className={`grid size-10 shrink-0 place-items-center rounded-full ${
                tone === "brand" ? "hover:bg-brand-dark" : "hover:bg-brand-tint hover:text-brand"
              }`}
            >
              <X className="size-5" />
            </button>
          </div>
          {children}
        </div>
      )}
    </dialog>
  );
}
