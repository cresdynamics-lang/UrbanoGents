import { StoreShell } from "@/components/store/StoreShell";
import { HeroSlideshow } from "@/components/store/HeroSlideshow";
import { ReviewsStrip } from "@/components/store/ReviewsStrip";
import { FaqSection } from "@/components/store/FaqSection";
import { CuratedShelf } from "@/components/store/CuratedShelf";
import { StorePulse } from "@/components/store/StorePulse";
import { InstagramFeed } from "@/components/store/InstagramFeed";
import { CompleteTheLook } from "@/components/store/CompleteTheLook";
import { PromoSlides } from "@/components/store/PromoSlides";
import {
  getActiveCategories,
  getProducts,
  getSiteSettings,
} from "@/lib/catalog";
import { getInstagramFeed } from "@/lib/instagram";

export const dynamic = "force-dynamic";

type ProductList = Awaited<ReturnType<typeof getProducts>>;

function serialize(products: ProductList) {
  return products.map((p) => ({
    ...p,
    price: Number(p.price),
    salePrice: p.salePrice != null ? Number(p.salePrice) : null,
  }));
}

/** Merge category product lists, dedupe by id, take first N */
function mergeTake(lists: ProductList[], take = 4): ProductList {
  const seen = new Set<string>();
  const out: ProductList = [];
  for (const list of lists) {
    for (const p of list) {
      if (seen.has(p.id)) continue;
      seen.add(p.id);
      out.push(p);
      if (out.length >= take) return out;
    }
  }
  return out;
}

export default async function HomePage() {
  const [
    categories,
    settings,
    newArrivals,
    saleProducts,
    bestSellers,
    all,
    linenShirts,
    poloShirts,
    linenPants,
    trousers,
    shorts,
    suits,
    sandals,
    cardigans,
    instagramPosts,
  ] = await Promise.all([
    getActiveCategories(),
    getSiteSettings(),
    getProducts({ newArrivals: true, take: 8 }),
    getProducts({ onSale: true, take: 8 }),
    getProducts({ take: 8 }).then((list) =>
      list.filter((p) => p.isBestSeller).slice(0, 4)
    ),
    getProducts({ take: 4 }),
    getProducts({ categorySlug: "linen-shirts", take: 4 }),
    getProducts({ categorySlug: "polo-shirts", take: 4 }),
    getProducts({ categorySlug: "linen-pants", take: 4 }),
    getProducts({ categorySlug: "trousers", take: 4 }),
    getProducts({ categorySlug: "shorts", take: 4 }),
    getProducts({ categorySlug: "suits", take: 4 }),
    getProducts({ categorySlug: "sandals", take: 1 }),
    getProducts({ categorySlug: "cardigans", take: 1 }),
    getInstagramFeed(8),
  ]);

  const shirts = mergeTake([linenShirts, poloShirts], 4);
  const trousersShelf = mergeTake([linenPants, trousers], 4);
  const essentials = bestSellers.length ? bestSellers : all;

  const catBySlug = Object.fromEntries(categories.map((c) => [c.slug, c]));
  const fallbackImg = (products: ProductList, slug: string) =>
    catBySlug[slug]?.image ||
    products[0]?.images[0]?.url ||
    "https://placehold.co/800x1200/0B0B0C/B8935A/png?text=Shop";

  // Beach-style finishing carousel tiles (not a product grid)
  const lookTiles = [
    {
      id: "sandals",
      label: "Sandals",
      href: "/shop/sandals",
      image: fallbackImg(sandals, "sandals"),
    },
    {
      id: "cardigans",
      label: "Cardigans",
      href: "/shop/cardigans",
      image: fallbackImg(cardigans, "cardigans"),
    },
    {
      id: "polos",
      label: "Polos",
      href: "/shop/polo-shirts",
      image: fallbackImg(poloShirts, "polo-shirts"),
    },
    {
      id: "accessories",
      label: "Accessories",
      href: "/accessories",
      image: fallbackImg(sandals, "sandals"),
    },
    {
      id: "essentials",
      label: "Essentials",
      href: "/essentials",
      image:
        essentials[0]?.images[0]?.url ||
        "https://placehold.co/800x1200/0B0B0C/B8935A/png?text=Essentials",
    },
  ].filter((t) => {
    // Keep Accessories + Essentials always; category tiles only if category exists
    if (t.id === "accessories" || t.id === "essentials") return true;
    return Boolean(catBySlug[t.href.replace("/shop/", "")]);
  });

  const store = {
    phonePrimary: settings.phonePrimary,
    phoneSecondary: settings.phoneSecondary,
  };

  return (
    <StoreShell categories={categories} settings={settings}>
      <HeroSlideshow />

      {/* Opening sales line — talk before they call */}
      <section className="py-10 md:py-14 border-b border-black/8">
        <div className="mx-auto max-w-2xl px-4 text-center">
          <p className="text-[10px] tracking-[0.28em] uppercase text-[var(--color-accent-camel)] mb-3">
            Before you visit
          </p>
          <h2 className="font-[family-name:var(--font-cormorant)] text-2xl md:text-4xl font-medium leading-snug">
            Let the pieces speak first.
          </h2>
          <p className="mt-4 text-[15px] text-[var(--color-text-muted)] leading-relaxed tracking-[0.02em]">
            Urbano Gents is curated so you can fall for the fabric, the cut, and
            the colour online — then call the store knowing exactly what you want
            to try on.
          </p>
        </div>
      </section>

      <CuratedShelf
        kind="new"
        products={serialize(newArrivals)}
        href="/new-arrivals"
        store={store}
        whatsappNumber={settings.whatsappNumber}
        insertStoreAfter={0}
      />

      {/* Beach-style department shelves */}
      <CuratedShelf
        products={serialize(shirts)}
        href="/shop/linen-shirts"
        store={store}
        whatsappNumber={settings.whatsappNumber}
        insertStoreAfter={0}
        title="Shirts"
        talk="Linen and polos — breathable cuts with presence. Pick the one that already feels like yours."
      />

      <CuratedShelf
        products={serialize(trousersShelf)}
        href="/shop/linen-pants"
        store={store}
        whatsappNumber={settings.whatsappNumber}
        insertStoreAfter={0}
        title="Trousers"
        talk="Tailored for the climate you live in. Clean drape from desk to dusk."
      />

      <StorePulse
        phonePrimary={settings.phonePrimary}
        phoneSecondary={settings.phoneSecondary}
        addressTfMall={settings.addressTfMall}
        addressShujaa={settings.addressShujaa}
        whatsappNumber={settings.whatsappNumber}
        message="Found a favourite already? Call us — we’ll confirm stock and fit before you leave the house."
      />

      <PromoSlides
        variant="camel"
        messages={[
          "FREE DELIVERY IN NAIROBI OVER KES 10,000",
          "Shop linen",
          "Store credit or exchange",
          "Secure M-Pesa & Card",
          `Call ${settings.phonePrimary}`,
        ]}
      />

      <CuratedShelf
        kind="sale"
        products={serialize(saleProducts)}
        href="/sale"
        store={store}
        whatsappNumber={settings.whatsappNumber}
        whatsappOrder
        insertStoreAfter={0}
      />

      <ReviewsStrip />

      <CuratedShelf
        products={serialize(shorts)}
        href="/shop/shorts"
        store={store}
        whatsappNumber={settings.whatsappNumber}
        insertStoreAfter={0}
        title="Shorts"
        talk="Warm-weather ease with a gentleman’s finish. Built for heat, not the gym."
      />

      <CuratedShelf
        products={serialize(suits)}
        href="/shop/suits"
        store={store}
        whatsappNumber={settings.whatsappNumber}
        insertStoreAfter={0}
        title="Suits"
        talk="Sharp when it counts. Call the floor if you want us to hold your size."
      />

      <CompleteTheLook tiles={lookTiles} />

      <CuratedShelf
        kind="essentials"
        products={serialize(essentials)}
        href="/essentials"
        store={store}
        whatsappNumber={settings.whatsappNumber}
        insertStoreAfter={0}
      />

      <FaqSection />

      <InstagramFeed
        posts={instagramPosts}
        profileUrl={settings.instagramUrl}
        followerCallout={settings.followerCallout}
      />

      <StorePulse
        variant="invite"
        phonePrimary={settings.phonePrimary}
        phoneSecondary={settings.phoneSecondary}
        addressTfMall={settings.addressTfMall}
        addressShujaa={settings.addressShujaa}
        whatsappNumber={settings.whatsappNumber}
        message="Ready when you are. Call, WhatsApp, or walk into TF Mall & Shujaa — the wardrobe is waiting."
      />
    </StoreShell>
  );
}
