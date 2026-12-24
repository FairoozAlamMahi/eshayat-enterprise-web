import Link from "next/link";
import { Fragment } from "react";

export function Breadcrumb({
  items,
  className = "",
}: {
  items: { label: string; href?: string }[];
  className?: string;
}) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-x-2 text-[14px] sm:text-[15px]">
        {items.map((item, i) => (
          <Fragment key={item.label}>
            {i > 0 && (
              <li aria-hidden="true" className="text-ink">
                /
              </li>
            )}
            <li>
              {item.href ? (
                <Link href={item.href} className="text-quiet hover:text-brand">
                  {item.label}
                </Link>
              ) : (
                <span aria-current="page" className="font-semibold text-ink">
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
