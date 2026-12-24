import type { Product } from "@/data/initialProducts";

const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Ranks products against a query. Every word must match somewhere. */
export function searchProducts(products: Product[], query: string): Product[] {
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return products;

  const scored: { product: Product; score: number }[] = [];
  for (const product of products) {
    const title = `${product.title.en} ${product.title.bn}`.toLowerCase();
    const model = `${product.brand} ${product.model}`.toLowerCase();
    const certs = (product.certifications || []).join(" ").toLowerCase();
    const body =
      `${product.shortDescription.en} ${product.shortDescription.bn}`.toLowerCase();

    let total = 0;
    for (const word of words) {
      // "shoes" should find "shoe" and the other way round.
      const stem = word.length > 4 ? word.replace(/(es|s)$/, "") : word;
      let score = 0;
      if (new RegExp(`(^|[\\s\\-(/])${escapeRegex(stem)}`).test(title)) score += 100;
      else if (title.includes(stem)) score += 70;
      if (model.includes(stem)) score += 40;
      if (certs.includes(stem)) score += 25;
      if (body.includes(stem)) score += 10;
      if (score === 0) {
        total = 0;
        break;
      }
      total += score;
    }
    if (total > 0) scored.push({ product, score: total });
  }

  return scored.sort((a, b) => b.score - a.score).map((s) => s.product);
}
