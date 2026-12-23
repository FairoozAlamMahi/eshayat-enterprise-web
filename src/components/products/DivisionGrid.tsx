"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DIVISIONS } from "@/data/divisions";
import { useLanguage } from "@/context/LanguageContext";

export function DivisionGrid() {
  const { lang, t } = useLanguage();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
      {DIVISIONS.map((div, index) => (
        <Link
          key={div.id}
          href={`/products?division=${div.id}`}
          className="ib-glass-card group rounded-[18px] p-7 flex flex-col justify-between hover:-translate-y-0.5"
        >
          <div>
            <div className="flex items-center justify-between gap-3 mb-4">
              <span className="text-[13px] font-semibold text-[#2462a9]">
                0{index + 1}
              </span>
              <span className="text-[11px] font-medium text-[#59616a]">
                {div.subcategories.length}{" "}
                {lang === "bn" ? "উপ-বিভাগ" : "categories"}
              </span>
            </div>

            <h3 className="font-[family-name:var(--font-bricolage)] font-semibold text-[21px] text-[#14212e] group-hover:text-[#2462a9] transition-colors mb-2.5 leading-[1.14] tracking-[-0.035em]">
              {t(div.name)}
            </h3>

            <p className="text-[14px] text-[#59616a] leading-[1.58] mb-5">
              {t(div.description)}
            </p>

            <div className="flex flex-wrap gap-1.5 mb-6">
              {div.subcategories.map((sub) => (
                <span key={sub.id} className="ib-chip">
                  {t(sub.name)}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-[#deded8]/90 flex items-center justify-between text-[13px] font-semibold text-[#2462a9]">
            <span>
              {lang === "bn" ? "এই বিভাগ দেখুন" : "Explore division"}
            </span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>
      ))}
    </div>
  );
}
