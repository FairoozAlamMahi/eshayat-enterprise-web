import type { SVGProps } from "react";

const INK = "#1f2d4d";

export type CategoryIconName =
  | "lab-glassware"
  | "lab-consumables"
  | "ppe-products"
  | "industrial-safety"
  | "mro-items"
  | "general-supply"
  | "tender"
  | "catalogue"
  | "contact";

const ART: Record<CategoryIconName, React.ReactNode> = {
  "lab-glassware": (
    <>
      <path d="M11 4v8.4L4.3 24.3A2.5 2.5 0 0 0 6.5 28h13a2.5 2.5 0 0 0 2.2-3.7L15 12.4V4" fill="#fff" />
      <path d="M7.8 18h10.4l3.5 6.3a2.5 2.5 0 0 1-2.2 3.7h-13a2.5 2.5 0 0 1-2.2-3.7z" fill="#3a9bf4" stroke="none" />
      <path d="M11 4v8.4L4.3 24.3A2.5 2.5 0 0 0 6.5 28h13a2.5 2.5 0 0 0 2.2-3.7L15 12.4V4M9.2 4h7.6M7.8 18h10.4" fill="none" />
      <path d="M23.5 9v15a2.5 2.5 0 0 0 5 0V9" fill="#fff" />
      <path d="M23.5 15h5v9a2.5 2.5 0 0 1-5 0z" fill="#ef5b52" />
      <path d="M22.4 9h7.2" />
    </>
  ),
  "lab-consumables": (
    <>
      <path d="M5 12h9v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z" fill="#d98324" />
      <path d="M18 12h9v14a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2z" fill="#e4f0fd" />
      <rect x="4" y="5" width="11" height="6" rx="1.4" fill="#2f6be4" />
      <rect x="17" y="5" width="11" height="6" rx="1.4" fill="#2f6be4" />
      <path d="M5 17h5M5 21h5M18 17h5M18 21h5" />
    </>
  ),
  "ppe-products": (
    <>
      <path d="M5 21a11 11 0 0 1 22 0z" fill="#ffc428" />
      <path d="M13 11V7.5A1.5 1.5 0 0 1 14.500 6h3A1.500 1.500 0 0 1 19 7.500V21h-6z" fill="#ffd972" />
      <rect x="2.500" y="21" width="27" height="4.500" rx="2.200" fill="#f59f0a" />
    </>
  ),
  "industrial-safety": (
    <>
      <path d="M17 9c-6-1-9 2-9 8" fill="none" />
      <path d="M6.300 17h3.400l.8 5H5.500z" fill="#39455f" />
      <rect x="12" y="10" width="13" height="19" rx="4" fill="#e23a33" />
      <path d="M15.500 10V7.500h6V10" fill="#c9d1dc" />
      <path d="M14 7.500 23 4l3.500 1.500L21 7.500z" fill="#39455f" />
      <rect x="14.500" y="16" width="8" height="7" rx="1" fill="#fff" />
    </>
  ),
  "mro-items": (
    <>
      <path d="M6.500 4.500 4 7l4 5 2.500 1 11 11.500a2.300 2.300 0 0 0 3.300-3.300L13 10.500 12 8z" fill="#e23a33" />
      <path d="M27.500 8.500 23.500 12l-3-.5-.5-3L23.500 4.500a6 6 0 0 0-7.300 7.600L4.800 23.400a2.700 2.700 0 0 0 3.800 3.800L20 15.800a6 6 0 0 0 7.500-7.300z" fill="#b9c4d3" />
    </>
  ),
  "general-supply": (
    <>
      <path d="M3 9v17M29 17v9M3 22h26" />
      <path d="M3 17.500h26V22H3z" fill="#5a9af0" />
      <rect x="5.500" y="13" width="7" height="4.500" rx="1.500" fill="#fff" />
      <path d="M20 4h3.500v2.800h2.800v3.500h-2.800v2.800H20v-2.800h-2.800V6.800H20z" fill="#e23a33" />
    </>
  ),
  tender: (
    <>
      <rect x="6" y="5.500" width="20" height="23" rx="2.200" fill="#fff" />
      <rect x="11" y="3" width="10" height="5.500" rx="1.500" fill="#f5b52e" />
      <path d="m10 15 1.700 1.700L15 13.400M10 22l1.700 1.700L15 20.400M18.500 15.500H22M18.500 22.500H22" fill="none" />
    </>
  ),
  catalogue: (
    <>
      <path d="M4 7c4-1.800 8-1.500 12 1 4-2.500 8-2.800 12-1v18.500c-4-1.800-8-1.500-12 1-4-2.500-8-2.800-12-1z" fill="#fff" />
      <path d="M16 8c4-2.500 8-2.800 12-1v18.500c-4-1.800-8-1.500-12 1z" fill="#5a9af0" />
      <path d="M7.500 12c1.800-.4 3.500-.2 5.200.5M7.500 16.500c1.800-.4 3.500-.2 5.200.5" fill="none" />
    </>
  ),
  contact: (
    <>
      <path d="M10.500 4.500 6 6.800c-1 6 8.200 19 16.700 20.500l4.300-3.600-5.600-5.200-3.300 1.700c-2.600-1.800-4.500-4.500-5.200-7.200l3-2z" fill="#35b36b" />
      <path d="M19 5.500a8 8 0 0 1 7.500 7.500M18.500 9.500a4 4 0 0 1 4 4" fill="none" />
    </>
  ),
};

/** Small colour illustrations used in the category rail and menus. */
export function CategoryIcon({
  name,
  size = 22,
  ...props
}: { name: CategoryIconName; size?: number } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      stroke={INK}
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {ART[name]}
    </svg>
  );
}
