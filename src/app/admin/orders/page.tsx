import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatKes } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; channel?: string }>;
}) {
  const sp = await searchParams;
  const orders = await prisma.order.findMany({
    where: {
      ...(sp.status ? { status: sp.status as never } : {}),
      ...(sp.channel ? { channel: sp.channel as never } : {}),
    },
    include: { items: true },
    orderBy: { createdAt: "desc" },
    take: 100,
  });

  return (
    <div>
      <h1 className="font-[family-name:var(--font-syne)] text-2xl font-bold mb-6">
        Orders
      </h1>
      <form className="flex flex-wrap gap-3 mb-6">
        <select
          name="status"
          defaultValue={sp.status || ""}
          className="border border-black/15 px-3 py-2 text-sm bg-white"
        >
          <option value="">All statuses</option>
          {["NEW", "CONFIRMED", "FULFILLED", "COMPLETED", "CANCELLED"].map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <select
          name="channel"
          defaultValue={sp.channel || ""}
          className="border border-black/15 px-3 py-2 text-sm bg-white"
        >
          <option value="">All channels</option>
          <option value="CHECKOUT">Checkout</option>
          <option value="WHATSAPP">WhatsApp</option>
        </select>
        <button type="submit" className="px-4 py-2 text-sm border border-black/20 bg-white">
          Filter
        </button>
      </form>

      <div className="bg-white border border-black/5 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-[var(--color-bg-offwhite)] text-left text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
            <tr>
              <th className="p-3">Order</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Items</th>
              <th className="p-3">Total</th>
              <th className="p-3">Channel</th>
              <th className="p-3">Delivery</th>
              <th className="p-3">Status</th>
              <th className="p-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} className="border-t border-black/5">
                <td className="p-3">
                  <Link
                    href={`/admin/orders/${o.id}`}
                    className="font-medium text-[var(--color-accent-camel)]"
                  >
                    {o.orderNumber}
                  </Link>
                </td>
                <td className="p-3">
                  <div>{o.customerName}</div>
                  <div className="text-xs text-[var(--color-text-muted)]">
                    {o.customerPhone}
                  </div>
                </td>
                <td className="p-3">{o.items.length}</td>
                <td className="p-3">{formatKes(Number(o.total))}</td>
                <td className="p-3">{o.channel}</td>
                <td className="p-3 text-xs">
                  {o.deliveryZone === "OUTSIDE_NAIROBI"
                    ? "Outside NBO"
                    : o.deliveryZone === "NAIROBI"
                      ? "Nairobi"
                      : "—"}
                </td>
                <td className="p-3">
                  <span className="text-xs font-semibold px-2 py-1 bg-[var(--color-bg-offwhite)]">
                    {o.status}
                  </span>
                </td>
                <td className="p-3 text-[var(--color-text-muted)]">
                  {o.createdAt.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {orders.length === 0 && (
          <p className="p-8 text-center text-[var(--color-text-muted)]">No orders yet.</p>
        )}
      </div>
    </div>
  );
}
