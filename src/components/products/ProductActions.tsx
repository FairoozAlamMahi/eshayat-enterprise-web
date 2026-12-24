"use client";

import { Check } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useRfqBasket } from "@/context/RfqBasketContext";
import { getProductWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/trackClient";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import type { Product } from "@/data/initialProducts";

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
        <Check className="size-4" />
        {t({ en: "In your list", bn: "লিস্টে আছে" })}
      </button>
    );
  }
  return (
    <button
      type="button"
      onClick={() => addItem(product, quantity || undefined)}
      className={`btn btn-brand ${className}`}
    >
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
  const { lang } = useLanguage();
  return (
    <a
      href={getProductWhatsAppUrl(product, lang, quantity)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() =>
        trackEvent({
          type: "whatsapp_click",
          productId: product.id,
          productTitle: product.title.en,
          divisionId: product.divisionId,
        })
      }
      className={`btn btn-leaf ${className}`}
    >
      <WhatsAppIcon className="size-4 shrink-0" />
      {label ?? "WhatsApp"}
    </a>
  );
}
