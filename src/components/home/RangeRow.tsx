"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { TabHeading, panelId, tabId } from "@/components/products/TabHeading";
import { rangeImage, type RangeItem } from "@/data/ranges";

/** Items without their own page yet open the quote form with the name filled in. */
export function RangeLink({ item, sizes, className = "" }: { item: RangeItem; sizes: string; className?: string }) {
  const { t } = useLanguage();
  return (
    <Link
      href={`/contact?item=${encodeURIComponent(item.name.en)}`}
      className={`group block text-center ${className}`}
    >
      <span className="relative mx-auto block aspect-square w-full max-w-[150px]">
        <Image
          src={rangeImage(item.id)}
          alt=""
          fill
          sizes={sizes}
          className="object-contain p-2 transition-transform duration-300 ease-out group-hover:scale-[1.05]"
        />
      </span>
      <span className="mt-2 block text-[14px] font-semibold leading-snug text-ink group-hover:text-brand">
        {t(item.name)}
      </span>
    </Link>
  );
}

/** Tabbed row that scrolls sideways, with its position shown on a bar below. */
export function RangeRow({
  group,
  title,
  tabs,
}: {
  group: string;
  title: string;
  tabs: { id: string; label: string; items: RangeItem[] }[];
}) {
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(tabs[0].id);
  const [bar, setBar] = useState({ width: 100, left: 0 });
  const tab = tabs.find((x) => x.id === active) ?? tabs[0];

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    el.scrollLeft = 0;
    const update = () =>
      setBar({
        width: (el.clientWidth / el.scrollWidth) * 100,
        left: (el.scrollLeft / el.scrollWidth) * 100,
      });
    update();
    el.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, [active]);

  return (
    <section>
      <TabHeading group={group} title={title} tabs={tabs} active={active} onChange={setActive} arrows={false} />
      <div role="tabpanel" id={panelId(group, active)} aria-labelledby={tabId(group, active)}>
        <ul ref={track} className="no-scrollbar flex snap-x overflow-x-auto pb-5">
          {tab.items.map((item) => (
            <li key={item.id} className="w-[44%] shrink-0 snap-start px-2 sm:w-1/4 lg:w-1/5">
              <RangeLink item={item} sizes="150px" />
            </li>
          ))}
        </ul>
        <div aria-hidden="true" className="h-[4px] bg-line">
          <div
            className="h-full bg-[#9aa38d]"
            style={{ width: `${bar.width}%`, marginLeft: `${bar.left}%`, visibility: bar.width > 99 ? "hidden" : undefined }}
          />
        </div>
      </div>
    </section>
  );
}
