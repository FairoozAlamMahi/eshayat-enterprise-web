"use client";

import { useState, type ReactNode } from "react";
import { ProductCard } from "@/components/products/ProductCard";
import { TabHeading, panelId, tabId } from "@/components/products/TabHeading";
import type { Product } from "@/data/initialProducts";

export interface ProductTab {
  id: string;
  label: string;
  products: Product[];
  /** Fills the cells left over in the last row. */
  tile?: ReactNode;
}

const SPAN: Record<number, string> = {
  1: "",
  2: "col-span-2",
  3: "col-span-2 sm:col-span-3",
};

/** Tabbed product grid: three across beside a showcase box, or four alone. */
export function ProductTabs({
  group,
  title,
  tabs,
  columns = 3,
}: {
  group: string;
  title: string;
  tabs: ProductTab[];
  columns?: 3 | 4;
}) {
  const [active, setActive] = useState(tabs[0].id);
  const tab = tabs.find((x) => x.id === active) ?? tabs[0];
  const spare = (columns - (tab.products.length % columns)) % columns;

  return (
    <section className="flex min-w-0 flex-col">
      <TabHeading group={group} title={title} tabs={tabs} active={tab.id} onChange={setActive} />
      <div
        role="tabpanel"
        id={panelId(group, tab.id)}
        aria-labelledby={tabId(group, tab.id)}
        className="grow"
      >
        <ul
          className={`grid h-full auto-rows-fr grid-cols-2 gap-3 sm:gap-5 ${
            columns === 4 ? "md:grid-cols-4" : "sm:grid-cols-3"
          }`}
        >
          {tab.products.map((p) => (
            <li key={p.id} className="min-w-0">
              <ProductCard product={p} sizes="(min-width: 1024px) 210px, (min-width: 640px) 31vw, 48vw" />
            </li>
          ))}
          {tab.tile && spare > 0 && <li className={`min-w-0 ${SPAN[spare]}`}>{tab.tile}</li>}
        </ul>
      </div>
    </section>
  );
}
