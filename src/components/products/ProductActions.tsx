"use client";

import { Check, Plus } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useRfqBasket } from "@/context/RfqBasketContext";
import { getProductWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/trackClient";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import type { Product } from "@/data/initialProducts";

function useWhatsApp(product: Product, quantity?: string) {
  const { lang } = useLanguage();
  return {
    href: getProductWhatsAppUrl(product, lang, quantity),
    target: "_blank",
    rel: "noopener noreferrer",
    onClick: () =>
      trackEvent({
        type: "whatsapp_click",
        productId: product.id,
        productTitle: product.title.en,
        divisionId: product.divisionId,
      }),
  };
}

export function AddToQuoteButton({
  product,
  quantity,
  className = "",
}: {
  product: Product;
  quantity?: string;
  className?: string;
}) {
  const { t } = useLanguage();
  const { addItem, isInBasket, setIsOpen } = useRfqBasket();

  if (isInBasket(product.id)) {
    return (
      <button type="button" onClick={() => setIsOpen(true)} className={`btn btn-tint ${className}`}>
        <Check className="size-4" aria-hidden="true" />
        {t({ en: "In your list", bn: "লিস্টে আছে" })}
      </button>
    );
  }
  return (
    <button type="button" onClick={() => addItem(product, quantity || undefined)} className={`btn btn-brand ${className}`}>
      {t({ en: "Add to quote", bn: "কোটেশনে যোগ করুন" })}
    </button>
  );
}

export function WhatsAppButton({
  product,
  quantity,
  label,
  className = "",
}: {
  product: Product;
  quantity?: string;
  label?: string;
  className?: string;
}) {
  return (
    <a {...useWhatsApp(product, quantity)} className={`btn btn-leaf ${className}`}>
      <WhatsAppIcon className="size-4 shrink-0" />
      {label ?? "WhatsApp"}
    </a>
  );
}

/** The two actions as plain text and an icon, for tiles where the photo leads. */
export function QuietActions({ product, className = "" }: { product: Product; className?: string }) {
  const { t } = useLanguage();
  const { addItem, isInBasket, setIsOpen } = useRfqBasket();
  const listed = isInBasket(product.id);
  const title = t(product.title);

  return (
    <div className={`flex items-center justify-between gap-1 ${className}`}>
      <button
        type="button"
        onClick={() => (listed ? setIsOpen(true) : addItem(product))}
        className="-ml-1 flex min-h-10 items-center gap-1 whitespace-nowrap px-1 text-[13px] font-semibold text-brand-dark hover:underline hover:underline-offset-3"
      >
        {listed ? <Check className="size-4" aria-hidden="true" /> : <Plus className="size-4" aria-hidden="true" />}
        {listed ? t({ en: "In your list", bn: "লিস্টে আছে" }) : t({ en: "Add to quote", bn: "লিস্টে যোগ" })}
        <span className="sr-only">: {title}</span>
      </button>
      <a
        {...useWhatsApp(product)}
        aria-label={`${t({ en: "Ask on WhatsApp", bn: "হোয়াটসঅ্যাপে জানুন" })}: ${title}`}
        className="-mr-2 grid size-10 shrink-0 place-items-center rounded-full text-leaf hover:bg-leaf hover:text-white"
      >
        <WhatsAppIcon className="size-[19px]" />
      </a>
    </div>
  );
}
