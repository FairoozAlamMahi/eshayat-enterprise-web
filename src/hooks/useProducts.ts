"use client";

import { useEffect, useState } from "react";
import { INITIAL_PRODUCTS, Product } from "@/data/initialProducts";

const MAX_AGE = 60_000;
let cached: Product[] | null = null;
let cachedAt = 0;
let pending: Promise<Product[] | null> | null = null;

function load(): Promise<Product[] | null> {
  if (cached && Date.now() - cachedAt < MAX_AGE) return Promise.resolve(cached);
  pending ??= fetch("/api/products")
    .then((r) => r.json())
    .then((d) => {
      if (Array.isArray(d?.products) && d.products.length > 0) {
        cached = d.products as Product[];
        cachedAt = Date.now();
      }
      return cached;
    })
    .catch(() => cached)
    .finally(() => {
      pending = null;
    });
  return pending;
}

/**
 * Live product list. Starts from the bundled list so pages render at once,
 * then swaps in whatever the admin panel last saved. One request is shared by
 * every component that asks within a minute.
 */
export function useProducts(): Product[] {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);

  useEffect(() => {
    let mounted = true;
    load().then((list) => {
      if (mounted && list) setProducts(list);
    });
    return () => {
      mounted = false;
    };
  }, []);

  return products;
}
