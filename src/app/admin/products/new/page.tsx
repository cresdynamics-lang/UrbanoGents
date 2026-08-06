import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { ProductForm } from "@/components/admin/ProductForm";

export const dynamic = "force-dynamic";

export default async function NewProductPage() {
  const categories = await prisma.category.findMany({
    orderBy: { sortOrder: "asc" },
  });

  return (
    <div>
      <div className="mb-6">
        <Link href="/admin/products" className="text-sm text-[var(--color-text-muted)]">
          ← Products
        </Link>
        <h1 className="font-[family-name:var(--font-syne)] text-2xl font-bold mt-2">
          Add product
        </h1>
      </div>
      <ProductForm categories={categories} />
    </div>
  );
}
