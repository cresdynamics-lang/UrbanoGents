"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { formatKes, productPrice } from "@/lib/utils";
import { useCart } from "@/lib/cart-store";
import { buildWhatsAppUrl, saleOrderMessage } from "@/lib/whatsapp";
import { QuickShopModal } from "./QuickShopModal";

export type ProductCardData = {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  price: number | string;
  salePrice?: number | string | null;
  images: { url: string; sortOrder: number }[];
  variants: {
    id: string;
    size: string;
    colorName: string;
    colorHex: string;
    stockQty: number;
  }[];
  categories?: { category: { slug: string; name: string } }[];
  saleEntry?: { id: string } | null;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
};

export function ProductCard({
  product,
  whatsappNumber = "254715075496",
  whatsappOrder = false,
  enableQuickShop = true,
}: {
  product: ProductCardData;
  whatsappNumber?: string;
  whatsappOrder?: boolean;
  enableQuickShop?: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const [quickOpen, setQuickOpen] = useState(false);
  const addItem = useCart((s) => s.addItem);
  const pricing = productPrice(product);
  const main = product.images[0]?.url || "/logo.jpg";
  const hoverImg = product.images[1]?.url;
  const hasHoverSwap = Boolean(hoverImg && hoverImg !== main);
  const variant = product.variants.find((v) => v.stockQty > 0) || product.variants[0];
  const outOfStock = product.variants.every((v) => v.stockQty <= 0);

  function quickAdd(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (enableQuickShop && !whatsappOrder) {
      setQuickOpen(true);
      return;
    }
    if (!variant) return;
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      imageUrl: main,
      size: variant.size,
      color: variant.colorName,
      colorHex: variant.colorHex,
      unitPrice: pricing.current,
      isSaleItem: Boolean(product.saleEntry),
      variantId: variant.id,
    });
  }

  async function orderViaWhatsApp(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    try {
      await fetch("/api/orders/whatsapp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: [
            {
              productId: product.id,
              productName: product.name,
              size: variant?.size || "",
              color: variant?.colorName || "",
              quantity: 1,
              unitPrice: pricing.current,
              imageUrl: main,
              isSaleItem: true,
            },
          ],
          customerName: "WhatsApp Customer",
          customerPhone: "",
        }),
      });
    } catch {
      // still open WhatsApp
    }
    window.open(
      buildWhatsAppUrl(
        saleOrderMessage({
          name: product.name,
          size: variant?.size,
          color: variant?.colorName,
          price: pricing.current,
        }),
        whatsappNumber
      ),
      "_blank"
    );
  }

  return (
    <>
      <div
        className="group block"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <Link href={`/product/${product.slug}`} className="block">
          {/* Beach Prints portrait ratio: padding-bottom 150% → 2/3 */}
          <div className="relative aspect-[2/3] overflow-hidden bg-[var(--color-bg-offwhite)]">
            <Image
              src={main}
              alt={product.name}
              fill
              className={`object-cover transition-opacity duration-500 ease-out ${
                hasHoverSwap && hovered ? "opacity-0" : "opacity-100"
              }`}
              sizes="(max-width: 768px) 50vw, 33vw"
            />
            {hasHoverSwap && (
              <Image
                src={hoverImg!}
                alt=""
                fill
                className={`object-cover transition-opacity duration-500 ease-out ${
                  hovered ? "opacity-100" : "opacity-0"
                }`}
                sizes="(max-width: 768px) 50vw, 33vw"
                aria-hidden
              />
            )}
            <div className="absolute top-3 left-3 flex flex-col gap-1.5">
              {(pricing.onSale || product.saleEntry) && (
                <span className="bg-[var(--color-sale-red)] text-white text-[10px] font-semibold tracking-wider uppercase px-2 py-1 w-fit">
                  Sale
                </span>
              )}
              {product.isNewArrival && !product.saleEntry && (
                <span className="bg-[var(--color-primary-black)] text-white text-[10px] font-semibold tracking-wider uppercase px-2 py-1 w-fit">
                  New
                </span>
              )}
              {product.isBestSeller && (
                <span className="bg-[var(--color-accent-camel)] text-white text-[10px] font-semibold tracking-wider uppercase px-2 py-1 w-fit">
                  Best Seller
                </span>
              )}
              {outOfStock && (
                <span className="bg-black/70 text-white text-[10px] font-semibold tracking-wider uppercase px-2 py-1 w-fit">
                  Sold Out
                </span>
              )}
            </div>
            {!outOfStock && (
              <button
                type="button"
                onClick={whatsappOrder ? orderViaWhatsApp : quickAdd}
                className="absolute bottom-2 left-2 right-2 sm:bottom-3 sm:left-3 sm:right-3 btn-camel py-2 sm:py-2.5 text-[11px] sm:text-xs font-semibold tracking-wide opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity"
              >
                {whatsappOrder ? "Order via WhatsApp" : "Quick Shop"}
              </button>
            )}
          </div>
        </Link>
        <Link href={`/product/${product.slug}`} className="block mt-2.5 sm:mt-3 space-y-0.5 sm:space-y-1">
          <h3 className="product-title leading-snug line-clamp-2">{product.name}</h3>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm">
            {pricing.onSale ? (
              <>
                <span className="text-[var(--color-text-muted)] line-through">
                  {formatKes(pricing.base)}
                </span>
                <span className="text-[var(--color-accent-camel)] font-semibold">
                  {formatKes(pricing.current)}
                </span>
              </>
            ) : (
              <span className="font-medium">{formatKes(pricing.current)}</span>
            )}
          </div>
        </Link>
      </div>
      <QuickShopModal
        product={product}
        open={quickOpen}
        onClose={() => setQuickOpen(false)}
      />
    </>
  );
}

export function ProductGrid({
  products,
  whatsappNumber = "254715075496",
  whatsappOrder = false,
}: {
  products: ProductCardData[];
  whatsappNumber?: string;
  whatsappOrder?: boolean;
}) {
  if (products.length === 0) {
    return (
      <p className="text-center text-[var(--color-text-muted)] py-16">
        No products found.
      </p>
    );
  }
  // Beach Prints: small--one-half · medium-up--one-third
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-x-3 gap-y-8 md:gap-x-4 md:gap-y-10 w-full">
      {products.map((p) => (
        <ProductCard
          key={p.id}
          product={p}
          whatsappNumber={whatsappNumber}
          whatsappOrder={whatsappOrder}
        />
      ))}
    </div>
  );
}

export function ProductRow({
  title,
  subtitle,
  href,
  products,
  whatsappNumber,
}: {
  title: string;
  subtitle?: string;
  href: string;
  products: ProductCardData[];
  whatsappNumber?: string;
}) {
  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="text-center mb-8 md:mb-10">
          <h2 className="font-[family-name:var(--font-cormorant)] text-2xl md:text-[40px] font-medium tracking-normal">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-2 text-sm text-[var(--color-text-muted)] tracking-wide">
              {subtitle}
            </p>
          )}
        </div>
        <ProductGrid products={products} whatsappNumber={whatsappNumber} />
        <div className="mt-8 text-center">
          <Link
            href={href}
            className="btn-outline px-7 py-3 text-xs"
          >
            View all
          </Link>
        </div>
      </div>
    </section>
  );
}
