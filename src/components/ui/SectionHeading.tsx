import Link from "next/link";
import { ChevronRight } from "lucide-react";

/** Uppercase title on a grey rule, underlined in lime, with an optional link. */
export function SectionHeading({
  title,
  href,
  linkLabel,
  className = "mb-5",
}: {
  title: string;
  href?: string;
  linkLabel?: string;
  className?: string;
}) {
  return (
    <div className={`title-rule ${className}`}>
      <h2>{title}</h2>
      {href && linkLabel && (
        <Link
          href={href}
          className="flex shrink-0 items-center gap-1 pb-[9px] text-[14px] font-semibold text-brand-dark hover:underline hover:underline-offset-3"
        >
          {linkLabel}
          <ChevronRight className="size-4" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
