"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { BilingualText } from "@/data/divisions";
import { catalogueHref } from "@/data/categories";

interface Slide {
  id: string;
  background: string;
  light?: boolean;
  edge?: "hazard" | "ticks";
  title: BilingualText;
  text: BilingualText;
  link: { label: BilingualText; href: string };
  /** Products in white circles. `inset` sizes the photo inside its circle. */
  circles?: { src: string; inset: string }[];
  scene?: string;
  wide?: string;
}

const photo = (name: string) => `/images/photos/${name}.webp`;

const SLIDES: Slide[] = [
  {
    id: "wear",
    background: "#1550c4",
    edge: "hazard",
    title: {
      en: "Safety shoes, helmets and harnesses",
      bn: "সেফটি সুজ, হেলমেট ও হারনেস",
    },
    text: {
      en: "Steel-toe footwear, EN 50365 helmets and fall-arrest kits, by the pair or by the carton.",
      bn: "স্টিল-টো জুতা, EN 50365 হেলমেট ও ফল-অ্যারেস্ট কিট, জোড়া বা কার্টন হিসেবে।",
    },
    link: { label: { en: "See protective gear", bn: "পিপিই দেখুন" }, href: catalogueHref("ppe-products") },
    circles: [
      { src: photo("runner-shoes"), inset: "2% -5% -4% -5%" },
      { src: photo("helmet-visor"), inset: "2% 6% -5% 6%" },
      { src: photo("safety-harness"), inset: "-6% 8% -6% 8%" },
    ],
  },
  {
    id: "lab",
    background: "#0b2a63",
    edge: "ticks",
    title: {
      en: "Glassware and consumables for the lab",
      bn: "ল্যাবের গ্লাসওয়্যার ও কনজিউমেবলস",
    },
    text: {
      en: "Reagent bottles, micropipettes, autosampler vials and sterile petri dishes for QC and research.",
      bn: "কিউসি ও গবেষণার জন্য রিএজেন্ট বোতল, মাইক্রোপিপেট, অটোস্যাম্পলার ভায়াল ও স্টেরাইল পেট্রি ডিশ।",
    },
    link: { label: { en: "See lab glassware", bn: "ল্যাব গ্লাসওয়্যার দেখুন" }, href: catalogueHref("lab-glassware") },
    circles: [
      { src: photo("reagent-bottles"), inset: "10% 6% 6% 6%" },
      { src: photo("micropipette"), inset: "-7% 14% -7% 14%" },
      { src: photo("vials"), inset: "14%" },
    ],
  },
  {
    id: "fire",
    background: "#b3131a",
    title: {
      en: "Fire safety for factories and offices",
      bn: "কারখানা ও অফিসের অগ্নি নিরাপত্তা",
    },
    text: {
      en: "Extinguishers, hose reels, alarms, blankets and fire fighting suits, quoted as one list.",
      bn: "এক্সটিংগুইশার, হোস রিল, অ্যালার্ম, ব্ল্যাঙ্কেট ও ফায়ার স্যুট, সব এক কোটেশনে।",
    },
    link: {
      label: { en: "See fire safety", bn: "ফায়ার সেফটি দেখুন" },
      href: catalogueHref("industrial-safety", "fire-protection"),
    },
    circles: [
      { src: photo("fire-extinguisher"), inset: "-7% 8% -5% 8%" },
      { src: "/images/range/hose-reel.webp", inset: "13%" },
    ],
    scene: "/images/scenes/firefighter.webp",
  },
  {
    id: "hospital",
    background: "#d9e6fb",
    light: true,
    title: {
      en: "Hospital beds and ward furniture",
      bn: "হাসপাতালের বেড ও ওয়ার্ড ফার্নিচার",
    },
    text: {
      en: "Manual, semi-fowler and full-electric beds with trolleys, supplied against tenders or direct orders.",
      bn: "ম্যানুয়াল, সেমি-ফাউলার ও ফুল-ইলেকট্রিক বেড এবং ট্রলি, টেন্ডার বা সরাসরি অর্ডারে।",
    },
    link: { label: { en: "Hospital supply", bn: "হাসপাতাল সরবরাহ" }, href: "/institutional-supply" },
    wide: photo("bed"),
  },
];

export function HeroSlider() {
  const { t } = useLanguage();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing || held) return;
    const timer = setTimeout(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % SLIDES.length);
    }, 7000);
    return () => clearTimeout(timer);
  }, [playing, held, index]);

  const step = (by: number) => setIndex((i) => (i + by + SLIDES.length) % SLIDES.length);
  const arrow =
    "absolute top-1/2 z-10 hidden size-10 -translate-y-1/2 place-items-center rounded-full bg-white text-ink opacity-0 shadow-[0_2px_10px_rgb(0_0_0/0.2)] transition-opacity hover:text-brand focus-visible:opacity-100 group-hover/hero:opacity-100 sm:grid";

  return (
    <section
      aria-roledescription="carousel"
      aria-label={t({ en: "Highlights", bn: "হাইলাইটস" })}
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
      className="group/hero relative grid overflow-hidden rounded-card"
    >
      {SLIDES.map((slide, i) => {
        const active = i === index;
        return (
          <div
            key={slide.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${SLIDES.length}`}
            inert={!active}
            style={{ background: slide.background }}
            className={`relative col-start-1 row-start-1 flex min-h-[370px] flex-col overflow-hidden transition-opacity duration-500 sm:min-h-[300px] sm:flex-row sm:items-center xl:min-h-[340px] ${
              active ? "opacity-100" : "opacity-0"
            } ${slide.light ? "text-ink" : "text-white"}`}
          >
            <div className="relative z-[2] px-6 pt-7 sm:w-[46%] sm:shrink-0 sm:pb-[70px] sm:pl-10 sm:pr-4 sm:pt-9 lg:pl-[70px] xl:w-[45%]">
              <h2 className="text-[25px] font-bold leading-[1.18] sm:text-[30px] xl:text-[38px]">
                {t(slide.title)}
              </h2>
              <p className={`mt-3 max-w-[430px] text-[15px] xl:text-[16px] ${slide.light ? "text-body" : "text-white/90"}`}>
                {t(slide.text)}
              </p>
              <Link
                href={slide.link.href}
                className={`btn mt-5 rounded-full px-6 text-[14px] ${
                  slide.light ? "btn-brand" : "bg-white text-ink hover:bg-brand-tint"
                }`}
              >
                {t(slide.link.label)}
              </Link>
            </div>

            {slide.circles && (
              <div
                className={`relative z-[2] mt-auto flex justify-center gap-3 px-4 pb-[58px] pt-8 sm:my-auto sm:grow sm:gap-6 sm:px-0 sm:py-0 ${
                  slide.scene ? "sm:justify-start sm:pl-2" : "sm:justify-center sm:pr-6"
                }`}
              >
                {slide.circles.map((c, n) => (
                  <span
                    key={c.src}
                    className={`relative size-[98px] shrink-0 rounded-full bg-white sm:size-[136px] lg:size-[168px] xl:size-[214px] ${
                      n === 2 ? "sm:max-lg:hidden" : ""
                    }`}
                  >
                    <span className="absolute" style={{ inset: c.inset }}>
                      <Image
                        src={c.src}
                        alt=""
                        fill
                        sizes="230px"
                        priority={i === 0}
                        className="object-contain"
                      />
                    </span>
                  </span>
                ))}
              </div>
            )}

            {slide.scene && (
              <span className="absolute inset-y-0 right-0 hidden w-[31%] [clip-path:polygon(17%_0,100%_0,100%_100%,0_100%)] lg:block">
                <Image src={slide.scene} alt="" fill sizes="440px" className="object-cover object-[50%_18%]" />
              </span>
            )}

            {slide.wide && (
              <span className="relative mx-6 mb-12 mt-2 min-h-[140px] grow sm:absolute sm:inset-y-3 sm:left-[46%] sm:right-6 sm:m-0">
                <Image src={slide.wide} alt="" fill sizes="(min-width: 640px) 620px, 90vw" className="on-tint object-contain" />
              </span>
            )}

            {slide.edge === "hazard" && <span className="edge-hazard absolute inset-x-0 bottom-0 h-[10px]" />}
            {slide.edge === "ticks" && <span className="edge-ticks absolute inset-x-0 bottom-0 h-[15px]" />}
          </div>
        );
      })}

      <button type="button" onClick={() => step(-1)} aria-label={t({ en: "Previous slide", bn: "আগের স্লাইড" })} className={`${arrow} left-3`}>
        <ChevronLeft className="size-5" />
      </button>
      <button type="button" onClick={() => step(1)} aria-label={t({ en: "Next slide", bn: "পরের স্লাইড" })} className={`${arrow} right-3`}>
        <ChevronRight className="size-5" />
      </button>

      <div className="absolute bottom-[21px] left-1/2 z-10 flex -translate-x-1/2 items-center gap-1 rounded-full bg-white px-2 py-[2px] sm:left-10 sm:translate-x-0 lg:left-[70px]">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`${t({ en: "Slide", bn: "স্লাইড" })} ${i + 1}`}
            aria-current={i === index}
            className="group/dot grid h-6 w-5 place-items-center"
          >
            <span className="block size-2 rounded-full bg-[#b6c0d0] transition-colors group-hover/dot:bg-brand group-aria-[current=true]/dot:bg-brand" />
          </button>
        ))}
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? t({ en: "Pause slides", bn: "স্লাইড থামান" }) : t({ en: "Play slides", bn: "স্লাইড চালান" })}
          className="grid h-6 w-5 place-items-center text-quiet hover:text-brand"
        >
          {playing ? <Pause className="size-3" fill="currentColor" /> : <Play className="size-3" fill="currentColor" />}
        </button>
      </div>
    </section>
  );
}
