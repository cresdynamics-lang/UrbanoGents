import { prisma } from "./prisma";

export async function getSiteSettings() {
  const settings = await prisma.siteSettings.findUnique({
    where: { id: "default" },
  });
  return (
    settings || {
      id: "default",
      whatsappNumber: "254715075496",
      phonePrimary: "0115833121",
      phoneSecondary: "0715075496",
      addressTfMall: "TF Mall, Moi Avenue, 1st Floor 1C",
      addressShujaa: "Shujaa Mall, GB15",
      policyText: "No refund. Store credit or exchange accepted.",
      instagramUrl: "https://instagram.com/urbanogents",
      facebookUrl: "https://facebook.com/urbanogents",
      twitterUrl: "https://x.com/urbanogents",
      followerCallout: "76K+ followers",
      tagline: "Masculine. Modern. Minimal.",
    }
  );
}

export async function getActiveCategories() {
  return prisma.category.findMany({
    where: { active: true },
    orderBy: { sortOrder: "asc" },
  });
}

export const productInclude = {
  images: { orderBy: { sortOrder: "asc" as const } },
  variants: true,
  categories: { include: { category: true } },
  saleEntry: true,
} as const;

export async function getProductBySlug(slug: string) {
  return prisma.product.findFirst({
    where: { slug, active: true },
    include: productInclude,
  });
}

export async function getProducts(filters?: {
  categorySlug?: string;
  newArrivals?: boolean;
  onSale?: boolean;
  take?: number;
}) {
  return prisma.product.findMany({
    where: {
      active: true,
      ...(filters?.newArrivals ? { isNewArrival: true } : {}),
      ...(filters?.onSale ? { saleEntry: { isNot: null } } : {}),
      ...(filters?.categorySlug
        ? {
            categories: {
              some: { category: { slug: filters.categorySlug, active: true } },
            },
          }
        : {}),
    },
    include: productInclude,
    orderBy: { createdAt: "desc" },
    take: filters?.take,
  });
}
