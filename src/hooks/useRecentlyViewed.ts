"use client";

import { useEffect, useState } from "react";

const KEY = "eshayat_recent";
const LIMIT = 8;

function read(): string[] {
  try {
    const list = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(list) ? list.filter((s) => typeof s === "string") : [];
  } catch {
    return [];
  }
}

export function rememberProduct(slug: string) {
  try {
    localStorage.setItem(
      KEY,
      JSON.stringify([slug, ...read().filter((s) => s !== slug)].slice(0, LIMIT))
    );
  } catch {
    // Storage can be blocked; the list is a convenience only.
  }
}

/** Slugs of products this visitor opened, newest first. */
export function useRecentlyViewed(): string[] {
  const [slugs, setSlugs] = useState<string[]>([]);
  useEffect(() => setSlugs(read()), []);
  return slugs;
}
