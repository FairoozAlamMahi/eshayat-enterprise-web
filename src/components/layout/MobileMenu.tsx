"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { DIVISIONS } from "@/data/divisions";
import { CATEGORIES, catalogueHref } from "@/data/categories";
import { CategoryIcon } from "@/components/ui/CategoryIcon";
import { Sheet } from "@/components/ui/Sheet";
import { SERVICE_LINKS } from "@/components/layout/menu";

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useLanguage();
  const link = "flex min-h-12 items-center gap-3 px-5 text-[15px] font-semibold text-ink";

  return (
    <Sheet open={open} onClose={onClose} side="left" title={t({ en: "All categories", bn: "সকল বিভাগ" })}>
      <div
        className="overflow-y-auto py-2"
        onClick={(e) => (e.target as HTMLElement).closest("a") && onClose()}
      >
        {DIVISIONS.map((division, i) => (
          <details key={division.id} name="menu" className="group">
            <summary className={`${link} list-none [&::-webkit-details-marker]:hidden`}>
              <CategoryIcon name={division.id} size={24} />
              <span className="grow">{t(CATEGORIES[i].label)}</span>
              <ChevronDown className="size-4 text-quiet transition-transform group-open:rotate-180" />
            </summary>
            <ul className="bg-brand-wash py-1">
              <li>
                <Link href={catalogueHref(division.id)} className="block py-[10px] pl-14 pr-5 text-[14px] font-semibold text-brand-dark">
                  {t({ en: "See all", bn: "সব দেখুন" })}
                </Link>
              </li>
              {division.subcategories.map((sub) => (
                <li key={sub.id}>
                  <Link href={catalogueHref(division.id, sub.id)} className="block py-[10px] pl-14 pr-5 text-[14px]">
                    {t(sub.name)}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        ))}
        <div className="mt-2 border-t border-line pt-2">
          {SERVICE_LINKS.map((item) => (
            <Link key={item.href} href={item.href} className={link}>
              <CategoryIcon name={item.icon} size={24} />
              {t(item.label)}
            </Link>
          ))}
        </div>
      </div>
    </Sheet>
  );
}
