import { StoreShell } from "@/components/store/StoreShell";
import { ProductGrid } from "@/components/store/ProductCard";
import {
  getActiveCategories,
  getProducts,
  getSiteSettings,
} from "@/lib/catalog";

export const dynamic = "force-dynamic";
export const metadata = { title: "Sale" };

export default async function SalePage() {
  const [categories, settings, products] = await Promise.all([
    getActiveCategories(),
    getSiteSettings(),
    getProducts({ onSale: true }),
  ]);

  return (
    <StoreShell categories={categories} settings={settings}>
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-10 md:py-14">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Sale</h1>
        <p className="text-[var(--color-text-muted)] text-sm mb-2 max-w-xl">
          Curated pieces currently featured in our campaigns. Tap Order via
          WhatsApp to message the business directly.
        </p>
        <p className="text-[var(--color-accent-camel)] text-xs font-semibold tracking-wider uppercase mb-10">
          Order via WhatsApp only
        </p>
        <ProductGrid
          whatsappNumber={settings.whatsappNumber}
          whatsappOrder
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
