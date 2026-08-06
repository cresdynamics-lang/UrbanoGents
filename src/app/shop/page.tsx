import { StoreShell } from "@/components/store/StoreShell";
import { ProductGrid } from "@/components/store/ProductCard";
import {
  getActiveCategories,
  getProducts,
  getSiteSettings,
} from "@/lib/catalog";

export const dynamic = "force-dynamic";

export const metadata = { title: "Shop" };

export default async function ShopPage() {
  const [categories, settings, products] = await Promise.all([
    getActiveCategories(),
    getSiteSettings(),
    getProducts(),
  ]);

  return (
    <StoreShell categories={categories} settings={settings}>
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-10 md:py-14">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Shop</h1>
        <p className="text-[var(--color-text-muted)] text-sm mb-10">
          The full Urbano Gents catalogue.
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
