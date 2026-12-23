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

  const statusBadge =
    product.status === "in_stock"
      ? {
          text: lang === "bn" ? "পাইকারি স্টক" : "Ready stock",
          dot: "bg-[#2462a9]",
          cls: "bg-[#e7eef7]/90 text-[#101d30] border-[#b8d1eb]/70",
        }
      : product.status === "available_bulk"
      ? {
          text: lang === "bn" ? "বাল্ক অর্ডার" : "Bulk supply",
          dot: "bg-[#356cb5]",
          cls: "bg-[#e7eef7]/70 text-[#2462a9] border-[#b8d1eb]/60",
        }
      : {
          text: lang === "bn" ? "কাস্টম সোর্সিং" : "Custom indent",
          dot: "bg-[#59616a]",
          cls: "bg-[#f5f3ed] text-[#59616a] border-[#deded8]",
        };

  const featuresList =
    lang === "bn" && product.features.bn.length > 0
      ? product.features.bn
      : product.features.en;

  return (
    <article className="ib-glass-card rounded-[18px] flex flex-col overflow-hidden group hover:-translate-y-0.5">
      {/* Top Meta Bar */}
      <div className="px-4 py-2.5 border-b border-[#deded8]/70 flex items-center justify-between gap-2 bg-white/40">
        {division ? (
          <span className="text-[11px] font-semibold text-[#59616a] truncate">
            {t(division.shortName)}
          </span>
        ) : (
          <span />
        )}
        <span
          className={`inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-0.5 rounded-full border shrink-0 ${statusBadge.cls}`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${statusBadge.dot}`} />
          <span>{statusBadge.text}</span>
        </span>
      </div>

      {/* Studio Product Image */}
      <div
        onClick={() =>
          onImageClick && onImageClick(product.image, t(product.title))
        }
        className="relative aspect-square w-full bg-[#fffefd] p-4 border-b border-[#deded8]/60 overflow-hidden cursor-zoom-in flex items-center justify-center"
      >
        <img
          src={product.image}
          alt={`${t(product.title)} - ${product.model}`}
          className="w-full h-full object-contain group-hover:scale-103 transition-transform duration-300"
        />
        <button
          type="button"
          aria-label="Zoom Product Image"
          className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-[#101d30]/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm pointer-events-none"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
      </div>

      {/* Body */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] text-[#59616a] font-medium mb-1.5 min-w-0">
            <span className="truncate min-w-0 flex-1" title={product.brand}>
              {product.brand}
            </span>
            <span
              className="text-[#2462a9] font-semibold max-w-[52%] truncate bg-[#e7eef7] px-2 py-0.5 rounded-[6px]"
              title={product.model}
            >
              {product.model}
            </span>
          </div>

          <Link
            href={`/products/${product.slug}`}
            className="block font-[family-name:var(--font-bricolage)] font-semibold text-[17px] text-[#14212e] hover:text-[#2462a9] transition-colors leading-[1.2] tracking-[-0.025em] mb-2 line-clamp-2"
          >
            {t(product.title)}
          </Link>

          {product.certifications && product.certifications.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-3">
              {product.certifications.slice(0, 3).map((cert) => (
                <span
                  key={cert}
                  className="text-[11px] font-medium px-2 py-0.5 rounded-[6px] bg-[#e7eef7]/65 text-[#14212e] inline-flex items-center gap-1"
                >
                  <ShieldCheck className="w-3 h-3 text-[#2462a9] shrink-0" />
                  <span>{cert}</span>
                </span>
              ))}
            </div>
          )}

          <p className="text-[13px] text-[#59616a] leading-relaxed mb-3 line-clamp-2">
            {t(product.shortDescription)}
          </p>

          <ul className="space-y-1">
            {featuresList.slice(0, 2).map((feat, idx) => (
              <li
                key={idx}
                className="text-[12px] text-[#14212e]/85 flex items-start gap-1.5 leading-snug"
              >
                <span className="text-[#2462a9] font-bold">·</span>
                <span className="line-clamp-1">{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Footer Actions */}
        <div className="pt-3.5 border-t border-[#deded8]/80 space-y-2.5">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-medium text-[#59616a] text-[11px]">
              {t(UI_TEXT.productCard.noPublicPrice)}
            </span>
            <Link
              href={`/products/${product.slug}`}
              className="text-xs font-semibold text-[#2462a9] hover:text-[#101d30] inline-flex items-center gap-0.5 shrink-0"
            >
              <span>{lang === "bn" ? "বিস্তারিত" : "Specs"}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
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
              className="flex-1 py-2.5 px-3 rounded-[10px] bg-[#101d30] hover:bg-[#1a2f4d] text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#77b6f0] shrink-0" />
              <span>
                {lang === "bn" ? "হোয়াটসঅ্যাপে দর" : "WhatsApp quote"}
              </span>
            </a>

            <button
              type="button"
              onClick={() => addItem(product)}
              className={`py-2.5 px-3 rounded-[10px] font-semibold text-xs flex items-center justify-center gap-1 border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                inBasket
                  ? "bg-[#2462a9] text-white border-[#2462a9]"
                  : "bg-[#e7eef7]/75 hover:bg-[#d1e0ee] text-[#101d30] border-white/70"
              }`}
            >
              {inBasket ? (
                <>
                  <Check className="w-3.5 h-3.5 shrink-0" />
                  <span>{lang === "bn" ? "যুক্ত" : "Added"}</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5 text-[#2462a9] shrink-0" />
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
