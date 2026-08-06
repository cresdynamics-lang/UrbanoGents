"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight, Minus, Plus, X } from "lucide-react";
import { formatKes, productPrice } from "@/lib/utils";
import { useCart } from "@/lib/cart-store";
import {
  SIZE_GUIDE,
  canonicalSystem,
  detectSizeType,
  displaySize,
  findFitRow,
  findRow,
  fitRegionSize,
  fitRowsForType,
  formatRange,
  sizeLabel,
  systemHint,
  variantSizeForFit,
  type MeasureUnit,
  type SizeSystem,
} from "@/lib/size-systems";
import { productCherish, productHook } from "@/lib/product-voice";
import { ProductCard, type ProductCardData } from "./ProductCard";
import { ProductReviews, type ReviewItem } from "./ProductReviews";

type Variant = {
  id: string;
  size: string;
  colorName: string;
  colorHex: string;
  stockQty: number;
};

type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  fabricCare: string;
  price: number | string;
  salePrice?: number | string | null;
  images: { id: string; url: string; sortOrder: number }[];
  variants: Variant[];
  saleEntry?: { id: string } | null;
  categories?: { category: { name: string; slug: string } }[];
};

export function ProductDetail({
  product,
  policyText,
  related = [],
  phonePrimary = "0115833121",
  phoneSecondary = "0715075496",
  reviews = [],
  reviewAverage = 0,
  reviewCount = 0,
}: {
  product: Product;
  policyText: string;
  related?: ProductCardData[];
  phonePrimary?: string;
  phoneSecondary?: string;
  reviews?: ReviewItem[];
  reviewAverage?: number;
  reviewCount?: number;
}) {
  const pricing = productPrice(product);
  const images = product.images.length
    ? product.images
    : [{ id: "fallback", url: "/logo.jpg", sortOrder: 0 }];
  const colors = useMemo(() => {
    const map = new Map<string, string>();
    product.variants.forEach((v) => map.set(v.colorName, v.colorHex));
    return Array.from(map.entries()).map(([name, hex]) => ({ name, hex }));
  }, [product.variants]);

  const [color, setColor] = useState(colors[0]?.name || "");
  const sizesForColor = useMemo(
    () =>
      product.variants
        .filter((v) => v.colorName === color)
        .map((v) => ({ size: v.size, stock: v.stockQty, id: v.id })),
    [product.variants, color]
  );
  const [size, setSize] = useState(
    sizesForColor.find((s) => s.stock > 0)?.size || sizesForColor[0]?.size || ""
  );
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const sizeType = detectSizeType(product);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [sizeSystem, setSizeSystem] = useState<SizeSystem>(() =>
    canonicalSystem(sizeType)
  );
  const [measureUnit, setMeasureUnit] = useState<MeasureUnit>("in");
  const [openSection, setOpenSection] = useState<string | null>("description");
  const router = useRouter();
  const addItem = useCart((s) => s.addItem);
  const closeCart = useCart((s) => s.closeCart);

  const selected = product.variants.find(
    (v) => v.colorName === color && v.size === size
  );
  const inStock = Boolean(selected && selected.stockQty > 0);
  const category = product.categories?.[0]?.category;
  const sizeRow = size ? findRow(sizeType, size) : undefined;
  const activeFit = size && sizeType !== "footwear" ? findFitRow(sizeType, size) : undefined;
  const fitRows = sizeType !== "footwear" ? fitRowsForType(sizeType) : [];
  const footwearGuide = SIZE_GUIDE.footwear;

  function labelForSize(stored: string) {
    return displaySize(sizeType, stored, sizeSystem);
  }

  function categorySizeName() {
    if (sizeType === "footwear") return "Footwear";
    if (sizeType === "pants") return "Trousers";
    return "Shirts / tops";
  }

  function addToCart() {
    if (!selected || !inStock) return false;
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      imageUrl: images[0]?.url || "/logo.jpg",
      size: selected.size,
      color: selected.colorName,
      colorHex: selected.colorHex,
      unitPrice: pricing.current,
      isSaleItem: false,
      variantId: selected.id,
      quantity: qty,
    });
    return true;
  }

  function handleAdd() {
    addToCart();
  }

  function handleBuyNow() {
    if (!addToCart()) return;
    closeCart();
    router.push("/checkout");
  }

  const sections = [
    {
      id: "description",
      title: "Product Description",
      body: product.description || "Premium Urbano Gents piece. Masculine, modern, minimal.",
    },
    {
      id: "delivery",
      title: "Delivery & Exchange",
      body: [
        "Free local delivery on orders over KES 10,000.",
        "Nairobi: same-day or next-day. Outside Nairobi: 1–3 business days.",
        "Store credit or exchange within 24 hours — no refunds.",
        policyText,
      ].join("\n"),
    },
    {
      id: "care",
      title: "Fabric & Care",
      body: product.fabricCare || "Follow care label. Hang dry preferred for linen.",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 md:px-6 py-6 md:py-10">
      {/* Breadcrumb */}
      <nav className="text-xs text-[var(--color-text-muted)] mb-6 flex flex-wrap items-center gap-1.5">
        <Link href="/" className="hover:text-[var(--color-accent-camel)]">
          Home
        </Link>
        <span>/</span>
        {category ? (
          <>
            <Link
              href={`/shop/${category.slug}`}
              className="hover:text-[var(--color-accent-camel)]"
            >
              {category.name}
            </Link>
            <span>/</span>
          </>
        ) : (
          <>
            <Link href="/shop" className="hover:text-[var(--color-accent-camel)]">
              Shop
            </Link>
            <span>/</span>
          </>
        )}
        <span className="text-black">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-14">
        {/* Gallery — large main + angle views (shared across all colours) */}
        <div>
          <div className="relative w-full aspect-[4/5] overflow-hidden bg-[var(--color-bg-offwhite)] group">
            <button
              type="button"
              onClick={() => setLightbox(true)}
              className="absolute inset-0 z-0"
              aria-label="Enlarge product photo"
            >
              <Image
                src={images[activeImage]?.url || images[0].url}
                alt={`${product.name} — view ${activeImage + 1}`}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </button>
            {pricing.onSale && (
              <span className="absolute top-3 left-3 z-10 bg-[var(--color-sale-red)] text-white text-[10px] font-semibold tracking-wider uppercase px-2 py-1 pointer-events-none">
                Sale
              </span>
            )}
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  className="absolute left-2 top-1/2 -translate-y-1/2 z-10 p-1.5 bg-white/90 text-black hover:bg-white"
                  onClick={() =>
                    setActiveImage((i) => (i - 1 + images.length) % images.length)
                  }
                  aria-label="Previous angle"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  className="absolute right-2 top-1/2 -translate-y-1/2 z-10 p-1.5 bg-white/90 text-black hover:bg-white"
                  onClick={() => setActiveImage((i) => (i + 1) % images.length)}
                  aria-label="Next angle"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
                <span className="absolute bottom-3 right-3 z-10 bg-black/55 text-white text-[10px] tracking-wider uppercase px-2 py-1 pointer-events-none">
                  {activeImage + 1} / {images.length}
                </span>
              </>
            )}
          </div>

          {images.length > 1 && (
            <div className="mt-3">
              <p className="text-[10px] tracking-[0.18em] uppercase text-[var(--color-text-muted)] mb-2">
                Angle views
              </p>
              <div className="flex gap-2 overflow-x-auto pb-1 -mx-0.5 px-0.5">
                {images.map((img, i) => (
                  <button
                    key={img.id}
                    type="button"
                    onClick={() => setActiveImage(i)}
                    onDoubleClick={() => {
                      setActiveImage(i);
                      setLightbox(true);
                    }}
                    className={`relative shrink-0 h-20 w-16 sm:h-24 sm:w-20 overflow-hidden border transition-all ${
                      i === activeImage
                        ? "border-[var(--color-accent-camel)] opacity-100"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                    aria-label={`Show angle ${i + 1}`}
                    aria-current={i === activeImage}
                  >
                    <Image
                      src={img.url}
                      alt={`${product.name} angle ${i + 1}`}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </button>
                ))}
              </div>
              <p className="mt-2 text-xs text-[var(--color-text-muted)]">
                Same views for every colour · tap main photo to enlarge
              </p>
            </div>
          )}
        </div>

        {/* Buy box */}
        <div className="lg:pt-2">
          <h1 className="font-[family-name:var(--font-cormorant)] text-3xl md:text-4xl font-medium tracking-tight">
            {product.name}
          </h1>
          <p className="mt-3 text-sm text-[var(--color-text-muted)] leading-relaxed tracking-[0.02em]">
            {productHook(product)}
          </p>
          <p className="mt-1.5 text-sm font-[family-name:var(--font-cormorant)] italic text-black/55">
            {productCherish(product)}
          </p>

          <div className="mt-4 flex items-baseline gap-3">
            {pricing.onSale ? (
              <>
                <span className="text-[var(--color-text-muted)] line-through text-lg">
                  {formatKes(pricing.base)}
                </span>
                <span className="text-[var(--color-accent-camel)] font-semibold text-xl">
                  {formatKes(pricing.current)}
                </span>
              </>
            ) : (
              <span className="font-semibold text-xl">{formatKes(pricing.current)}</span>
            )}
          </div>
          <p className="mt-2 text-xs text-[var(--color-text-muted)]">
            Shipping calculated at checkout.
          </p>

          {/* Color */}
          {colors.length > 0 && (
            <div className="mt-8">
              <p className="text-xs tracking-[0.15em] uppercase text-[var(--color-text-muted)] mb-3">
                Color — {color}
              </p>
              <div className="flex flex-wrap gap-2">
                {colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => {
                      setColor(c.name);
                      const next = product.variants.find(
                        (v) => v.colorName === c.name && v.stockQty > 0
                      );
                      if (next) setSize(next.size);
                    }}
                    className={`h-9 w-9 rounded-full border-2 ${
                      color === c.name
                        ? "border-[var(--color-accent-camel)]"
                        : "border-black/10"
                    }`}
                    style={{ backgroundColor: c.hex }}
                    title={c.name}
                    aria-label={c.name}
                  />
                ))}
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {colors.map((c) => (
                  <button
                    key={`label-${c.name}`}
                    type="button"
                    onClick={() => {
                      setColor(c.name);
                      const next = product.variants.find(
                        (v) => v.colorName === c.name && v.stockQty > 0
                      );
                      if (next) setSize(next.size);
                    }}
                    className={`text-xs px-2.5 py-1 border ${
                      color === c.name
                        ? "border-[var(--color-accent-camel)] text-black"
                        : "border-transparent text-[var(--color-text-muted)]"
                    }`}
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Size + FIND MY FIT — below colours */}
          <div className="mt-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
              <div>
                <p className="text-xs tracking-[0.15em] uppercase text-[var(--color-text-muted)]">
                  {sizeLabel(sizeType, sizeSystem)}
                </p>
                <p className="text-[11px] text-[var(--color-accent-camel)] mt-0.5">
                  {categorySizeName()} sizing
                </p>
              </div>
              <div className="flex items-center gap-3">
                {sizeType === "footwear" && (
                  <label className="flex items-center gap-2 text-xs">
                    <span className="text-[var(--color-text-muted)]">Region</span>
                    <select
                      value={sizeSystem}
                      onChange={(e) => setSizeSystem(e.target.value as SizeSystem)}
                      className="border border-black/20 bg-white px-2 py-1.5 text-xs font-medium focus:outline-none focus:border-[var(--color-accent-camel)]"
                      aria-label="Size region EU UK US"
                    >
                      <option value="EU">EU</option>
                      <option value="UK">UK</option>
                      <option value="US">US</option>
                    </select>
                  </label>
                )}
                <button
                  type="button"
                  onClick={() => setDetailsOpen(true)}
                  className="text-xs underline underline-offset-2 text-[var(--color-accent-camel)] hover:text-[var(--color-camel-dark)]"
                >
                  Product details
                </button>
              </div>
            </div>
            <p className="text-xs text-[var(--color-text-muted)] mb-3">
              {systemHint(sizeType, sizeSystem)}
            </p>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
              {sizesForColor.map((s) => (
                <button
                  key={s.size}
                  type="button"
                  disabled={s.stock <= 0}
                  onClick={() => setSize(s.size)}
                  className={`w-full py-2.5 text-sm border rounded-full transition-colors ${
                    size === s.size
                      ? "border-[var(--color-accent-camel)] bg-[var(--color-accent-camel)] text-white"
                      : "border-black/20 hover:border-black"
                  } ${s.stock <= 0 ? "opacity-30 cursor-not-allowed line-through" : ""}`}
                >
                  {labelForSize(s.size)}
                </button>
              ))}
            </div>

            {sizeType === "footwear" ? (
              <div className="mt-4 overflow-x-auto border border-black/10">
                <table className="w-full text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[var(--color-bg-offwhite)] text-left">
                      {footwearGuide[0].map((h) => (
                        <th key={h} className="px-3 py-2.5 font-semibold tracking-wide">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {footwearGuide.slice(1).map((row) => {
                      const matchSize = sizesForColor.find((s) => {
                        const r = findRow(sizeType, s.size);
                        if (!r) return false;
                        return row.includes(r.EU) || row.includes(r.UK) || row.includes(r.US);
                      });
                      const active =
                        sizeRow &&
                        (row.includes(sizeRow.EU) ||
                          row.includes(sizeRow.UK) ||
                          row.includes(sizeRow.US));
                      return (
                        <tr
                          key={row.join("-")}
                          onClick={() => {
                            if (matchSize && matchSize.stock > 0) setSize(matchSize.size);
                          }}
                          className={`border-t border-black/8 ${
                            matchSize
                              ? "cursor-pointer hover:bg-[var(--color-bg-offwhite)]"
                              : "opacity-40"
                          } ${active ? "bg-[var(--color-accent-camel)]/15" : ""}`}
                        >
                          {row.map((cell, i) => (
                            <td key={`${cell}-${i}`} className="px-3 py-2.5">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="mt-5">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <h3 className="font-[family-name:var(--font-cormorant)] text-lg font-medium tracking-normal">
                    Find my fit
                  </h3>
                  <div
                    className="inline-flex border border-black/20 text-xs"
                    role="group"
                    aria-label="Measurement unit"
                  >
                    <button
                      type="button"
                      onClick={() => setMeasureUnit("in")}
                      className={`px-3 py-1.5 ${
                        measureUnit === "in"
                          ? "bg-black text-white"
                          : "bg-white text-[var(--color-text-muted)] hover:text-black"
                      }`}
                    >
                      inches
                    </button>
                    <button
                      type="button"
                      onClick={() => setMeasureUnit("cm")}
                      className={`px-3 py-1.5 border-l border-black/20 ${
                        measureUnit === "cm"
                          ? "bg-black text-white"
                          : "bg-white text-[var(--color-text-muted)] hover:text-black"
                      }`}
                    >
                      cm
                    </button>
                  </div>
                </div>
                <div className="overflow-x-auto border border-black/10">
                  <table className="w-full text-xs sm:text-sm min-w-[420px]">
                    <thead>
                      <tr className="bg-[var(--color-bg-offwhite)] text-left">
                        <th className="px-3 py-2.5 font-semibold tracking-wide">SIZE</th>
                        <th className="px-3 py-2.5 font-semibold tracking-wide">Chest</th>
                        <th className="px-3 py-2.5 font-semibold tracking-wide">Waist</th>
                        <th className="px-3 py-2.5 font-semibold tracking-wide">Hips</th>
                        <th className="px-3 py-2.5 font-semibold tracking-wide">
                          <label className="inline-flex items-center gap-1">
                            <span className="sr-only">Size region</span>
                            <select
                              value={sizeSystem}
                              onChange={(e) =>
                                setSizeSystem(e.target.value as SizeSystem)
                              }
                              onClick={(e) => e.stopPropagation()}
                              className="bg-transparent border border-black/20 font-semibold tracking-wide text-xs sm:text-sm px-1.5 py-1 focus:outline-none focus:border-[var(--color-accent-camel)] cursor-pointer"
                              aria-label="Choose UK, EU or US sizes"
                            >
                              <option value="UK">UK</option>
                              <option value="EU">EU</option>
                              <option value="US">US</option>
                            </select>
                          </label>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {fitRows.map((row) => {
                        const matched = variantSizeForFit(row, sizesForColor);
                        const matchStock = matched
                          ? sizesForColor.find((s) => s.size === matched)
                          : undefined;
                        const selectable = Boolean(matchStock && matchStock.stock > 0);
                        const active = activeFit?.size === row.size;
                        const regionSize = fitRegionSize(sizeType, row, sizeSystem);
                        return (
                          <tr
                            key={row.size}
                            onClick={() => {
                              if (matched && selectable) setSize(matched);
                            }}
                            className={`border-t border-black/8 ${
                              selectable
                                ? "cursor-pointer hover:bg-[var(--color-bg-offwhite)]"
                                : matched
                                  ? "opacity-40"
                                  : "opacity-35"
                            } ${active ? "bg-[var(--color-accent-camel)]/15 font-medium" : ""}`}
                          >
                            <td className="px-3 py-2.5 font-medium text-black">{row.size}</td>
                            <td className="px-3 py-2.5 text-[var(--color-text-muted)]">
                              {formatRange(row.chestIn[0], row.chestIn[1], measureUnit)}
                            </td>
                            <td className="px-3 py-2.5 text-[var(--color-text-muted)]">
                              {formatRange(row.waistIn[0], row.waistIn[1], measureUnit)}
                            </td>
                            <td className="px-3 py-2.5 text-[var(--color-text-muted)]">
                              {formatRange(row.hipsIn[0], row.hipsIn[1], measureUnit)}
                            </td>
                            <td className="px-3 py-2.5 font-medium text-black">{regionSize}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <p className="mt-2 text-[11px] text-[var(--color-text-muted)]">
                  Tap a row to select that size. Between sizes? WhatsApp us for a check.
                </p>
              </div>
            )}

            {sizeRow && (
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--color-text-muted)] border border-black/10 bg-[var(--color-bg-offwhite)] px-3 py-2">
                <span>
                  <strong className="text-black">Selected</strong> · {labelForSize(size)}
                  {activeFit ? ` (${activeFit.size})` : ""}
                </span>
                {activeFit && (
                  <>
                    <span>
                      Chest {formatRange(activeFit.chestIn[0], activeFit.chestIn[1], measureUnit)}
                    </span>
                    <span>
                      Waist {formatRange(activeFit.waistIn[0], activeFit.waistIn[1], measureUnit)}
                    </span>
                    <span>
                      Hips {formatRange(activeFit.hipsIn[0], activeFit.hipsIn[1], measureUnit)}
                    </span>
                    <span>
                      {sizeSystem} {fitRegionSize(sizeType, activeFit, sizeSystem)}
                    </span>
                  </>
                )}
                {sizeType === "footwear" && (
                  <>
                    <span>EU {sizeRow.EU}</span>
                    <span>UK {sizeRow.UK}</span>
                    <span>US {sizeRow.US}</span>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Quantity */}
          <div className="mt-6">
            <p className="text-xs tracking-[0.15em] uppercase text-[var(--color-text-muted)] mb-3">
              Quantity
            </p>
            <div className="inline-flex items-center border border-black/20">
              <button
                type="button"
                className="p-2.5"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-10 text-center text-sm font-medium">{qty}</span>
              <button
                type="button"
                className="p-2.5"
                onClick={() =>
                  setQty((q) =>
                    Math.min(selected?.stockQty || 1, q + 1)
                  )
                }
                aria-label="Increase quantity"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={handleAdd}
              disabled={!inStock}
              className="btn-outline w-full py-3.5 text-sm disabled:opacity-40"
            >
              {inStock ? "Add to cart" : "Sold out"}
            </button>
            <button
              type="button"
              onClick={handleBuyNow}
              disabled={!inStock}
              className="btn-camel w-full py-3.5 text-sm font-semibold tracking-wide disabled:opacity-40"
            >
              Buy now
            </button>
          </div>

          {selected && (
            <p className="mt-3 text-xs text-[var(--color-text-muted)]">
              {sizeSystem} {labelForSize(size)} / {color} — {formatKes(pricing.current)}
              {inStock ? " · In stock, ready to ship" : " · Out of stock"}
            </p>
          )}

          {/* Sales communicator — store before they leave the product */}
          <div className="mt-8 border border-black/10 bg-[var(--color-bg-offwhite)] px-4 py-4">
            <p className="text-sm font-[family-name:var(--font-cormorant)] italic leading-snug">
              Want this in your hands today? Call the store — we&apos;ll confirm size
              &amp; colour before you visit.
            </p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold tracking-wide">
              <a
                href={`tel:${phonePrimary.replace(/[^\d+]/g, "")}`}
                className="hover:text-[var(--color-accent-camel)]"
              >
                {phonePrimary}
              </a>
              <a
                href={`tel:${phoneSecondary.replace(/[^\d+]/g, "")}`}
                className="hover:text-[var(--color-accent-camel)]"
              >
                {phoneSecondary}
              </a>
            </div>
          </div>

          {/* Trust row */}
          <ul className="mt-6 space-y-2.5 text-sm">
            <li className="flex gap-2">
              <span className="text-[var(--color-accent-camel)]">•</span>
              Free Shipping On Orders Above KES 10,000
            </li>
            <li className="flex gap-2">
              <span className="text-[var(--color-accent-camel)]">•</span>
              Easy Returns & Exchanges
            </li>
            <li className="flex gap-2">
              <span className="text-[var(--color-accent-camel)]">•</span>
              On Time Delivery
            </li>
            <li className="flex gap-2">
              <span className="text-[var(--color-accent-camel)]">•</span>
              {inStock ? "In stock, ready to ship" : "Backordered, shipping soon"}
            </li>
          </ul>

          <button
            type="button"
            onClick={() => setDetailsOpen(true)}
            className="mt-10 flex w-full items-center justify-between border-t border-b border-black/10 py-4 text-left"
          >
            <span className="text-sm font-semibold tracking-wide">Product details</span>
            <ChevronRight className="h-4 w-4 text-[var(--color-text-muted)]" />
          </button>

          {reviewCount > 0 && (
            <a
              href="#reviews"
              className="mt-4 inline-block text-xs text-[var(--color-text-muted)] hover:text-[var(--color-accent-camel)]"
            >
              Rated {reviewAverage.toFixed(1)} / 5 from {reviewCount} review
              {reviewCount === 1 ? "" : "s"} — see reviews
            </a>
          )}
        </div>
      </div>

      {/* Reviews first — then related products */}
      <div className="mt-10 md:mt-14 space-y-0">
        <ProductReviews
          productId={product.id}
          productName={product.name}
          productImage={images[0]?.url}
          initialReviews={reviews}
          initialAverage={reviewAverage}
          initialCount={reviewCount}
        />

        {related.length > 0 && (
          <section className="mt-12 md:mt-16 pt-10 border-t border-black/10">
            <h2 className="font-[family-name:var(--font-cormorant)] text-2xl md:text-3xl font-medium mb-2">
              We think you&apos;ll love
            </h2>
            <p className="text-sm text-[var(--color-text-muted)] mb-8">
              Pairs well with
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Product details — slides in from right */}
      {detailsOpen && (
        <div className="fixed inset-0 z-[80]">
          <button
            type="button"
            className="absolute inset-0 bg-black/45"
            aria-label="Close product details"
            onClick={() => setDetailsOpen(false)}
          />
          <aside
            className="absolute inset-y-0 right-0 w-full max-w-md bg-white shadow-2xl animate-slide-in-right flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-details-title"
          >
            <div className="flex items-center justify-between px-5 h-16 border-b border-black/8 shrink-0">
              <h2
                id="product-details-title"
                className="font-[family-name:var(--font-syne)] text-lg font-bold"
              >
                Product details
              </h2>
              <button
                type="button"
                onClick={() => setDetailsOpen(false)}
                className="p-2"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5">
              <p className="font-[family-name:var(--font-syne)] text-xl font-bold tracking-tight">
                {product.name}
              </p>
              {category && (
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[var(--color-accent-camel)]">
                  {category.name}
                </p>
              )}
              <p className="mt-2 text-sm font-semibold">{formatKes(pricing.current)}</p>

              <div className="mt-8 border-t border-black/10">
                {sections.map((s) => (
                  <div key={s.id} className="border-b border-black/10">
                    <button
                      type="button"
                      className="flex w-full items-center justify-between py-4 text-left"
                      onClick={() =>
                        setOpenSection(openSection === s.id ? null : s.id)
                      }
                    >
                      <span className="text-sm font-semibold tracking-wide">
                        {s.title}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 transition-transform ${
                          openSection === s.id ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {openSection === s.id && (
                      <p className="pb-4 text-sm text-[var(--color-text-muted)] leading-relaxed whitespace-pre-line">
                        {s.body}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Lightbox for different views */}
      {lightbox && (
        <div className="fixed inset-0 z-[80] bg-black/90 flex items-center justify-center">
          <button
            type="button"
            className="absolute top-4 right-4 text-white p-2"
            onClick={() => setLightbox(false)}
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>
          <button
            type="button"
            className="absolute left-4 text-white p-2"
            onClick={() =>
              setActiveImage((i) => (i - 1 + images.length) % images.length)
            }
            aria-label="Previous"
          >
            <ChevronLeft className="h-8 w-8" />
          </button>
          <div className="relative w-full max-w-3xl aspect-square mx-12">
            <Image
              src={images[activeImage]?.url || "/logo.jpg"}
              alt={product.name}
              fill
              className="object-contain"
              sizes="90vw"
            />
          </div>
          <button
            type="button"
            className="absolute right-4 text-white p-2"
            onClick={() => setActiveImage((i) => (i + 1) % images.length)}
            aria-label="Next"
          >
            <ChevronRight className="h-8 w-8" />
          </button>
          <p className="absolute bottom-6 text-white/70 text-sm">
            {activeImage + 1} / {images.length}
          </p>
        </div>
      )}
    </div>
  );
}
