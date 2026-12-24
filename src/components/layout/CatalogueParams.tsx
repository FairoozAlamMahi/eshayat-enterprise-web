"use client";

import { createContext, Suspense, useContext, useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

type Params = { division: string | null; query: string };

const EMPTY: Params = { division: null, query: "" };
const Context = createContext<Params>(EMPTY);

function Reader({ onChange }: { onChange: (params: Params) => void }) {
  const onCatalogue = usePathname() === "/products";
  const search = useSearchParams();
  const division = onCatalogue ? search.get("division") : null;
  const query = onCatalogue ? search.get("q") ?? "" : "";

  useEffect(() => onChange({ division, query }), [division, query, onChange]);
  return null;
}

/**
 * Shares the catalogue's URL filters with the header. Only the empty Reader
 * waits for the URL, so the header is always part of the first HTML.
 */
export function CatalogueParams({ children }: { children: React.ReactNode }) {
  const [params, setParams] = useState(EMPTY);
  return (
    <Context.Provider value={params}>
      <Suspense>
        <Reader onChange={setParams} />
      </Suspense>
      {children}
    </Context.Provider>
  );
}

export const useCatalogueParams = () => useContext(Context);
