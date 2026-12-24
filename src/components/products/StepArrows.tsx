"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const arrow =
  "grid size-9 place-items-center text-ink hover:text-brand disabled:cursor-default disabled:text-[#b9bfb1]";

/** The thin previous / next pair that sits at the end of a block heading. */
export function StepArrows({
  onStep,
  atStart = false,
  atEnd = false,
  of,
  className = "",
}: {
  onStep: (by: 1 | -1) => void;
  atStart?: boolean;
  atEnd?: boolean;
  /** What is being stepped through, for screen readers. */
  of: string;
  className?: string;
}) {
  const { t } = useLanguage();
  return (
    <div className={`-mr-2 flex shrink-0 ${className}`}>
      <button
        type="button"
        onClick={() => onStep(-1)}
        disabled={atStart}
        aria-label={`${t({ en: "Previous", bn: "আগের" })}: ${of}`}
        className={arrow}
      >
        <ChevronLeft className="size-6" strokeWidth={1.6} />
      </button>
      <button
        type="button"
        onClick={() => onStep(1)}
        disabled={atEnd}
        aria-label={`${t({ en: "Next", bn: "পরের" })}: ${of}`}
        className={arrow}
      >
        <ChevronRight className="size-6" strokeWidth={1.6} />
      </button>
    </div>
  );
}
