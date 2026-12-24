import type { BilingualText } from "@/data/divisions";

/**
 * Items the company supplies to order that do not have their own product page
 * yet. Names follow the company's own fire safety and MRO posters.
 */
export interface RangeItem {
  id: string;
  name: BilingualText;
}

export const FIRE_RANGE: RangeItem[] = [
  { id: "fire-extinguisher", name: { en: "Fire extinguishers", bn: "ফায়ার এক্সটিংগুইশার" } },
  { id: "hose-reel", name: { en: "Hose and hose reel", bn: "হোস ও হোস রিল" } },
  { id: "hydrant", name: { en: "Hydrant system", bn: "হাইড্র্যান্ট সিস্টেম" } },
  { id: "fire-alarm", name: { en: "Alarm and smoke detector", bn: "অ্যালার্ম ও স্মোক ডিটেক্টর" } },
  { id: "fire-blanket", name: { en: "Fire blanket", bn: "ফায়ার ব্ল্যাঙ্কেট" } },
  { id: "fire-suit", name: { en: "Fire fighting suit", bn: "ফায়ার ফাইটিং স্যুট" } },
  { id: "fire-helmet", name: { en: "Fire fighter helmet", bn: "ফায়ার ফাইটার হেলমেট" } },
  { id: "fire-gloves", name: { en: "Fire resistant gloves", bn: "ফায়ার রেজিস্ট্যান্ট গ্লাভস" } },
  { id: "fire-boots", name: { en: "Fire fighting boots", bn: "ফায়ার ফাইটিং বুট" } },
  { id: "escape-mask", name: { en: "Escape and smoke mask", bn: "এস্কেপ ও স্মোক মাস্ক" } },
  { id: "emergency-light", name: { en: "Emergency light", bn: "ইমার্জেন্সি লাইট" } },
  { id: "exit-sign", name: { en: "Fire exit sign", bn: "ফায়ার এক্সিট সাইন" } },
  { id: "fire-axe", name: { en: "Fire axe", bn: "ফায়ার এক্স" } },
  { id: "escape-ladder", name: { en: "Escape ladder", bn: "এস্কেপ ল্যাডার" } },
];

export const MRO_RANGE: RangeItem[] = [
  { id: "hand-tools", name: { en: "Hand and power tools", bn: "হ্যান্ড ও পাওয়ার টুলস" } },
  { id: "fasteners", name: { en: "Fasteners and hardware", bn: "ফাস্টেনার ও হার্ডওয়্যার" } },
  { id: "lubricants", name: { en: "Lubricants and chemicals", bn: "লুব্রিকেন্ট ও কেমিক্যাল" } },
  { id: "electrical", name: { en: "Electrical accessories", bn: "ইলেকট্রিক্যাল সামগ্রী" } },
  { id: "cleaning", name: { en: "Cleaning supplies", bn: "ক্লিনিং সামগ্রী" } },
  { id: "tapes-sealants", name: { en: "Adhesives, tapes, sealants", bn: "আঠা, টেপ ও সিল্যান্ট" } },
  { id: "abrasives", name: { en: "Abrasives and cutting discs", bn: "অ্যাব্রেসিভ ও কাটিং ডিস্ক" } },
  { id: "consumables", name: { en: "Industrial consumables", bn: "ইন্ডাস্ট্রিয়াল কনজিউমেবলস" } },
  { id: "bearings", name: { en: "Bearings, chains, sprockets", bn: "বিয়ারিং, চেইন ও স্প্রকেট" } },
];

export const rangeImage = (id: string) => `/images/range/${id}.webp`;
