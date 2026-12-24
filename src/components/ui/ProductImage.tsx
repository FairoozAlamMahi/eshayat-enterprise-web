import Image from "next/image";
import type { Product } from "@/data/initialProducts";
import { productPhoto } from "@/data/productPhotos";

/** Product photo that fills its (relatively positioned) parent. */
export function ProductImage({
  product,
  sizes,
  priority,
  className = "",
  inset = "",
}: {
  product: Pick<Product, "image" | "title">;
  sizes: string;
  priority?: boolean;
  className?: string;
  /** Padding for cut-outs. Full-bleed photographs ignore it. */
  inset?: string;
}) {
  const photo = productPhoto(product);
  return (
    <Image
      src={photo.src}
      alt={product.title.en}
      fill
      sizes={sizes}
      priority={priority}
      className={`${photo.cover ? "object-cover" : `object-contain ${inset}`} ${className}`}
    />
  );
}
