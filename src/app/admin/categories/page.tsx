import { prisma } from "@/lib/prisma";
import { upsertCategory, deleteCategory } from "@/lib/admin-actions";

export const dynamic = "force-dynamic";

export default async function AdminCategoriesPage() {
  const categories = await prisma.category.findMany({
    orderBy: { sortOrder: "asc" },
    include: { _count: { select: { products: true } } },
  });

  return (
    <div>
      <h1 className="font-[family-name:var(--font-syne)] text-2xl font-bold mb-6">
        Categories
      </h1>
      <p className="text-sm text-[var(--color-text-muted)] mb-6">
        Dynamic categories power the Shop mega-menu and footer — add freely without code changes.
      </p>

      <form
        action={upsertCategory}
        className="bg-white border border-black/5 p-5 mb-8 grid md:grid-cols-4 gap-3 items-end"
      >
        <label className="block md:col-span-2">
          <span className="text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
            New category name
          </span>
          <input
            name="name"
            required
            className="mt-1 w-full border border-black/15 px-3 py-2.5 text-sm"
            placeholder="e.g. Blazers"
          />
        </label>
        <label className="block">
          <span className="text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
            Sort order
          </span>
          <input
            name="sortOrder"
            type="number"
            defaultValue={categories.length + 1}
            className="mt-1 w-full border border-black/15 px-3 py-2.5 text-sm"
          />
        </label>
        <label className="inline-flex items-center gap-2 text-sm pb-2">
          <input type="checkbox" name="active" defaultChecked />
          Active
        </label>
        <button type="submit" className="btn-camel px-4 py-2.5 text-sm font-semibold md:col-span-4 md:w-fit">
          Add category
        </button>
      </form>

      <div className="bg-white border border-black/5 divide-y divide-black/5">
        {categories.map((c) => (
          <div key={c.id} className="p-4 flex flex-wrap items-center gap-4 justify-between">
            <div>
              <p className="font-medium">{c.name}</p>
              <p className="text-xs text-[var(--color-text-muted)]">
                /{c.slug} · {c._count.products} products ·{" "}
                {c.active ? "Active" : "Inactive"}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <form action={upsertCategory} className="flex flex-wrap gap-2 items-center">
                <input type="hidden" name="id" value={c.id} />
                <input
                  name="name"
                  defaultValue={c.name}
                  className="border border-black/15 px-2 py-1.5 text-sm"
                />
                <input
                  name="sortOrder"
                  type="number"
                  defaultValue={c.sortOrder}
                  className="w-20 border border-black/15 px-2 py-1.5 text-sm"
                />
                <label className="text-xs inline-flex items-center gap-1">
                  <input type="checkbox" name="active" defaultChecked={c.active} />
                  Active
                </label>
                <button type="submit" className="text-sm text-[var(--color-accent-camel)]">
                  Save
                </button>
              </form>
              <form
                action={async () => {
                  "use server";
                  await deleteCategory(c.id);
                }}
              >
                <button type="submit" className="text-sm text-[var(--color-sale-red)]">
                  Delete
                </button>
              </form>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
