"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { catalogueHref } from "@/data/categories";
import type { BilingualText } from "@/data/divisions";

const SLIDES: {
  id: string;
  photo: string;
  position: string;
  crop?: string;
  title: BilingualText;
  text: BilingualText;
  href: string;
  link: BilingualText;
}[] = [
  {
    id: "plant",
    photo: "/images/scenes/switchgear-mat.webp",
    position: "50% 42%",
    // On phones, move in past the warning sign that sits behind the headline.
    crop: "max-sm:origin-bottom-left max-sm:scale-[1.6]",
    title: { en: "Safety equipment for factories and sites", bn: "কারখানা ও সাইটের সেফটি সামগ্রী" },
    text: {
      en: "Shoes, helmets, harnesses, insulating mats and emergency showers.",
      bn: "সেফটি সুজ, হেলমেট, হারনেস, ইনসুলেটিং ম্যাট ও ইমার্জেন্সি শাওয়ার।",
    },
    href: catalogueHref("ppe-products"),
    link: { en: "Safety products", bn: "সেফটি পণ্য" },
  },
  {
    id: "lab",
    photo: "/images/scenes/cleanroom.webp",
    position: "50% 56%",
    title: { en: "Laboratory and cleanroom supplies", bn: "ল্যাবরেটরি ও ক্লিনরুম সামগ্রী" },
    text: {
      en: "Borosilicate glassware, pipettes, vials, filters and sterilization reels.",
      bn: "বোরোসিলিকেট গ্লাসওয়্যার, পিপেট, ভায়াল, ফিল্টার ও স্টেরিলাইজেশন রিল।",
    },
    href: catalogueHref("lab-glassware"),
    link: { en: "Lab products", bn: "ল্যাব পণ্য" },
  },
  {
    id: "fire",
    photo: "/images/scenes/firefighter.webp",
    position: "50% 88%",
    title: { en: "Fire safety for offices and plants", bn: "অফিস ও কারখানার ফায়ার সেফটি" },
    text: {
      en: "Extinguishers, hose reels, alarms, blankets and fire fighting suits.",
      bn: "এক্সটিংগুইশার, হোস রিল, অ্যালার্ম, ব্ল্যাঙ্কেট ও ফায়ার ফাইটিং স্যুট।",
    },
    href: catalogueHref("industrial-safety"),
    link: { en: "Fire safety", bn: "ফায়ার সেফটি" },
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
    "pointer-events-auto grid h-14 w-9 place-items-center text-white/85 hover:text-white focus-visible:outline-white sm:w-14";

  return (
    <section
      aria-roledescription="carousel"
      aria-label={t({ en: "Highlights", bn: "হাইলাইটস" })}
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
      className="relative grid overflow-hidden bg-[#1b2212] text-white"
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
            className={`relative isolate col-start-1 row-start-1 h-[360px] transition-opacity duration-500 sm:h-[390px] ${
              active ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={slide.photo}
              alt=""
              fill
              priority={i === 0}
              sizes="(min-width: 900px) 100vw, 900px"
              style={{ objectPosition: slide.position }}
              className={`-z-20 object-cover ${slide.crop ?? ""}`}
            />
            <span className="absolute inset-0 -z-10 bg-[#12180b]/66" />
            {/* From 1360px up the open category list covers the left of the banner. */}
            <div className="wrap h-full min-[1360px]:pl-[300px]">
              <div className="mx-auto flex h-full max-w-[640px] flex-col items-center justify-center px-9 pb-7 text-center sm:px-10">
                <h2 className="text-[30px] font-bold leading-[1.12] sm:text-[42px] xl:text-[46px]">{t(slide.title)}</h2>
                <p className="mt-3 max-w-[460px] text-balance text-[16px] leading-[1.5] sm:text-[18px]">{t(slide.text)}</p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <Link href="/contact" className="btn btn-lime min-h-[42px] px-6 text-[14px] focus-visible:outline-white">
                    {t({ en: "Get a quote", bn: "কোটেশন নিন" })}
                  </Link>
                  <Link
                    href={slide.href}
                    className="btn min-h-[42px] border-2 border-white px-6 text-[14px] text-white hover:bg-white hover:text-ink focus-visible:outline-white"
                  >
                    {t(slide.link)}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      <div className="pointer-events-none absolute inset-0 z-10 mx-auto max-w-[1252px] min-[1360px]:pl-[290px]">
        <div className="flex h-full items-center justify-between">
          <button type="button" onClick={() => step(-1)} aria-label={t({ en: "Previous slide", bn: "আগের স্লাইড" })} className={arrow}>
            <ChevronLeft className="size-8" strokeWidth={1.5} />
          </button>
          <button type="button" onClick={() => step(1)} aria-label={t({ en: "Next slide", bn: "পরের স্লাইড" })} className={arrow}>
            <ChevronRight className="size-8" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <div className="wrap pointer-events-none absolute inset-x-0 bottom-3 z-10 flex justify-center min-[1360px]:pl-[300px]">
        <div className="pointer-events-auto flex items-center">
          {SLIDES.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`${t({ en: "Slide", bn: "স্লাইড" })} ${i + 1}`}
              aria-current={i === index}
              className="group/dot grid size-7 place-items-center focus-visible:outline-white"
            >
              <span className="block size-[10px] rounded-full border-2 border-white group-aria-[current=true]/dot:bg-white" />
            </button>
          ))}
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? t({ en: "Pause slides", bn: "স্লাইড থামান" }) : t({ en: "Play slides", bn: "স্লাইড চালান" })}
            className="grid size-7 place-items-center focus-visible:outline-white"
          >
            {playing ? <Pause className="size-[13px]" fill="currentColor" /> : <Play className="size-[13px]" fill="currentColor" />}
          </button>
        </div>
      </div>
    </section>
  );
}
