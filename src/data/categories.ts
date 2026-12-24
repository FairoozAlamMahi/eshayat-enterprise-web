import type { BilingualText, DivisionId } from "@/data/divisions";

/** Short menu labels and a representative photo for each division. */
export const CATEGORIES: {
  id: DivisionId;
  label: BilingualText;
  photo: string;
}[] = [
  {
    id: "lab-glassware",
    label: { en: "Lab glassware", bn: "ল্যাব গ্লাসওয়্যার" },
    photo: "/images/photos/lab-set.webp",
  },
  {
    id: "lab-consumables",
    label: { en: "Lab consumables", bn: "ল্যাব কনজিউমেবলস" },
    photo: "/images/photos/vials.webp",
  },
  {
    id: "ppe-products",
    label: { en: "PPE", bn: "পিপিই" },
    photo: "/images/range/safety-ppe.webp",
  },
  {
    id: "industrial-safety",
    label: { en: "Industrial safety", bn: "ইন্ডাস্ট্রিয়াল সেফটি" },
    photo: "/images/photos/fire-extinguisher.webp",
  },
  {
    id: "mro-items",
    label: { en: "MRO items", bn: "এমআরও সামগ্রী" },
    photo: "/images/range/hand-tools.webp",
  },
  {
    id: "general-supply",
    label: { en: "General supply", bn: "জেনারেল সাপ্লাই" },
    photo: "/images/photos/bed.webp",
  },
];

export const categoryLabel = (id: string): BilingualText | undefined =>
  CATEGORIES.find((c) => c.id === id)?.label;

/** Link into the catalogue, optionally narrowed to a product type. */
export const catalogueHref = (division?: string, sub?: string) =>
  division
    ? `/products?division=${division}${sub ? `&sub=${sub}` : ""}`
    : "/products";
