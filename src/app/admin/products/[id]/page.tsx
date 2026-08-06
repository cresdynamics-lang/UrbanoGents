import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ProductForm } from "@/components/admin/ProductForm";

export const dynamic = "force-dynamic";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [product, categories] = await Promise.all([
    prisma.product.findUnique({
      where: { id },
      include: {
        images: { orderBy: { sortOrder: "asc" } },
        variants: true,
        categories: true,
      },
    }),
    prisma.category.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);
  if (!product) notFound();

  return (
    <div>
      <div className="mb-6">
        <Link href="/admin/products" className="text-sm text-[var(--color-text-muted)]">
          ← Products
        </Link>
        <h1 className="font-[family-name:var(--font-syne)] text-2xl font-bold mt-2">
          Edit product
        </h1>
      </div>
      <ProductForm
        categories={categories}
        initial={{
          id: product.id,
          name: product.name,
          description: product.description,
          fabricCare: product.fabricCare,
          price: Number(product.price),
          salePrice: product.salePrice != null ? Number(product.salePrice) : null,
          isNewArrival: product.isNewArrival,
          isBestSeller: product.isBestSeller,
          active: product.active,
          categoryIds: product.categories.map((c) => c.categoryId),
          images: product.images.map((i) => i.url),
          variants: product.variants.map((v) => ({
            size: v.size,
            colorName: v.colorName,
            colorHex: v.colorHex,
            stockQty: v.stockQty,
          })),
        }}
      />
    </div>
  );
}
