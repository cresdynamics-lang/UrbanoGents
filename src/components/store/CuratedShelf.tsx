import Link from "next/link";
import { ProductCard, type ProductCardData } from "./ProductCard";
import { productCherish, productHook, shelfIntro } from "@/lib/product-voice";

type ShelfKind = "new" | "sale" | "essentials" | "shop";

type StoreInfo = {
  phonePrimary: string;
  phoneSecondary: string;
};

/**
 * Product shelf — Beach-style static grid (2 / 3 cols).
 * Horizontal scroll is reserved for Complete The Look + reviews.
 */
export function CuratedShelf({
  kind = "shop",
  products,
  href,
  store: _store,
  whatsappNumber,
  whatsappOrder = false,
  insertStoreAfter: _insertStoreAfter = 0,
  title,
  talk,
}: {
  kind?: ShelfKind;
  products: ProductCardData[];
  href: string;
  store: StoreInfo;
  whatsappNumber?: string;
  whatsappOrder?: boolean;
  insertStoreAfter?: number;
  title?: string;
  talk?: string;
}) {
  void _store;
  void _insertStoreAfter;

  const defaults = shelfIntro(kind);
  const intro = {
    title: title ?? defaults.title,
    talk: talk ?? defaults.talk,
  };
  if (!products.length) return null;

  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="max-w-2xl mx-auto text-center mb-8 md:mb-12 px-1">
          <h2 className="font-[family-name:var(--font-cormorant)] text-[1.75rem] sm:text-3xl md:text-5xl font-medium tracking-[0.02em]">
            {intro.title}
          </h2>
          <p className="mt-3 md:mt-4 text-sm md:text-base text-[var(--color-text-muted)] leading-relaxed tracking-[0.02em]">
            {intro.talk}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-3 gap-y-10 md:gap-x-4 md:gap-y-12">
          {products.map((p) => (
            <CuratedProduct
              key={p.id}
              product={p}
              whatsappNumber={whatsappNumber}
              whatsappOrder={whatsappOrder}
            />
          ))}
        </div>

        <div className="mt-10 text-center">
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

function CuratedProduct({
  product,
  whatsappNumber,
  whatsappOrder,
}: {
  product: ProductCardData;
  whatsappNumber?: string;
  whatsappOrder?: boolean;
}) {
  const hook = productHook(product);
  const cherish = productCherish(product);

  return (
    <div className="flex flex-col">
      <ProductCard
        product={product}
        whatsappNumber={whatsappNumber}
        whatsappOrder={whatsappOrder}
      />
      <p className="mt-2 text-[12px] md:text-[13px] leading-snug text-[var(--color-text-muted)] tracking-[0.02em]">
        {hook}
      </p>
      <p className="mt-1 hidden sm:block text-[11px] leading-snug text-black/45 italic tracking-[0.01em] font-[family-name:var(--font-cormorant)]">
        {cherish}
      </p>
    </div>
  );
}
