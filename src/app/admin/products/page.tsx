import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { formatKes } from "@/lib/utils";
import { toggleProductActive, deleteProduct } from "@/lib/admin-actions";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string; sale?: string }>;
}) {
  const sp = await searchParams;
  const products = await prisma.product.findMany({
    where: {
      ...(sp.q
        ? { name: { contains: sp.q, mode: "insensitive" } }
        : {}),
      ...(sp.category
        ? { categories: { some: { categoryId: sp.category } } }
        : {}),
      ...(sp.sale === "1" ? { saleEntry: { isNot: null } } : {}),
    },
    include: {
      images: { orderBy: { sortOrder: "asc" }, take: 1 },
      categories: { include: { category: true } },
      variants: true,
      saleEntry: true,
    },
    orderBy: { updatedAt: "desc" },
  });
  const categories = await prisma.category.findMany({ orderBy: { sortOrder: "asc" } });

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h1 className="font-[family-name:var(--font-syne)] text-2xl font-bold">
          Products
        </h1>
        <Link
          href="/admin/products/new"
          className="btn-camel px-4 py-2.5 text-sm font-semibold"
        >
          Add product
        </Link>
      </div>

      <form className="flex flex-wrap gap-3 mb-6">
        <input
          name="q"
          defaultValue={sp.q}
          placeholder="Search…"
          className="border border-black/15 px-3 py-2 text-sm bg-white"
        />
        <select
          name="category"
          defaultValue={sp.category || ""}
          className="border border-black/15 px-3 py-2 text-sm bg-white"
        >
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <label className="inline-flex items-center gap-2 text-sm bg-white border border-black/15 px-3 py-2">
          <input type="checkbox" name="sale" value="1" defaultChecked={sp.sale === "1"} />
          On sale
        </label>
        <button type="submit" className="px-4 py-2 text-sm border border-black/20 bg-white">
          Filter
        </button>
      </form>

      <div className="bg-white border border-black/5 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-[var(--color-bg-offwhite)] text-left text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
            <tr>
              <th className="p-3">Product</th>
              <th className="p-3">Category</th>
              <th className="p-3">Price</th>
              <th className="p-3">Stock</th>
              <th className="p-3">Status</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => {
              const stock = p.variants.reduce((s, v) => s + v.stockQty, 0);
              return (
                <tr key={p.id} className="border-t border-black/5">
                  <td className="p-3">
                    <div className="flex items-center gap-3">
                      <div className="relative h-12 w-10 bg-[var(--color-bg-offwhite)] overflow-hidden shrink-0">
                        <Image
                          src={p.images[0]?.url || "/logo.jpg"}
                          alt=""
                          fill
                          className="object-cover"
                          sizes="40px"
                        />
                      </div>
                      <div>
                        <Link
                          href={`/admin/products/${p.id}`}
                          className="font-medium hover:text-[var(--color-accent-camel)]"
                        >
                          {p.name}
                        </Link>
                        {p.saleEntry && (
                          <span className="ml-2 text-[10px] uppercase tracking-wider text-[var(--color-sale-red)] font-semibold">
                            Sale
                          </span>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="p-3 text-[var(--color-text-muted)]">
                    {p.categories.map((c) => c.category.name).join(", ") || "—"}
                  </td>
                  <td className="p-3">{formatKes(Number(p.price))}</td>
                  <td className="p-3">
                    <span className={stock <= 5 ? "text-[var(--color-sale-red)]" : ""}>
                      {stock}
                    </span>
                  </td>
                  <td className="p-3">
                    <form
                      action={async () => {
                        "use server";
                        await toggleProductActive(p.id, !p.active);
                      }}
                    >
                      <button
                        type="submit"
                        className={`text-xs font-semibold px-2 py-1 ${
                          p.active
                            ? "bg-green-50 text-green-700"
                            : "bg-gray-100 text-gray-500"
                        }`}
                      >
                        {p.active ? "Active" : "Inactive"}
                      </button>
                    </form>
                  </td>
                  <td className="p-3 text-right space-x-2">
                    <Link
                      href={`/admin/products/${p.id}`}
                      className="text-[var(--color-accent-camel)]"
                    >
                      Edit
                    </Link>
                    <form
                      action={async () => {
                        "use server";
                        await deleteProduct(p.id);
                      }}
                      className="inline"
                    >
                      <button type="submit" className="text-[var(--color-sale-red)]">
                        Delete
                      </button>
                    </form>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {products.length === 0 && (
          <p className="p-8 text-center text-[var(--color-text-muted)]">No products found.</p>
        )}
      </div>
    </div>
  );
}
