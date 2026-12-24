import Link from "next/link";
import { Fragment } from "react";

export function Breadcrumb({
  items,
  className = "",
  tone = "dark",
}: {
  items: { label: string; href?: string }[];
  className?: string;
  /** "light" for photo headers and green bands. */
  tone?: "dark" | "light";
}) {
  const light = tone === "light";
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-x-2 text-[14px] sm:text-[15px]">
        {items.map((item, i) => (
          <Fragment key={item.label}>
            {i > 0 && (
              <li aria-hidden="true" className={light ? "text-white" : "text-quiet"}>
                /
              </li>
            )}
            <li>
              {item.href ? (
                <Link
                  href={item.href}
                  className={light ? "text-white underline-offset-4 hover:underline" : "text-quiet hover:text-brand"}
                >
                  {item.label}
                </Link>
              ) : (
                <span aria-current="page" className={`font-bold ${light ? "text-white" : "text-ink"}`}>
                  {item.label}
                </span>
              )}
            </li>
          </Fragment>
        ))}
      </ol>
    </nav>
  );
}
