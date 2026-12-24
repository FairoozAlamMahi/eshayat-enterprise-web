import type { BilingualText } from "@/data/divisions";
import type { CategoryIconName } from "@/components/ui/CategoryIcon";

/** Uppercase links in the white bar and the condensed header. */
export const MAIN_LINKS: { href: string; label: BilingualText }[] = [
  { href: "/", label: { en: "Home", bn: "হোম" } },
  { href: "/products", label: { en: "Products", bn: "পণ্য" } },
  { href: "/institutional-supply", label: { en: "Hospital and tender supply", bn: "হাসপাতাল ও টেন্ডার সরবরাহ" } },
  { href: "/contact", label: { en: "Contact", bn: "যোগাযোগ" } },
];

/** Links that sit below the product categories in every menu. */
export const SERVICE_LINKS: {
  href: string;
  icon: CategoryIconName;
  label: BilingualText;
}[] = [
  {
    href: "/institutional-supply",
    icon: "tender",
    label: { en: "Hospital and tender supply", bn: "হাসপাতাল ও টেন্ডার সরবরাহ" },
  },
  {
    href: "/catalog-print",
    icon: "catalogue",
    label: { en: "Printable catalogue", bn: "প্রিন্ট ক্যাটালগ" },
  },
  {
    href: "/contact",
    icon: "contact",
    label: { en: "Contact", bn: "যোগাযোগ" },
  },
];

export const isCurrent = (href: string, pathname: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
