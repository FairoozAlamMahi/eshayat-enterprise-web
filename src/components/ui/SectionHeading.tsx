import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function SectionHeading({
  title,
  href,
  linkLabel,
}: {
  title: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="mb-[18px] flex items-end justify-between gap-4">
      <h2 className="relative pb-[13px] text-[22px] font-medium text-ink after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-10 after:bg-[#c9cfd9] sm:text-[26px]">
        {title}
      </h2>
      {href && linkLabel && (
        <Link
          href={href}
          className="flex h-9 shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-[#dbe7fd] pl-[15px] pr-[10px] text-[13px] font-semibold text-brand-dark hover:bg-brand hover:text-white"
        >
          {linkLabel}
          <ChevronRight className="size-4" />
        </Link>
      )}
    </div>
  );
}
