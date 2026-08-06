import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatKes } from "@/lib/utils";
import { updateCustomerNotes } from "@/lib/admin-actions";

export const dynamic = "force-dynamic";

export default async function AdminCustomerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const customer = await prisma.customer.findUnique({
    where: { id },
    include: { orders: { orderBy: { createdAt: "desc" } } },
  });
  if (!customer) notFound();

  return (
    <div>
      <Link href="/admin/customers" className="text-sm text-[var(--color-text-muted)]">
        ← Customers
      </Link>
      <h1 className="font-[family-name:var(--font-syne)] text-2xl font-bold mt-2 mb-6">
        {customer.name}
      </h1>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white border border-black/5 p-5 space-y-2 text-sm">
          <p>
            <span className="text-[var(--color-text-muted)]">Phone:</span> {customer.phone}
          </p>
          <p>
            <span className="text-[var(--color-text-muted)]">Email:</span>{" "}
            {customer.email || "—"}
          </p>
          <form
            action={async (fd) => {
              "use server";
              await updateCustomerNotes(customer.id, String(fd.get("notes") || ""));
            }}
            className="pt-4"
          >
            <label className="block">
              <span className="text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
                Notes
              </span>
              <textarea
                name="notes"
                defaultValue={customer.notes}
                className="mt-1 w-full border border-black/15 px-3 py-2.5 text-sm min-h-24"
                placeholder="Preferred sizes, VIP, etc."
              />
            </label>
            <button type="submit" className="mt-3 text-sm text-[var(--color-accent-camel)]">
              Save notes
            </button>
          </form>
        </div>

        <div className="bg-white border border-black/5 p-5">
          <h2 className="font-semibold mb-3">Order history</h2>
          <ul className="space-y-3 text-sm">
            {customer.orders.map((o) => (
              <li key={o.id} className="flex justify-between gap-3">
                <Link
                  href={`/admin/orders/${o.id}`}
                  className="text-[var(--color-accent-camel)]"
                >
                  {o.orderNumber}
                </Link>
                <span>
                  {formatKes(Number(o.total))} · {o.status}
                </span>
              </li>
            ))}
            {customer.orders.length === 0 && (
              <li className="text-[var(--color-text-muted)]">No orders.</li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
