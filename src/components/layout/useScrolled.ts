"use client";

import { useEffect, useState } from "react";

/** True once the page has moved further than `offset` pixels. */
export function useScrolled(offset: number): boolean {
  const [past, setPast] = useState(false);
  useEffect(() => {
    const read = () => setPast(window.scrollY > offset);
    read();
    window.addEventListener("scroll", read, { passive: true });
    return () => window.removeEventListener("scroll", read);
  }, [offset]);
  return past;
}
