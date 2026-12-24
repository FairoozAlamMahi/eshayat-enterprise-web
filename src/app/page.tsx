"use client";

import { useMemo } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useProducts } from "@/hooks/useProducts";
import { useRecentlyViewed } from "@/hooks/useRecentlyViewed";
import { catalogueHref } from "@/data/categories";
import { FIRE_RANGE, MRO_RANGE } from "@/data/ranges";
import type { Product } from "@/data/initialProducts";
import { productPhoto } from "@/data/productPhotos";
import { HeroSlider } from "@/components/home/HeroSlider";
import {
  AboutText,
  CategoryStrip,
  CollectionTiles,
  RangePanel,
  SupplyPromo,
} from "@/components/home/HomeSections";
import { MoreBrandsCard } from "@/components/products/MoreBrandsCard";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductCarousel } from "@/components/products/ProductCarousel";
import { SectionHeading } from "@/components/ui/SectionHeading";

const GRID = "grid grid-cols-2 gap-[10px] sm:gap-5 lg:grid-cols-4";

/** One product per type first, so the opening rows show the whole range. */
function spread(products: Product[], count: number): Product[] {
  const seen = new Set<string>();
  const first: Product[] = [];
  const rest: Product[] = [];
  for (const p of products) {
    if (seen.has(p.subcategoryId)) rest.push(p);
    else {
      seen.add(p.subcategoryId);
      first.push(p);
    }
  }
  return [...first, ...rest].slice(0, count);
}

export default function HomePage() {
  const { t } = useLanguage();
  const products = useProducts();
  const recentSlugs = useRecentlyViewed();

  const sections = useMemo(() => {
    const featured = spread(
      products.filter((p) => p.featured && p.status !== "custom_sourcing" && p.subcategoryId !== "safety-footwear"),
      8
    );
    const shown = new Set(featured.map((p) => p.id));
    return {
      featured,
      shoes: products.filter((p) => p.subcategoryId === "safety-footwear").slice(0, 3),
      lab: products
        .filter((p) => p.divisionId.startsWith("lab-") && !shown.has(p.id))
        // Cut-out photos lead; snapshots stay in the full catalogue.
        .sort((a, b) => Number(productPhoto(a).cover ?? false) - Number(productPhoto(b).cover ?? false))
        .slice(0, 4),
      ppe: products.filter((p) => p.divisionId === "ppe-products" && p.subcategoryId !== "safety-footwear"),
    };
  }, [products]);

  const recent = recentSlugs
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is Product => Boolean(p));

  const seeAll = t({ en: "View all", bn: "সব দেখুন" });

  return (
    <div className="wrap pt-[10px]">
      <h1 className="sr-only">
        {t({
          en: "M/S Eshayat Enterprise: lab glassware, PPE and industrial safety supplier in Dhaka",
          bn: "এম/এস এশায়াত এন্টারপ্রাইজ: ঢাকায় ল্যাব গ্লাসওয়্যার, পিপিই ও ইন্ডাস্ট্রিয়াল সেফটি সরবরাহকারী",
        })}
      </h1>

      <HeroSlider />
      <div className="mt-5">
        <CategoryStrip />
      </div>

      <section className="mt-10">
        <SectionHeading
          title={t({ en: "Featured products", bn: "নির্বাচিত পণ্য" })}
          href="/products"
          linkLabel={t({ en: "All products", bn: "সকল পণ্য" })}
        />
        <ul className={GRID}>
          {sections.featured.map((p) => (
            <li key={p.id}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-11">
        <SectionHeading
          title={t({ en: "Safety shoes", bn: "সেফটি সুজ" })}
          href={catalogueHref("ppe-products", "safety-footwear")}
          linkLabel={seeAll}
        />
        <ul className={GRID}>
          {sections.shoes.map((p) => (
            <li key={p.id}>
              <ProductCard product={p} />
            </li>
          ))}
          <li>
            <MoreBrandsCard
              topic="Safety shoes"
              image="/images/photos/safety-shoes-black.webp"
              title={t({ en: "Looking for another brand?", bn: "অন্য ব্র্যান্ড খুঁজছেন?" })}
              text={t({
                en: "We supply 20+ safety shoe brands. Send a model name or photo with your sizes.",
                bn: "আমরা ২০+ ব্র্যান্ডের সেফটি সুজ সরবরাহ করি। মডেলের নাম বা ছবি ও সাইজ পাঠান।",
              })}
            />
          </li>
        </ul>
      </section>

      <div className="mt-11">
        <SupplyPromo />
      </div>

      <section className="mt-11">
        <SectionHeading
          title={t({ en: "Helmets, gloves and masks", bn: "হেলমেট, গ্লাভস ও মাস্ক" })}
          href={catalogueHref("ppe-products")}
          linkLabel={seeAll}
        />
        <ProductCarousel products={sections.ppe} label={t({ en: "Protective equipment", bn: "পিপিই" })} />
      </section>

      <section className="mt-11">
        <SectionHeading
          title={t({ en: "For the laboratory", bn: "ল্যাবরেটরির জন্য" })}
          href={catalogueHref("lab-glassware")}
          linkLabel={seeAll}
        />
        <ul className={GRID}>
          {sections.lab.map((p) => (
            <li key={p.id}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-11">
        <SectionHeading title={t({ en: "Also supplied to order", bn: "অর্ডারে আরও যা সরবরাহ করি" })} />
        <div className="space-y-5">
          <RangePanel
            title={{ en: "Fire safety range", bn: "ফায়ার সেফটি সামগ্রী" }}
            topic="Fire safety equipment"
            items={FIRE_RANGE}
            columns="sm:grid-cols-5 lg:grid-cols-7"
          />
          <RangePanel
            title={{ en: "Maintenance and repair", bn: "রক্ষণাবেক্ষণ ও মেরামত" }}
            topic="MRO items"
            items={MRO_RANGE}
            columns="sm:grid-cols-5 lg:grid-cols-9"
          />
        </div>
      </section>

      <div className="mt-11">
        <CollectionTiles />
      </div>

      {recent.length > 1 && (
        <section className="mt-11">
          <SectionHeading title={t({ en: "Recently viewed", bn: "সম্প্রতি দেখা" })} />
          <ProductCarousel products={recent} label={t({ en: "Recently viewed", bn: "সম্প্রতি দেখা" })} />
        </section>
      )}

      <div className="mt-11">
        <AboutText />
      </div>
    </div>
  );
}
