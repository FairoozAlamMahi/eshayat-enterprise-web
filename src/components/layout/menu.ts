import type { BilingualText } from "@/data/divisions";
import type { CategoryIconName } from "@/components/ui/CategoryIcon";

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
