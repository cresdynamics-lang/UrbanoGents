import { notFound } from "next/navigation";
import { StoreShell } from "@/components/store/StoreShell";
import { ProductDetail } from "@/components/store/ProductDetail";
import {
  getActiveCategories,
  getProductBySlug,
  getProducts,
  getSiteSettings,
} from "@/lib/catalog";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [product, categories, settings] = await Promise.all([
    getProductBySlug(slug),
    getActiveCategories(),
    getSiteSettings(),
  ]);
  if (!product) notFound();

  const publishedReviews = await prisma.productReview.findMany({
    where: { productId: product.id, published: true },
    orderBy: { createdAt: "desc" },
    take: 50,
    select: {
      id: true,
      rating: true,
      body: true,
      reviewerName: true,
      isAnonymous: true,
      createdAt: true,
    },
  });
  const reviewCount = publishedReviews.length;
  const reviewAverage =
    reviewCount === 0
      ? 0
      : Math.round(
          (publishedReviews.reduce((s, r) => s + r.rating, 0) / reviewCount) * 10
        ) / 10;

  const categoryIds = product.categories.map((c) => c.categoryId);
  const relatedRaw = await prisma.product.findMany({
    where: {
      active: true,
      id: { not: product.id },
      ...(categoryIds.length
        ? { categories: { some: { categoryId: { in: categoryIds } } } }
        : {}),
    },
    include: {
      images: { orderBy: { sortOrder: "asc" } },
      variants: true,
      saleEntry: true,
    },
    take: 4,
    orderBy: { createdAt: "desc" },
  });

  // Fallback if same-category related is empty
  const related =
    relatedRaw.length > 0
      ? relatedRaw
      : (await getProducts({ take: 4 })).filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <StoreShell
      categories={categories}
      settings={settings}
      productName={product.name}
    >
      <ProductDetail
        product={{
          ...product,
          price: Number(product.price),
          salePrice: product.salePrice != null ? Number(product.salePrice) : null,
        }}
        policyText={settings.policyText}
        phonePrimary={settings.phonePrimary}
        phoneSecondary={settings.phoneSecondary}
        reviews={publishedReviews.map((r) => ({
          ...r,
          createdAt: r.createdAt.toISOString(),
        }))}
        reviewAverage={reviewAverage}
        reviewCount={reviewCount}
        related={related.map((p) => ({
          ...p,
          price: Number(p.price),
          salePrice: p.salePrice != null ? Number(p.salePrice) : null,
        }))}
      />
    </StoreShell>
  );
}
