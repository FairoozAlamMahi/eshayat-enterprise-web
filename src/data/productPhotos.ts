import type { Product } from "@/data/initialProducts";

export interface ProductPhoto {
  src: string;
  /** Full-bleed photograph. Everything else is a cut-out on white. */
  cover?: boolean;
}

const cutout = (name: string): ProductPhoto => ({
  src: `/images/photos/${name}.webp`,
});
const scene = (name: string): ProductPhoto => ({
  src: `/images/scenes/${name}.webp`,
  cover: true,
});

/**
 * The files in /images/products are finished posters with text on them, which
 * turn to noise at card size. This maps each poster to the product photo cut
 * out of it. The poster itself still appears in the product page gallery.
 *
 * Anything not listed here (for example a product added from the admin panel)
 * simply uses its own image.
 */
const PHOTOS: Record<string, ProductPhoto[]> = {
  "reagent-bottle.jpg": [cutout("reagent-bottles")],
  "volumetric-pipettes-class-a.jpg": [cutout("pipettes")],
  "micropipette.jpg": [cutout("micropipette")],
  "discovery-h-pipettes.jpg": [
    { src: "/images/products/discovery-h-pipettes.jpg", cover: true },
  ],
  "peristaltic-pump.jpg": [cutout("peristaltic-pump")],
  "lab-glassware-collection.jpg": [cutout("lab-set")],
  "autosampler-vials-2ml.jpg": [cutout("vials")],
  "petri-dishes-bkmam.jpg": [cutout("petri-dishes")],
  "kmn-heat-seal-reel.jpg": [cutout("heat-seal-reel")],
  "sintered-filter.jpg": [cutout("mesh-filter"), scene("sintered-filters")],
  "safety-shoes-runner.jpg": [cutout("runner-shoes")],
  "safety-shoes-trek.jpg": [cutout("trek-boot")],
  "autoclave-safety-shoe.jpg": [cutout("autoclave-shoes")],
  "electrical-gloves-1000v.jpg": [cutout("gloves-1000v")],
  "rubber-gloves.jpg": [cutout("rubber-gloves")],
  "respirator.jpg": [cutout("respirator"), cutout("respirator-filters")],
  "welding-face-shield.jpg": [cutout("welding-shield")],
  "safety-goggles-chemical.jpg": [cutout("goggles"), cutout("eyewear")],
  "ear-muff.jpg": [cutout("ear-muff")],
  "safety-helmet-en50365.jpg": [cutout("helmet-visor"), cutout("helmets")],
  "safety-vest.jpg": [cutout("safety-vest")],
  "full-body-safety-harness.jpg": [cutout("safety-harness")],
  "eyewash-station.jpg": [cutout("eyewash-shower")],
  "isolation-mat.jpg": [scene("switchgear-mat")],
  "fire-protection.jpg": [cutout("fire-suite"), cutout("fire-extinguisher")],
  "lithium-battery.jpg": [cutout("lithium-battery")],
  "schott-duran-caliper-kit.jpg": [scene("caliper-kit")],
  "hospital-patient-bed.jpg": [cutout("bed")],
  "field-safety.jpg": [scene("site-worker")],
};

const fileName = (path: string) => path.split("/").pop() || path;

/** The picture to use on cards, lists and thumbnails. */
export function productPhoto(product: Pick<Product, "image">): ProductPhoto {
  return PHOTOS[fileName(product.image)]?.[0] ?? { src: product.image };
}

/** Product photos first, then the original posters. */
export function productGallery(product: Product): ProductPhoto[] {
  const photos = PHOTOS[fileName(product.image)] ?? [];
  const posters = [product.image, ...(product.gallery ?? [])];
  const seen = new Set<string>();
  return [...photos, ...posters.map((src) => ({ src }) as ProductPhoto)].filter(
    ({ src }) => !seen.has(src) && Boolean(seen.add(src))
  );
}
