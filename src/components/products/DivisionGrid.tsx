"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DIVISIONS } from "@/data/divisions";
import { useLanguage } from "@/context/LanguageContext";

export function DivisionGrid() {
  const { lang, t } = useLanguage();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {DIVISIONS.map((div, index) => (
        <Link
          key={div.id}
          href={`/products?division=${div.id}`}
          className="ib-surface-card group rounded-[16px] p-6 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between gap-3 mb-4">
              <span className="font-mono text-xs tabular-nums text-[#1f5594]">
                0{index + 1}
              </span>
              <span className="font-mono text-xs tabular-nums text-[#687380]">
                {div.subcategories.length}{" "}
                {lang === "bn" ? "উপ-বিভাগ" : "categories"}
              </span>
            </div>

            <h3 className="font-[family-name:var(--font-bricolage)] font-medium text-xl text-[#14212e] group-hover:text-[#1f5594] transition-colors mb-2 leading-[1.2]">
              {t(div.name)}
            </h3>

            <p className="text-sm text-[#4e5864] leading-relaxed mb-5">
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

          <div className="pt-4 border-t border-[rgba(20,33,46,0.08)] flex items-center justify-between text-sm font-medium text-[#14212e] group-hover:text-[#1f5594] transition-colors">
            <span>
              {lang === "bn" ? "এই বিভাগ দেখুন" : "Explore division"}
            </span>
            <ArrowRight className="w-4 h-4 stroke-[1.5] text-[#687380] group-hover:text-[#1f5594] transition-colors" />
          </div>
        </Link>
      ))}
    </div>
  );
}
