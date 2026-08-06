"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/lib/cart-store";
import { formatKes } from "@/lib/utils";
import { useRouter } from "next/navigation";

export function CartDrawer({ whatsappNumber: _whatsappNumber }: { whatsappNumber: string }) {
  void _whatsappNumber;
  const router = useRouter();
  const { items, isOpen, closeCart, removeItem, updateQty, subtotal } = useCart();
  const [orderNote, setOrderNote] = useState("");
  const [agreed, setAgreed] = useState(false);

  if (!isOpen) return null;

  const total = subtotal();

  function handleCheckout() {
    if (!agreed) return;
    if (typeof window !== "undefined") {
      sessionStorage.setItem("ug-order-note", orderNote);
    }
    closeCart();
    router.push("/checkout");
  }

  return (
    <div className="fixed inset-0 z-[70]">
      <button
        type="button"
        className="absolute inset-0 bg-black/45"
        aria-label="Close cart"
        onClick={closeCart}
      />
      <aside className="absolute inset-y-0 right-0 w-full max-w-md bg-white shadow-2xl animate-slide-in-right flex flex-col">
        <div className="flex items-center justify-between px-5 h-16 border-b border-black/8">
          <h2 className="font-[family-name:var(--font-cormorant)] text-xl font-medium">
            Cart
          </h2>
          <button type="button" onClick={closeCart} className="p-2" aria-label="Close">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-[var(--color-text-muted)] mb-4">
                Your cart is currently empty.
              </p>
              <Link
                href="/shop"
                onClick={closeCart}
                className="btn-camel inline-flex px-5 py-2.5 text-sm font-medium"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            <ul className="space-y-5">
              {items.map((item) => (
                <li key={item.variantId} className="flex gap-3">
                  <div className="relative h-24 w-20 shrink-0 bg-[var(--color-bg-offwhite)] overflow-hidden">
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between gap-2">
                      <Link
                        href={`/product/${item.slug}`}
                        onClick={closeCart}
                        className="font-medium text-sm leading-snug hover:text-[var(--color-accent-camel)]"
                      >
                        {item.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeItem(item.variantId)}
                        className="text-[var(--color-text-muted)] hover:text-black"
                        aria-label="Remove"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="text-xs text-[var(--color-text-muted)] mt-1">
                      {item.size} / {item.color}
                    </p>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center border border-black/15">
                        <button
                          type="button"
                          className="p-1.5"
                          onClick={() => updateQty(item.variantId, item.quantity - 1)}
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-8 text-center text-sm">{item.quantity}</span>
                        <button
                          type="button"
                          className="p-1.5"
                          onClick={() => updateQty(item.variantId, item.quantity + 1)}
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="text-sm font-medium">
                        {formatKes(item.unitPrice * item.quantity)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-black/8 px-5 py-5 space-y-3">
            <label className="block">
              <span className="text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
                Order note
              </span>
              <textarea
                value={orderNote}
                onChange={(e) => setOrderNote(e.target.value)}
                placeholder="Delivery instructions, preferred time…"
                className="mt-1.5 w-full border border-black/15 px-3 py-2 text-sm min-h-16"
              />
            </label>
            <div className="flex justify-between text-sm">
              <span className="text-[var(--color-text-muted)]">Subtotal</span>
              <span className="font-semibold">{formatKes(total)}</span>
            </div>
            <p className="text-xs text-[var(--color-text-muted)]">
              Shipping and delivery timeline calculated at checkout.
            </p>
            <label className="flex items-start gap-2 text-xs text-[var(--color-text-muted)]">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-0.5"
              />
              <span>
                I agree with the{" "}
                <Link href="/policies/terms" className="underline" onClick={closeCart}>
                  terms and conditions
                </Link>
              </span>
            </label>
            <button
              type="button"
              onClick={handleCheckout}
              disabled={!agreed}
              className="btn-camel w-full py-3.5 text-sm font-semibold tracking-wide disabled:opacity-40"
            >
              Check out
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
