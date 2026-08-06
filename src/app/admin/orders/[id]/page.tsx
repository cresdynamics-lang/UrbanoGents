import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatKes } from "@/lib/utils";
import { updateOrderStatus, updateOrderNotes } from "@/lib/admin-actions";

export const dynamic = "force-dynamic";

const statuses = ["NEW", "CONFIRMED", "FULFILLED", "COMPLETED", "CANCELLED"] as const;

export default async function AdminOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = await prisma.order.findUnique({
    where: { id },
    include: { items: true, customer: true },
  });
  if (!order) notFound();

  return (
    <div>
      <Link href="/admin/orders" className="text-sm text-[var(--color-text-muted)]">
        ← Orders
      </Link>
      <h1 className="font-[family-name:var(--font-syne)] text-2xl font-bold mt-2 mb-6">
        {order.orderNumber}
      </h1>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white border border-black/5 p-5 space-y-3 text-sm">
          <p>
            <span className="text-[var(--color-text-muted)]">Customer:</span>{" "}
            {order.customerName}
          </p>
          <p>
            <span className="text-[var(--color-text-muted)]">Phone:</span>{" "}
            {order.customerPhone}
          </p>
          {order.customerEmail && (
            <p>
              <span className="text-[var(--color-text-muted)]">Email:</span>{" "}
              {order.customerEmail}
            </p>
          )}
          {order.shippingAddress && (
            <p>
              <span className="text-[var(--color-text-muted)]">Address:</span>{" "}
              {order.shippingAddress}
            </p>
          )}
          <p>
            <span className="text-[var(--color-text-muted)]">Delivery zone:</span>{" "}
            {order.deliveryZone === "OUTSIDE_NAIROBI"
              ? "Outside Nairobi (1–3 days)"
              : order.deliveryZone === "NAIROBI"
                ? "Nairobi (same/next day)"
                : order.deliveryZone || "—"}
          </p>
          <p>
            <span className="text-[var(--color-text-muted)]">Delivery fee:</span>{" "}
            {Number(order.deliveryFee) === 0
              ? "FREE"
              : formatKes(Number(order.deliveryFee))}
          </p>
          {order.notes && (
            <p>
              <span className="text-[var(--color-text-muted)]">Order note:</span>{" "}
              {order.notes}
            </p>
          )}
          <p>
            <span className="text-[var(--color-text-muted)]">Channel:</span>{" "}
            {order.channel}
          </p>
          <p>
            <span className="text-[var(--color-text-muted)]">Payment:</span>{" "}
            {order.paymentMethod} · {order.paymentStatus}
          </p>
          <p>
            <span className="text-[var(--color-text-muted)]">Subtotal:</span>{" "}
            {formatKes(Number(order.subtotal))}
          </p>
          <p>
            <span className="text-[var(--color-text-muted)]">Total:</span>{" "}
            <strong>{formatKes(Number(order.total))}</strong>
          </p>

          <form
            action={async (fd) => {
              "use server";
              await updateOrderStatus(order.id, String(fd.get("status")));
            }}
            className="pt-3 flex gap-2 items-center"
          >
            <select
              name="status"
              defaultValue={order.status}
              className="border border-black/15 px-3 py-2 text-sm"
            >
              {statuses.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <button type="submit" className="btn-camel px-3 py-2 text-sm font-semibold">
              Update status
            </button>
          </form>
        </div>

        <div className="bg-white border border-black/5 p-5">
          <h2 className="font-semibold mb-3">Items</h2>
          <ul className="space-y-3 text-sm mb-6">
            {order.items.map((item) => (
              <li key={item.id} className="flex justify-between gap-3">
                <span>
                  {item.productName}
                  <span className="text-[var(--color-text-muted)]">
                    {" "}
                    — {item.size}/{item.color} × {item.quantity}
                    {item.isSaleItem ? " · Sale" : ""}
                  </span>
                </span>
                <span>{formatKes(Number(item.unitPrice) * item.quantity)}</span>
              </li>
            ))}
          </ul>

          <form
            action={async (fd) => {
              "use server";
              await updateOrderNotes(order.id, String(fd.get("staffNotes") || ""));
            }}
          >
            <label className="block text-sm">
              <span className="text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
                Staff notes
              </span>
              <textarea
                name="staffNotes"
                defaultValue={order.staffNotes}
                className="mt-1 w-full border border-black/15 px-3 py-2.5 text-sm min-h-24"
              />
            </label>
            <button type="submit" className="mt-3 text-sm text-[var(--color-accent-camel)]">
              Save notes
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
