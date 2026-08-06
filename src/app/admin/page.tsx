import { prisma } from "@/lib/prisma";
import { formatKes } from "@/lib/utils";
import Link from "next/link";
import { startOfWeek, startOfMonth } from "date-fns";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const now = new Date();
  const weekStart = startOfWeek(now);
  const monthStart = startOfMonth(now);

  const [
    productCount,
    ordersWeek,
    ordersMonth,
    revenueMonth,
    lowStock,
    saleEntries,
    bestSellers,
  ] = await Promise.all([
    prisma.product.count({ where: { active: true } }),
    prisma.order.count({ where: { createdAt: { gte: weekStart } } }),
    prisma.order.count({ where: { createdAt: { gte: monthStart } } }),
    prisma.order.aggregate({
      where: {
        createdAt: { gte: monthStart },
        paymentStatus: "paid",
      },
      _sum: { total: true },
    }),
    prisma.productVariant.findMany({
      where: { stockQty: { lte: 3 } },
      include: { product: true },
      take: 10,
      orderBy: { stockQty: "asc" },
    }),
    prisma.saleEntry.findMany({
      include: { product: { include: { images: { take: 1 } } } },
      orderBy: { dateAdded: "desc" },
      take: 8,
    }),
    prisma.orderItem.groupBy({
      by: ["productName"],
      _sum: { quantity: true },
      orderBy: { _sum: { quantity: "desc" } },
      take: 5,
    }),
  ]);

  const cards = [
    { label: "Active products", value: String(productCount) },
    { label: "Orders this week", value: String(ordersWeek) },
    { label: "Orders this month", value: String(ordersMonth) },
    {
      label: "Paid revenue (month)",
      value: formatKes(Number(revenueMonth._sum.total || 0)),
    },
  ];

  return (
    <div>
      <h1 className="font-[family-name:var(--font-syne)] text-2xl font-bold mb-6">
        Dashboard
      </h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {cards.map((c) => (
          <div key={c.label} className="bg-white p-5 border border-black/5">
            <p className="text-xs uppercase tracking-wider text-[var(--color-text-muted)] mb-2">
              {c.label}
            </p>
            <p className="text-2xl font-bold">{c.value}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <section className="bg-white border border-black/5 p-5">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold">Low stock alerts</h2>
            <Link href="/admin/products" className="text-xs text-[var(--color-accent-camel)]">
              Products
            </Link>
          </div>
          {lowStock.length === 0 ? (
            <p className="text-sm text-[var(--color-text-muted)]">All stock healthy.</p>
          ) : (
            <ul className="space-y-2 text-sm">
              {lowStock.map((v) => (
                <li key={v.id} className="flex justify-between gap-3">
                  <span>
                    {v.product.name} — {v.size}/{v.colorName}
                  </span>
                  <span className="text-[var(--color-sale-red)] font-medium">
                    {v.stockQty} left
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="bg-white border border-black/5 p-5">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold">Sale catalogue</h2>
            <Link href="/admin/sale" className="text-xs text-[var(--color-accent-camel)]">
              Manage
            </Link>
          </div>
          {saleEntries.length === 0 ? (
            <p className="text-sm text-[var(--color-text-muted)]">No sale items.</p>
          ) : (
            <ul className="space-y-2 text-sm">
              {saleEntries.map((s) => (
                <li key={s.id} className="flex justify-between gap-3">
                  <span>{s.product.name}</span>
                  <span className="text-[var(--color-text-muted)]">
                    {s.runningOnAds ? "On ads" : "Not on ads"}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="bg-white border border-black/5 p-5 lg:col-span-2">
          <h2 className="font-semibold mb-4">Best sellers</h2>
          {bestSellers.length === 0 ? (
            <p className="text-sm text-[var(--color-text-muted)]">No sales data yet.</p>
          ) : (
            <ul className="space-y-2 text-sm">
              {bestSellers.map((b) => (
                <li key={b.productName} className="flex justify-between">
                  <span>{b.productName}</span>
                  <span className="font-medium">{b._sum.quantity || 0} sold</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
