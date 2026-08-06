import { StoreShell } from "@/components/store/StoreShell";
import { ProductGrid } from "@/components/store/ProductCard";
import {
  getActiveCategories,
  getProducts,
  getSiteSettings,
} from "@/lib/catalog";

export const dynamic = "force-dynamic";
export const metadata = { title: "Essentials" };

export default async function EssentialsPage() {
  const [categories, settings, all] = await Promise.all([
    getActiveCategories(),
    getSiteSettings(),
    getProducts({ take: 40 }),
  ]);

  const essentials = all.filter((p) => p.isBestSeller);
  const products = essentials.length ? essentials : all.slice(0, 12);

  return (
    <StoreShell categories={categories} settings={settings}>
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-10 md:py-14">
        <p className="text-[10px] tracking-[0.28em] uppercase text-[var(--color-accent-camel)] mb-2">
          Wardrobe anchors
        </p>
        <h1 className="font-[family-name:var(--font-cormorant)] text-4xl md:text-5xl font-medium mb-3">
          Essentials
        </h1>
        <p className="text-[var(--color-text-muted)] text-sm mb-10 max-w-xl tracking-[0.02em]">
          The quiet heroes — pieces men rebuy. Wear them twice a week and people
          still ask where you shop.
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
