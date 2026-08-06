import Image from "next/image";
import { prisma } from "@/lib/prisma";
import {
  addToSale,
  removeFromSale,
  toggleSaleAds,
} from "@/lib/admin-actions";
import { formatKes } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminSalePage() {
  const [entries, available] = await Promise.all([
    prisma.saleEntry.findMany({
      include: {
        product: {
          include: { images: { orderBy: { sortOrder: "asc" }, take: 1 } },
        },
      },
      orderBy: { dateAdded: "desc" },
    }),
    prisma.product.findMany({
      where: { active: true, saleEntry: null },
      orderBy: { name: "asc" },
      select: { id: true, name: true },
    }),
  ]);

  return (
    <div>
      <h1 className="font-[family-name:var(--font-syne)] text-2xl font-bold mb-2">
        Sale Catalogue
      </h1>
      <p className="text-sm text-[var(--color-text-muted)] mb-6 max-w-2xl">
        Curate what appears on the public Sale page and homepage Sale/Trending row.
        These products checkout via WhatsApp.
      </p>

      <form
        action={async (fd) => {
          "use server";
          const productId = String(fd.get("productId") || "");
          if (productId) await addToSale(productId);
        }}
        className="bg-white border border-black/5 p-5 mb-8 flex flex-wrap gap-3 items-end"
      >
        <label className="block flex-1 min-w-[200px]">
          <span className="text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
            Add product to sale
          </span>
          <select
            name="productId"
            required
            className="mt-1 w-full border border-black/15 px-3 py-2.5 text-sm"
            defaultValue=""
          >
            <option value="" disabled>
              Select product…
            </option>
            {available.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </label>
        <button type="submit" className="btn-camel px-4 py-2.5 text-sm font-semibold">
          Add to Sale
        </button>
      </form>

      <div className="space-y-3">
        {entries.map((e) => (
          <div
            key={e.id}
            className="bg-white border border-black/5 p-4 flex flex-wrap gap-4 items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <div className="relative h-16 w-14 bg-[var(--color-bg-offwhite)] overflow-hidden">
                <Image
                  src={e.adImageUrl || e.product.images[0]?.url || "/logo.jpg"}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="56px"
                />
              </div>
              <div>
                <p className="font-medium">{e.product.name}</p>
                <p className="text-xs text-[var(--color-text-muted)]">
                  {formatKes(Number(e.product.salePrice ?? e.product.price))} · Added{" "}
                  {e.dateAdded.toLocaleDateString()}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <form
                action={async () => {
                  "use server";
                  await toggleSaleAds(e.productId, !e.runningOnAds);
                }}
              >
                <button
                  type="submit"
                  className={`text-xs font-semibold px-2 py-1 ${
                    e.runningOnAds
                      ? "bg-[var(--color-accent-camel)]/15 text-[var(--color-camel-dark)]"
                      : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {e.runningOnAds ? "Running on ads" : "Not on ads"}
                </button>
              </form>
              <form
                action={async () => {
                  "use server";
                  await removeFromSale(e.productId);
                }}
              >
                <button type="submit" className="text-sm text-[var(--color-sale-red)]">
                  Remove
                </button>
              </form>
            </div>
          </div>
        ))}
        {entries.length === 0 && (
          <p className="text-[var(--color-text-muted)] text-sm py-8 text-center">
            No products in the sale catalogue.
          </p>
        )}
      </div>
    </div>
  );
}
