/** Sales voice — how Urbano Gents talks through the product before a customer ever calls */

export type VoiceProduct = {
  slug: string;
  name: string;
  description?: string | null;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  saleEntry?: { id: string } | null;
  categories?: { category: { slug: string; name: string } }[];
};

const SLUG_LINES: Record<string, { hook: string; cherish: string }> = {
  "classic-linen-trouser": {
    hook: "Cut for Nairobi heat. Moves like you mean it.",
    cherish: "A clean drape that holds its line from desk to dusk.",
  },
  "relaxed-linen-shirt": {
    hook: "Breathable. Soft wash. Zero fuss.",
    cherish: "The open collar that makes every outfit look intentional.",
  },
  "essential-pique-polo": {
    hook: "Everyday premium — collar sharp, cut masculine.",
    cherish: "The polo you reach for when you want to look finished, fast.",
  },
  "knit-cardigan": {
    hook: "Light layer. Soft hand. Evening ready.",
    cherish: "Knit that elevates a tee without trying too hard.",
  },
  "leather-slide-sandal": {
    hook: "Warm-weather ease with a gentleman’s finish.",
    cherish: "The slide that completes the linen look.",
  },
  "cuban-collar-linen-shirt": {
    hook: "Resort collar. City confidence.",
    cherish: "Linen that looks like holiday — even on a Tuesday in town.",
  },
};

const CATEGORY_LINES: Record<string, string> = {
  "linen-pants": "Trousers that breathe — tailored for the climate you live in.",
  "linen-shirts": "Shirts with air in the weave and presence in the cut.",
  "polo-shirts": "Polos built for everyday polish — not gym leftovers.",
  cardigans: "Layers that finish the look without weighing you down.",
  sandals: "Footwear that respects the outfit — and the heat.",
};

export function productHook(product: VoiceProduct): string {
  const curated = SLUG_LINES[product.slug];
  if (curated) return curated.hook;
  if (product.isNewArrival) return "Just landed. Be the first to wear it well.";
  if (product.isBestSeller) return "A favourite for a reason — men keep coming back.";
  if (product.saleEntry) return "Campaign piece. Worth the call before it’s gone.";
  const cat = product.categories?.[0]?.category.slug;
  if (cat && CATEGORY_LINES[cat]) return CATEGORY_LINES[cat];
  const first = product.description?.split(/[.!?]/)[0]?.trim();
  if (first && first.length > 12 && first.length < 90) return `${first}.`;
  return "Masculine. Modern. Minimal. Made to be worn.";
}

export function productCherish(product: VoiceProduct): string {
  const curated = SLUG_LINES[product.slug];
  if (curated) return curated.cherish;
  return "Chosen for how it looks on you — not just how it looks on a hanger.";
}

export function shelfIntro(kind: "new" | "sale" | "essentials" | "shop"): {
  title: string;
  talk: string;
} {
  switch (kind) {
    case "new":
      return {
        title: "New Arrivals",
        talk: "These just walked into the room. Look closely — one of them is already yours.",
      };
    case "sale":
      return {
        title: "The Campaign Edit",
        talk: "Pieces we put on Meta for a reason. If it stops you scrolling, it will stop them when you walk in.",
      };
    case "essentials":
      return {
        title: "Essentials",
        talk: "The quiet heroes. Wear them twice a week and people still ask where you shop.",
      };
    default:
      return {
        title: "Shop Urbano Gents",
        talk: "Every piece here is curated for fit, fabric, and how it photographs in real light.",
      };
  }
}

export function formatStoreTel(phone: string) {
  return phone.replace(/[^\d+]/g, "");
}
