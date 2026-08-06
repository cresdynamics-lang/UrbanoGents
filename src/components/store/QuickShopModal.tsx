"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { formatKes, productPrice } from "@/lib/utils";
import { useCart } from "@/lib/cart-store";
import type { ProductCardData } from "./ProductCard";

export function QuickShopModal({
  product,
  open,
  onClose,
}: {
  product: ProductCardData | null;
  open: boolean;
  onClose: () => void;
}) {
  const addItem = useCart((s) => s.addItem);
  const pricing = product ? productPrice(product) : null;
  const colors = product
    ? Array.from(new Map(product.variants.map((v) => [v.colorName, v.colorHex])))
    : [];
  const [color, setColor] = useState("");
  const [size, setSize] = useState("");

  useEffect(() => {
    if (!product) return;
    const colorList = Array.from(
      new Map(product.variants.map((v) => [v.colorName, v.colorHex]))
    );
    const firstColor = colorList[0]?.[0] || "";
    setColor(firstColor);
    const firstSize =
      product.variants.find((v) => v.colorName === firstColor && v.stockQty > 0)?.size ||
      product.variants[0]?.size ||
      "";
    setSize(firstSize);
  }, [product]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open || !product || !pricing) return null;

  const sizes = product.variants
    .filter((v) => v.colorName === color)
    .map((v) => ({ size: v.size, stock: v.stockQty, id: v.id }));
  const selected = product.variants.find(
    (v) => v.colorName === color && v.size === size
  );

  function add() {
    if (!selected || !product) return;
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      imageUrl: product.images[0]?.url || "/logo.jpg",
      size: selected.size,
      color: selected.colorName,
      colorHex: selected.colorHex,
      unitPrice: pricing!.current,
      isSaleItem: Boolean(product.saleEntry),
      variantId: selected.id,
    });
    onClose();
  }

  return (
    <div className="fixed inset-0 z-[80] flex items-end md:items-center justify-center p-0 md:p-6">
      <button
        type="button"
        className="absolute inset-0 bg-black/50"
        aria-label="Close"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-3xl bg-white shadow-2xl grid md:grid-cols-2 max-h-[90vh] overflow-y-auto animate-fade-up">
        <div className="relative aspect-[4/5] md:aspect-auto md:min-h-[420px] bg-[var(--color-bg-offwhite)]">
          <Image
            src={product.images[0]?.url || "/logo.jpg"}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
        <div className="p-5 md:p-7">
          <div className="flex justify-between items-start gap-3 mb-4">
            <div>
              <h3 className="font-[family-name:var(--font-syne)] text-xl font-bold">
                {product.name}
              </h3>
              <div className="mt-2 flex items-center gap-2 text-sm">
                {pricing.onSale ? (
                  <>
                    <span className="line-through text-[var(--color-text-muted)]">
                      {formatKes(pricing.base)}
                    </span>
                    <span className="text-[var(--color-accent-camel)] font-semibold">
                      {formatKes(pricing.current)}
                    </span>
                  </>
                ) : (
                  <span className="font-semibold">{formatKes(pricing.current)}</span>
                )}
              </div>
            </div>
            <button type="button" onClick={onClose} className="p-1" aria-label="Close">
              <X className="h-5 w-5" />
            </button>
          </div>

          {colors.length > 0 && (
            <div className="mb-4">
              <p className="text-xs uppercase tracking-wider text-[var(--color-text-muted)] mb-2">
                Color — {color}
              </p>
              <div className="flex flex-wrap gap-2">
                {colors.map(([name, hex]) => (
                  <button
                    key={name}
                    type="button"
                    onClick={() => {
                      setColor(name);
                      const next = product.variants.find(
                        (v) => v.colorName === name && v.stockQty > 0
                      );
                      if (next) setSize(next.size);
                    }}
                    className={`h-8 w-8 rounded-full border-2 ${
                      color === name
                        ? "border-[var(--color-accent-camel)]"
                        : "border-transparent"
                    }`}
                    style={{ backgroundColor: hex }}
                    title={name}
                  />
                ))}
              </div>
            </div>
          )}

          <div className="mb-6">
            <p className="text-xs uppercase tracking-wider text-[var(--color-text-muted)] mb-2">
              Size
            </p>
            <div className="flex flex-wrap gap-2">
              {sizes.map((s) => (
                <button
                  key={s.size}
                  type="button"
                  disabled={s.stock <= 0}
                  onClick={() => setSize(s.size)}
                  className={`min-w-11 px-3 py-2 text-sm border rounded-full ${
                    size === s.size
                      ? "border-[var(--color-accent-camel)] bg-[var(--color-accent-camel)] text-white"
                      : "border-black/20"
                  } ${s.stock <= 0 ? "opacity-30 line-through" : ""}`}
                >
                  {s.size}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={add}
            disabled={!selected || selected.stockQty <= 0}
            className="btn-camel w-full py-3.5 text-sm font-semibold tracking-wide disabled:opacity-40 mb-3"
          >
            Add to Cart
          </button>
          <Link
            href={`/product/${product.slug}`}
            onClick={onClose}
            className="block text-center text-sm text-[var(--color-text-muted)] hover:text-[var(--color-accent-camel)]"
          >
            View full details
          </Link>
        </div>
      </div>
    </div>
  );
}
