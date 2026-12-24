import Image from "next/image";
import type { ReactNode } from "react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

/** Vertical crop that keeps the subject of each tall photo inside the band. */
const FOCUS: Record<string, string> = {
  switchroom: "50% 20%",
  "switchgear-mat": "50% 45%",
  firefighter: "50% 15%",
  "site-worker": "50% 12%",
  "caliper-kit": "50% 20%",
};

/** Photo band at the top of inner pages: centred title, optional links below. */
export function PageHeader({
  title,
  crumbs,
  photo = "/images/scenes/switchroom.webp",
  children,
}: {
  title: string;
  crumbs?: { label: string; href?: string }[];
  photo?: string;
  children?: ReactNode;
}) {
  const focus = FOCUS[photo.split("/").pop()?.replace(".webp", "") ?? ""] ?? "50% 50%";
  return (
    <section className="on-brand relative isolate overflow-hidden bg-[#26331a] text-white">
      <Image src={photo} alt="" fill priority sizes="100vw" className="-z-20 object-cover" style={{ objectPosition: focus }} />
      <div className="absolute inset-0 -z-10 bg-[#18210e]/65" />
      <div className="wrap flex min-h-[210px] flex-col items-center justify-center py-9 text-center sm:min-h-[255px] sm:py-12">
        <h1 className="max-w-[900px] text-[32px] font-semibold leading-[1.12] sm:text-[46px] lg:text-[58px]">{title}</h1>
        {crumbs && <Breadcrumb items={crumbs} tone="light" className="mt-4 [&_ol]:justify-center" />}
        {children}
      </div>
    </section>
  );
}
