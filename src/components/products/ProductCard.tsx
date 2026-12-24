"use client";

import React from "react";
import Link from "next/link";
import {
  MessageCircle,
  Plus,
  Check,
  ShieldCheck,
  ArrowUpRight,
  ZoomIn,
} from "lucide-react";
import { Product } from "@/data/initialProducts";
import { getDivisionById } from "@/data/divisions";
import { UI_TEXT } from "@/data/translations";
import { useLanguage } from "@/context/LanguageContext";
import { useRfqBasket } from "@/context/RfqBasketContext";
import { getProductWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/trackClient";

export function ProductCard({
  product,
  onImageClick,
}: {
  product: Product;
  onImageClick?: (src: string, title: string) => void;
}) {
  const { lang, t } = useLanguage();
  const { addItem, isInBasket } = useRfqBasket();

  const division = getDivisionById(product.divisionId);
  const inBasket = isInBasket(product.id);
  const whatsappUrl = getProductWhatsAppUrl(product, lang);

  const statusMeta =
    product.status === "in_stock"
      ? {
          text: lang === "bn" ? "পাইকারি স্টক" : "Ready stock",
          dot: "bg-[#16a34a]",
        }
      : product.status === "available_bulk"
      ? {
          text: lang === "bn" ? "বাল্ক অর্ডার" : "Bulk supply",
          dot: "bg-[#1f5594]",
        }
      : {
          text: lang === "bn" ? "কাস্টম সোর্সিং" : "Custom indent",
          dot: "bg-[#687380]",
        };

  const featuresList =
    lang === "bn" && product.features.bn.length > 0
      ? product.features.bn
      : product.features.en;

  return (
    <article className="ib-surface-card rounded-[16px] flex flex-col overflow-hidden group">
      {/* Top Meta Bar */}
      <div className="px-4 h-10 border-b border-[rgba(20,33,46,0.08)] flex items-center justify-between gap-2 bg-[#f7f4ee]/60">
        {division ? (
          <span className="text-xs font-normal text-[#687380] truncate">
            {t(division.shortName)}
          </span>
        ) : (
          <span />
        )}
        <span className="inline-flex items-center gap-1.5 text-xs text-[#4e5864] shrink-0">
          <span className={`w-1.5 h-1.5 rounded-full ${statusMeta.dot}`} />
          <span>{statusMeta.text}</span>
        </span>
      </div>

      {/* Studio Product Image */}
      <div
        onClick={() =>
          onImageClick && onImageClick(product.image, t(product.title))
        }
        className="relative aspect-square w-full bg-white p-4 border-b border-[rgba(20,33,46,0.08)] overflow-hidden cursor-zoom-in flex items-center justify-center"
      >
        <img
          src={product.image}
          alt={`${t(product.title)} - ${product.model}`}
          className="w-full h-full object-contain"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-3 right-3 w-8 h-8 rounded-[8px] bg-[#101d30]/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
        >
          <ZoomIn className="w-4 h-4 stroke-[1.5]" />
        </span>
      </div>

      {/* Body */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-[#687380] mb-2 min-w-0">
            <span className="truncate min-w-0 flex-1" title={product.brand}>
              {product.brand}
            </span>
            <span
              className="font-mono text-[11px] tabular-nums text-[#1f5594] max-w-[52%] truncate bg-[#efeae0] px-2 py-0.5 rounded-[4px]"
              title={product.model}
            >
              {product.model}
            </span>
          </div>

          <Link
            href={`/products/${product.slug}`}
            className="block font-[family-name:var(--font-bricolage)] font-medium text-base text-[#14212e] hover:text-[#1f5594] transition-colors leading-[1.25] mb-2 line-clamp-2"
          >
            {t(product.title)}
          </Link>

          {product.certifications && product.certifications.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-3">
              {product.certifications.slice(0, 3).map((cert) => (
                <span
                  key={cert}
                  className="text-xs px-2 py-0.5 rounded-[4px] bg-[#f7f4ee] border border-[rgba(20,33,46,0.08)] text-[#4e5864] inline-flex items-center gap-1"
                >
                  <ShieldCheck className="w-3.5 h-3.5 stroke-[1.5] text-[#687380] shrink-0" />
                  <span>{cert}</span>
                </span>
              ))}
            </div>
          )}

          <p className="text-[13px] text-[#4e5864] leading-relaxed mb-3 line-clamp-2">
            {t(product.shortDescription)}
          </p>

          <ul className="space-y-1">
            {featuresList.slice(0, 2).map((feat, idx) => (
              <li
                key={idx}
                className="text-xs text-[#4e5864] flex items-start gap-2 leading-snug"
              >
                <span className="text-[#687380]">·</span>
                <span className="line-clamp-1">{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-[rgba(20,33,46,0.08)] space-y-3">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="text-[#687380]">
              {t(UI_TEXT.productCard.noPublicPrice)}
            </span>
            <Link
              href={`/products/${product.slug}`}
              className="font-medium text-[#1f5594] hover:text-[#101d30] inline-flex items-center gap-1 shrink-0 transition-colors"
            >
              <span>{lang === "bn" ? "বিস্তারিত" : "Specs"}</span>
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.5]" />
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={whatsappUrl}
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
              className="flex-1 h-9 px-3 rounded-[8px] bg-[#101d30] hover:bg-[#1a2d47] text-[#fdfbf7] font-medium text-xs flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 stroke-[1.5] shrink-0" />
              <span>
                {lang === "bn" ? "হোয়াটসঅ্যাপে দর" : "WhatsApp quote"}
              </span>
            </a>

            <button
              type="button"
              onClick={() => addItem(product)}
              className={`h-9 px-3 rounded-[8px] font-medium text-xs flex items-center justify-center gap-1 border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                inBasket
                  ? "bg-[#1f5594] text-white border-[#1f5594]"
                  : "bg-[#efeae0] hover:bg-[#e5ded0] text-[#14212e] border-[rgba(20,33,46,0.1)]"
              }`}
            >
              {inBasket ? (
                <>
                  <Check className="w-3.5 h-3.5 stroke-[1.5] shrink-0" />
                  <span>{lang === "bn" ? "যুক্ত" : "Added"}</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5 stroke-[1.5] shrink-0" />
                  <span>{lang === "bn" ? "লিস্ট" : "Quote"}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
