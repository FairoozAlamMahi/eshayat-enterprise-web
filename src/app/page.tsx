"use client";

import { useMemo } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useProducts } from "@/hooks/useProducts";
import { productPhoto } from "@/data/productPhotos";
import { FIRE_RANGE, MRO_RANGE } from "@/data/ranges";
import type { Product } from "@/data/initialProducts";
import { HeroSlider } from "@/components/home/HeroSlider";
import {
  BedPromo,
  BuyerFeatures,
  CategoryTiles,
  HeightPromo,
  IntroBand,
  PhotoBanners,
  ServiceRow,
  TallBanners,
} from "@/components/home/HomeSections";
import { ProductTabs } from "@/components/home/ProductTabs";
import { RangeLink, RangeRow } from "@/components/home/RangeRow";
import { ShowcaseBox, SidePanel } from "@/components/home/Showcase";
import { AskTile } from "@/components/products/AskTile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { getCustomSourcingWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/trackClient";

/** Snapshots go last; cut-out photos carry the front page. */
const cutoutsFirst = (a: Product, b: Product) =>
  Number(productPhoto(a).cover ?? false) - Number(productPhoto(b).cover ?? false);

const range = (...ids: string[]) =>
  ids.flatMap((id) => FIRE_RANGE.find((item) => item.id === id) ?? []);

export default function HomePage() {
  const { t, lang } = useLanguage();
  const products = useProducts();

  const picks = useMemo(() => {
    const sub = (...ids: string[]) =>
      ids.flatMap((id) => products.filter((p) => p.subcategoryId === id));
    const slugs = (...list: string[]) =>
      list.flatMap((slug) => products.find((p) => p.slug === slug) ?? []);

    const harness = slugs("full-body-fall-arrest-safety-harness-with-lanyard");
    return {
      showcase: slugs(
        "stainless-steel-emergency-safety-shower-and-eyewash-station",
        "full-body-fall-arrest-safety-harness-with-lanyard",
        "fire-blankets-cabinets-extinguishers-and-firefighting-gear"
      ),
      headBody: sub("respiratory-masks", "head-body-fall", "eye-face-hearing")
        .filter((p) => !harness.includes(p))
        .slice(0, 6),
      plant: [
        ...sub("hand-protection"),
        ...products.filter((p) => p.divisionId === "industrial-safety"),
        ...harness,
      ].slice(0, 6),
      electrical: slugs(
        "1000v-electrical-insulating-safety-gloves",
        "high-voltage-electrical-switchboard-isolation-mat"
      ),
      glassware: products
        .filter((p) => p.divisionId === "lab-glassware")
        .sort(cutoutsFirst)
        .slice(0, 6),
      consumables: products.filter((p) => p.divisionId === "lab-consumables").slice(0, 6),
      tools: products.filter((p) => p.divisionId === "mro-items"),
      sterile: slugs(
        "kmn-medical-sterilization-heat-seal-reel-300mm-200m",
        "autoclave-cleanroom-pharma-safety-shoes",
        "sterile-polystyrene-petri-dishes-bkmam-labshark"
      ),
      shoes: sub("safety-footwear").slice(0, 7),
      gloves: sub("hand-protection").slice(0, 6),
    };
  }, [products]);

  const askText = {
    en: "Send a model number or photo. We source other brands and sizes to order.",
    bn: "মডেল নম্বর বা ছবি পাঠান। অন্য ব্র্যান্ড ও সাইজ আমরা অর্ডারে সংগ্রহ করি।",
  };

  return (
    <div>
      <HeroSlider />

      <div className="wrap space-y-14 pt-5 sm:space-y-[72px]">
        <IntroBand />
        <BuyerFeatures />

        <div className="grid gap-x-7 gap-y-12 lg:grid-cols-[minmax(0,40fr)_minmax(0,60fr)] xl:grid-cols-[minmax(0,47fr)_minmax(0,53fr)]">
          <ShowcaseBox title={t({ en: "Showcase", bn: "শোকেস" })} products={picks.showcase} />
          <ProductTabs
            group="safety"
            title={t({ en: "Safety", bn: "সেফটি" })}
            tabs={[
              { id: "head", label: t({ en: "Head and body", bn: "মাথা ও শরীর" }), products: picks.headBody },
              { id: "plant", label: t({ en: "Plant safety", bn: "প্ল্যান্ট সেফটি" }), products: picks.plant },
            ]}
          />
        </div>

        <div className="grid lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <HeightPromo />
          <SidePanel
            title={t({ en: "Electrical safety", bn: "ইলেকট্রিক্যাল সেফটি" })}
            text={t({ en: "For switchrooms and live work", bn: "সুইচরুম ও লাইভ কাজের জন্য" })}
            products={picks.electrical}
          />
        </div>

        <ServiceRow />

        <div className="grid gap-x-7 gap-y-12 lg:grid-cols-[minmax(0,60fr)_minmax(0,40fr)] xl:grid-cols-[minmax(0,53fr)_minmax(0,47fr)]">
          <ProductTabs
            group="lab"
            title={t({ en: "Laboratory", bn: "ল্যাবরেটরি" })}
            tabs={[
              { id: "glass", label: t({ en: "Glass and pipettes", bn: "গ্লাস ও পিপেট" }), products: picks.glassware },
              {
                id: "consumables",
                label: t({ en: "Consumables", bn: "কনজিউমেবলস" }),
                products: picks.consumables,
                tile: (
                  <AskTile
                    topic="Lab consumables"
                    title={t({ en: "Need another size or grade?", bn: "অন্য সাইজ বা গ্রেড লাগবে?" })}
                    text={t(askText)}
                  />
                ),
              },
            ]}
          />
          <ShowcaseBox title={t({ en: "Tools and batteries", bn: "টুলস ও ব্যাটারি" })} products={picks.tools} />
        </div>

        <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div className="grid max-lg:order-last">
            <SidePanel
              title={t({ en: "Sterile supply", bn: "স্টেরাইল সামগ্রী" })}
              text={t({ en: "For CSSD, OT and cleanroom", bn: "সিএসএসডি, ওটি ও ক্লিনরুমের জন্য" })}
              products={picks.sterile}
            />
          </div>
          <BedPromo />
        </div>

        <RangeRow
          group="fire"
          title={t({ en: "Fire safety", bn: "ফায়ার সেফটি" })}
          tabs={[
            { id: "all", label: t({ en: "All", bn: "সব" }), items: FIRE_RANGE },
            {
              id: "fight",
              label: t({ en: "Fire fighting", bn: "অগ্নিনির্বাপণ" }),
              items: range("fire-extinguisher", "hose-reel", "hydrant", "fire-blanket", "fire-axe"),
            },
            {
              id: "wear",
              label: t({ en: "Clothing", bn: "পোশাক" }),
              items: range("fire-suit", "fire-helmet", "fire-gloves", "fire-boots", "escape-mask"),
            },
            {
              id: "escape",
              label: t({ en: "Alarm and escape", bn: "অ্যালার্ম ও নির্গমন" }),
              items: range("fire-alarm", "emergency-light", "exit-sign", "escape-ladder", "escape-mask"),
            },
          ]}
        />

        <PhotoBanners />

        <div className="grid gap-x-7 gap-y-12 lg:grid-cols-[270px_minmax(0,1fr)]">
          <TallBanners />
          <div className="min-w-0">
            <ProductTabs
              group="wear"
              title={t({ en: "Feet and hands", bn: "পা ও হাত" })}
              columns={4}
              tabs={[
                {
                  id: "shoes",
                  label: t({ en: "Shoes", bn: "সুজ" }),
                  products: picks.shoes,
                  tile: (
                    <AskTile
                      topic="Safety shoes"
                      image="/images/photos/safety-shoes-black.webp"
                      title={t({ en: "Another shoe brand?", bn: "অন্য ব্র্যান্ডের সুজ?" })}
                      text={t({ en: "We supply 20+ brands. Send the model and sizes.", bn: "২০+ ব্র্যান্ড সরবরাহ করি। মডেল ও সাইজ পাঠান।" })}
                    />
                  ),
                },
                {
                  id: "gloves",
                  label: t({ en: "Gloves", bn: "গ্লাভস" }),
                  products: picks.gloves,
                  tile: (
                    <AskTile
                      topic="Safety gloves"
                      title={t({ en: "Looking for another glove?", bn: "অন্য গ্লাভস খুঁজছেন?" })}
                      text={t(askText)}
                    />
                  ),
                },
              ]}
            />
            <section className="mt-11">
              <SectionHeading title={t({ en: "Maintenance supplies", bn: "রক্ষণাবেক্ষণ সামগ্রী" })} />
              <ul className="grid grid-cols-3 gap-x-2 gap-y-6 sm:grid-cols-5 sm:gap-x-4">
                {MRO_RANGE.map((item) => (
                  <li key={item.id}>
                    <RangeLink item={item} sizes="150px" />
                  </li>
                ))}
                <li className="hidden sm:block">
                  <a
                    href={getCustomSourcingWhatsAppUrl("MRO items", lang)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent({ type: "whatsapp_click" })}
                    className="group block text-center"
                  >
                    <span className="mx-auto grid aspect-square w-full max-w-[150px] place-items-center">
                      <WhatsAppIcon className="size-12 text-leaf" />
                    </span>
                    <span className="mt-2 block text-[14px] font-semibold leading-snug text-ink group-hover:text-brand">
                      {t({ en: "Ask for MRO prices", bn: "এমআরও দর জানুন" })}
                    </span>
                  </a>
                </li>
              </ul>
            </section>
          </div>
        </div>
      </div>

      <div className="mt-14 sm:mt-[72px]">
        <CategoryTiles />
      </div>
    </div>
  );
}
