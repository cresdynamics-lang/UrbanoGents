"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/cart-store";
import { formatKes } from "@/lib/utils";

const FREE_DELIVERY_THRESHOLD = 10000;
const NAIROBI_FEE = 300;
const OUTSIDE_FEE = 500;

export function CheckoutForm({ whatsappNumber: _whatsappNumber }: { whatsappNumber: string }) {
  void _whatsappNumber;
  const router = useRouter();
  const { items, subtotal, clearCart, closeCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    notes: "",
    deliveryZone: "NAIROBI" as "NAIROBI" | "OUTSIDE_NAIROBI",
    paymentMethod: "mpesa" as "mpesa" | "card",
  });

  useEffect(() => {
    closeCart();
    const note =
      typeof window !== "undefined"
        ? sessionStorage.getItem("ug-order-note") || ""
        : "";
    if (note) setForm((f) => ({ ...f, notes: note }));
  }, [closeCart]);

  const cartSubtotal = subtotal();
  const deliveryFee = useMemo(() => {
    if (cartSubtotal >= FREE_DELIVERY_THRESHOLD) return 0;
    return form.deliveryZone === "NAIROBI" ? NAIROBI_FEE : OUTSIDE_FEE;
  }, [cartSubtotal, form.deliveryZone]);
  const total = cartSubtotal + deliveryFee;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (items.length === 0) {
      setError("Your cart is empty.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          deliveryFee,
          items: items.map((i) => ({
            productId: i.productId,
            productName: i.name,
            size: i.size,
            color: i.color,
            quantity: i.quantity,
            unitPrice: i.unitPrice,
            imageUrl: i.imageUrl,
            isSaleItem: i.isSaleItem,
            variantId: i.variantId,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Checkout failed");
      clearCart();
      sessionStorage.removeItem("ug-order-note");
      if (data.checkoutUrl) {
        window.location.href = data.checkoutUrl;
      } else {
        router.push(`/checkout/success?order=${data.orderNumber}`);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  if (items.length === 0) {
    return (
      <p className="text-[var(--color-text-muted)]">
        Your cart is empty.{" "}
        <a href="/shop" className="text-[var(--color-accent-camel)]">
          Continue shopping
        </a>
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid md:grid-cols-2 gap-10 md:gap-14">
      <div className="space-y-4">
        <h2 className="font-[family-name:var(--font-syne)] text-xl font-bold mb-2">
          Delivery details
        </h2>

        <div>
          <p className="text-xs tracking-wider uppercase text-[var(--color-text-muted)] mb-2">
            Delivery zone
          </p>
          <div className="grid grid-cols-1 gap-2">
            <button
              type="button"
              onClick={() => setForm((f) => ({ ...f, deliveryZone: "NAIROBI" }))}
              className={`text-left px-4 py-3 border text-sm ${
                form.deliveryZone === "NAIROBI"
                  ? "border-[var(--color-accent-camel)] bg-[var(--color-bg-offwhite)]"
                  : "border-black/15"
              }`}
            >
              <span className="font-semibold block">Nairobi</span>
              <span className="text-xs text-[var(--color-text-muted)]">
                Same-day / next-day · {cartSubtotal >= FREE_DELIVERY_THRESHOLD ? "FREE" : `KES ${NAIROBI_FEE}`}
              </span>
            </button>
            <button
              type="button"
              onClick={() =>
                setForm((f) => ({ ...f, deliveryZone: "OUTSIDE_NAIROBI" }))
              }
              className={`text-left px-4 py-3 border text-sm ${
                form.deliveryZone === "OUTSIDE_NAIROBI"
                  ? "border-[var(--color-accent-camel)] bg-[var(--color-bg-offwhite)]"
                  : "border-black/15"
              }`}
            >
              <span className="font-semibold block">Outside Nairobi</span>
              <span className="text-xs text-[var(--color-text-muted)]">
                1–3 business days · {cartSubtotal >= FREE_DELIVERY_THRESHOLD ? "FREE over KES 10,000" : `KES ${OUTSIDE_FEE}`}
              </span>
            </button>
          </div>
        </div>

        {[
          { key: "name", label: "Full name", type: "text", required: true },
          { key: "phone", label: "Phone (M-Pesa)", type: "tel", required: true },
          { key: "email", label: "Email", type: "email", required: true },
          { key: "address", label: "Delivery address", type: "text", required: true },
        ].map((field) => (
          <label key={field.key} className="block">
            <span className="text-xs tracking-wider uppercase text-[var(--color-text-muted)]">
              {field.label}
            </span>
            <input
              type={field.type}
              required={field.required}
              className="mt-1.5 w-full border border-black/15 px-3 py-2.5 text-sm focus:outline-none focus:border-[var(--color-accent-camel)]"
              value={form[field.key as keyof typeof form] as string}
              onChange={(e) =>
                setForm((f) => ({ ...f, [field.key]: e.target.value }))
              }
            />
          </label>
        ))}
        <label className="block">
          <span className="text-xs tracking-wider uppercase text-[var(--color-text-muted)]">
            Order note
          </span>
          <textarea
            className="mt-1.5 w-full border border-black/15 px-3 py-2.5 text-sm focus:outline-none focus:border-[var(--color-accent-camel)] min-h-24"
            value={form.notes}
            onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
          />
        </label>

        <div>
          <p className="text-xs tracking-wider uppercase text-[var(--color-text-muted)] mb-2">
            Payment method
          </p>
          <div className="flex gap-3">
            {(
              [
                ["mpesa", "M-Pesa"],
                ["card", "Card"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setForm((f) => ({ ...f, paymentMethod: value }))}
                className={`flex-1 py-3 text-sm border ${
                  form.paymentMethod === value
                    ? "border-[var(--color-accent-camel)] bg-[var(--color-bg-offwhite)] font-semibold"
                    : "border-black/15"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div>
        <h2 className="font-[family-name:var(--font-syne)] text-xl font-bold mb-4">
          Order summary
        </h2>
        <ul className="space-y-3 mb-6">
          {items.map((i) => (
            <li key={i.variantId} className="flex justify-between gap-4 text-sm">
              <span>
                {i.name}{" "}
                <span className="text-[var(--color-text-muted)]">
                  ({i.size}/{i.color} × {i.quantity})
                </span>
              </span>
              <span className="font-medium shrink-0">
                {formatKes(i.unitPrice * i.quantity)}
              </span>
            </li>
          ))}
        </ul>
        <div className="space-y-2 border-t border-black/10 pt-4 mb-6 text-sm">
          <div className="flex justify-between">
            <span className="text-[var(--color-text-muted)]">Subtotal</span>
            <span>{formatKes(cartSubtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[var(--color-text-muted)]">Delivery</span>
            <span>{deliveryFee === 0 ? "FREE" : formatKes(deliveryFee)}</span>
          </div>
          <div className="flex justify-between font-semibold text-base pt-2">
            <span>Total</span>
            <span>{formatKes(total)}</span>
          </div>
        </div>

        {error && <p className="text-sm text-[var(--color-sale-red)] mb-3">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="btn-camel w-full py-3.5 text-sm font-semibold tracking-wide disabled:opacity-50"
        >
          {loading
            ? "Processing…"
            : `Pay with ${form.paymentMethod === "mpesa" ? "M-Pesa" : "Card"}`}
        </button>
      </div>
    </form>
  );
}
