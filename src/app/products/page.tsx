import { Catalogue } from "@/components/products/Catalogue";

// Rendered per request so a shared link with filters arrives already filtered.
export const dynamic = "force-dynamic";

export default function ProductsPage() {
  return <Catalogue />;
}
