import { notFound } from "next/navigation";
import { StoreShell } from "@/components/store/StoreShell";
import { ProductGrid } from "@/components/store/ProductCard";
import {
  getActiveCategories,
  getProducts,
  getSiteSettings,
} from "@/lib/catalog";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const category = await prisma.category.findFirst({
    where: { slug, active: true },
  });
  if (!category) notFound();

  const [categories, settings, products] = await Promise.all([
    getActiveCategories(),
    getSiteSettings(),
    getProducts({ categorySlug: slug }),
  ]);

  return (
    <StoreShell categories={categories} settings={settings}>
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-10 md:py-14">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">{category.name}</h1>
        <p className="text-[var(--color-text-muted)] text-sm mb-10">
          {products.length} piece{products.length === 1 ? "" : "s"}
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
