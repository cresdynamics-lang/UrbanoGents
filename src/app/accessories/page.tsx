import { StoreShell } from "@/components/store/StoreShell";
import { ProductGrid } from "@/components/store/ProductCard";
import {
  getActiveCategories,
  getProducts,
  getSiteSettings,
} from "@/lib/catalog";

export const dynamic = "force-dynamic";
export const metadata = { title: "Accessories" };

export default async function AccessoriesPage() {
  const [categories, settings, sandals, cardigans] = await Promise.all([
    getActiveCategories(),
    getSiteSettings(),
    getProducts({ categorySlug: "sandals", take: 24 }),
    getProducts({ categorySlug: "cardigans", take: 12 }),
  ]);

  // Footwear + finishing layers that complete the look
  const seen = new Set<string>();
  const products = [...sandals, ...cardigans].filter((p) => {
    if (seen.has(p.id)) return false;
    seen.add(p.id);
    return true;
  });

  return (
    <StoreShell categories={categories} settings={settings}>
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-10 md:py-14">
        <p className="text-[10px] tracking-[0.28em] uppercase text-[var(--color-accent-camel)] mb-2">
          Finish the silhouette
        </p>
        <h1 className="font-[family-name:var(--font-cormorant)] text-4xl md:text-5xl font-medium mb-3">
          Accessories
        </h1>
        <p className="text-[var(--color-text-muted)] text-sm mb-10 max-w-xl tracking-[0.02em]">
          Sandals and layers that respect the outfit — warm-weather ease with a
          gentleman&apos;s finish.
        </p>
        <ProductGrid
          whatsappNumber={settings.whatsappNumber}
          products={products.map((p) => ({
            ...p,
            price: Number(p.price),
            salePrice: p.salePrice != null ? Number(p.salePrice) : null,
          }))}
        />
      </div>
    </StoreShell>
  );
}
