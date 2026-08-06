import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatKes } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminCustomersPage() {
  const customers = await prisma.customer.findMany({
    include: {
      orders: { select: { total: true, createdAt: true } },
    },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div>
      <h1 className="font-[family-name:var(--font-syne)] text-2xl font-bold mb-6">
        Customers
      </h1>
      <div className="bg-white border border-black/5 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-[var(--color-bg-offwhite)] text-left text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Phone / Email</th>
              <th className="p-3">Orders</th>
              <th className="p-3">Total spent</th>
              <th className="p-3">Last order</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c) => {
              const spent = c.orders.reduce((s, o) => s + Number(o.total), 0);
              const last = c.orders
                .map((o) => o.createdAt)
                .sort((a, b) => b.getTime() - a.getTime())[0];
              return (
                <tr key={c.id} className="border-t border-black/5">
                  <td className="p-3">
                    <Link
                      href={`/admin/customers/${c.id}`}
                      className="font-medium text-[var(--color-accent-camel)]"
                    >
                      {c.name}
                    </Link>
                  </td>
                  <td className="p-3">
                    <div>{c.phone}</div>
                    <div className="text-xs text-[var(--color-text-muted)]">
                      {c.email || "—"}
                    </div>
                  </td>
                  <td className="p-3">{c.orders.length}</td>
                  <td className="p-3">{formatKes(spent)}</td>
                  <td className="p-3 text-[var(--color-text-muted)]">
                    {last ? last.toLocaleDateString() : "—"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {customers.length === 0 && (
          <p className="p-8 text-center text-[var(--color-text-muted)]">
            No customers yet — they appear when orders are placed.
          </p>
        )}
      </div>
    </div>
  );
}
