"use client";

import { useRef, type KeyboardEvent } from "react";
import { StepArrows } from "@/components/products/StepArrows";

export interface Tab {
  id: string;
  label: string;
}

export const tabId = (group: string, id: string) => `${group}-tab-${id}`;
export const panelId = (group: string, id: string) => `${group}-panel-${id}`;

/**
 * Block heading with tabs on the same grey rule. On phones the tabs drop to
 * their own line. Arrow keys, Home and End move between tabs; the arrows at
 * the end of the rule step through the same tabs.
 */
export function TabHeading({
  group,
  title,
  tabs,
  active,
  onChange,
  arrows = true,
}: {
  group: string;
  title: string;
  tabs: Tab[];
  active: string;
  onChange: (id: string) => void;
  arrows?: boolean;
}) {
  const row = useRef<HTMLDivElement>(null);
  const at = Math.max(0, tabs.findIndex((tab) => tab.id === active));

  const onKeyDown = (e: KeyboardEvent) => {
    const to = {
      ArrowRight: (at + 1) % tabs.length,
      ArrowLeft: (at - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    onChange(tabs[to].id);
    row.current?.querySelectorAll<HTMLButtonElement>("[role=tab]")[to]?.focus();
  };

  return (
    <div className="mb-5 flex flex-wrap">
      <div className="flex grow items-end border-b-2 border-line pr-6 sm:grow-0">
        <h2 className="-mb-[2px] border-b-2 border-lime-dark pb-[9px] text-[19px] font-bold uppercase text-ink sm:text-[21px]">
          {title}
        </h2>
      </div>
      <div
        ref={row}
        role="tablist"
        aria-label={title}
        onKeyDown={onKeyDown}
        className="no-scrollbar order-3 flex basis-full items-end gap-5 overflow-x-auto pt-3 sm:order-none sm:basis-0 sm:grow sm:border-b-2 sm:border-line sm:pb-[7px] sm:pt-0"
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={tabId(group, tab.id)}
            aria-selected={tab.id === active}
            aria-controls={panelId(group, tab.id)}
            tabIndex={tab.id === active ? 0 : -1}
            onClick={() => onChange(tab.id)}
            className="shrink-0 border-b-2 border-transparent py-1 text-[14px] font-semibold uppercase leading-[20px] text-quiet -outline-offset-2 hover:text-ink aria-selected:border-lime-dark aria-selected:text-ink"
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="flex items-end border-b-2 border-line">
        {arrows && tabs.length > 1 && (
          <StepArrows
            of={title}
            atStart={at === 0}
            atEnd={at === tabs.length - 1}
            onStep={(by) => onChange(tabs[at + by].id)}
          />
        )}
      </div>
    </div>
  );
}
