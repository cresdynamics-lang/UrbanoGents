"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import slugify from "slugify";
import { Prisma } from "@prisma/client";

async function requireAdmin() {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");
  return session;
}

export async function upsertCategory(formData: FormData) {
  await requireAdmin();
  const id = formData.get("id") as string | null;
  const name = String(formData.get("name") || "").trim();
  const sortOrder = Number(formData.get("sortOrder") || 0);
  const active = formData.get("active") === "on";
  const image = String(formData.get("image") || "") || null;
  if (!name) throw new Error("Name required");
  const slug = slugify(name, { lower: true, strict: true });

  if (id) {
    await prisma.category.update({
      where: { id },
      data: { name, slug, sortOrder, active, image },
    });
  } else {
    await prisma.category.create({
      data: { name, slug, sortOrder, active, image },
    });
  }
  revalidatePath("/admin/categories");
  revalidatePath("/");
}

export async function deleteCategory(id: string) {
  await requireAdmin();
  await prisma.category.delete({ where: { id } });
  revalidatePath("/admin/categories");
}

export async function toggleProductActive(id: string, active: boolean) {
  await requireAdmin();
  await prisma.product.update({ where: { id }, data: { active } });
  revalidatePath("/admin/products");
}

export async function deleteProduct(id: string) {
  await requireAdmin();
  await prisma.product.delete({ where: { id } });
  revalidatePath("/admin/products");
}

export async function saveProduct(data: {
  id?: string;
  name: string;
  description: string;
  fabricCare: string;
  price: number;
  salePrice?: number | null;
  categoryIds: string[];
  isNewArrival: boolean;
  isBestSeller: boolean;
  active: boolean;
  images: string[];
  variants: {
    size: string;
    colorName: string;
    colorHex: string;
    stockQty: number;
  }[];
}) {
  await requireAdmin();
  const slug = slugify(data.name, { lower: true, strict: true });

  const payload = {
    name: data.name,
    slug,
    description: data.description,
    fabricCare: data.fabricCare,
    price: new Prisma.Decimal(data.price),
    salePrice:
      data.salePrice != null && data.salePrice > 0
        ? new Prisma.Decimal(data.salePrice)
        : null,
    isNewArrival: data.isNewArrival,
    isBestSeller: data.isBestSeller,
    active: data.active,
  };

  let productId = data.id;
  if (productId) {
    await prisma.product.update({ where: { id: productId }, data: payload });
  } else {
    const created = await prisma.product.create({ data: payload });
    productId = created.id;
  }

  await prisma.productCategory.deleteMany({ where: { productId } });
  if (data.categoryIds.length) {
    await prisma.productCategory.createMany({
      data: data.categoryIds.map((categoryId) => ({
        productId: productId!,
        categoryId,
      })),
    });
  }

  await prisma.productImage.deleteMany({ where: { productId } });
  if (data.images.length) {
    await prisma.productImage.createMany({
      data: data.images.map((url, i) => ({
        productId: productId!,
        url,
        sortOrder: i,
      })),
    });
  }

  await prisma.productVariant.deleteMany({ where: { productId } });
  if (data.variants.length) {
    await prisma.productVariant.createMany({
      data: data.variants.map((v) => ({
        productId: productId!,
        size: v.size,
        colorName: v.colorName,
        colorHex: v.colorHex || "#0B0B0C",
        stockQty: v.stockQty,
      })),
    });
  }

  revalidatePath("/admin/products");
  revalidatePath("/shop");
  revalidatePath(`/product/${slug}`);
  return productId;
}

export async function addToSale(productId: string) {
  await requireAdmin();
  await prisma.saleEntry.upsert({
    where: { productId },
    update: {},
    create: { productId },
  });
  revalidatePath("/admin/sale");
  revalidatePath("/sale");
  revalidatePath("/");
}

export async function removeFromSale(productId: string) {
  await requireAdmin();
  await prisma.saleEntry.delete({ where: { productId } }).catch(() => null);
  revalidatePath("/admin/sale");
  revalidatePath("/sale");
  revalidatePath("/");
}

export async function toggleSaleAds(productId: string, runningOnAds: boolean) {
  await requireAdmin();
  await prisma.saleEntry.update({
    where: { productId },
    data: { runningOnAds },
  });
  revalidatePath("/admin/sale");
}

export async function updateSaleAdImage(productId: string, adImageUrl: string) {
  await requireAdmin();
  await prisma.saleEntry.update({
    where: { productId },
    data: { adImageUrl },
  });
  revalidatePath("/admin/sale");
}

export async function updateOrderStatus(orderId: string, status: string) {
  await requireAdmin();
  await prisma.order.update({
    where: { id: orderId },
    data: { status: status as "NEW" | "CONFIRMED" | "FULFILLED" | "COMPLETED" | "CANCELLED" },
  });
  revalidatePath("/admin/orders");
  revalidatePath(`/admin/orders/${orderId}`);
}

export async function updateOrderNotes(orderId: string, staffNotes: string) {
  await requireAdmin();
  await prisma.order.update({
    where: { id: orderId },
    data: { staffNotes },
  });
  revalidatePath(`/admin/orders/${orderId}`);
}

export async function updateCustomerNotes(customerId: string, notes: string) {
  await requireAdmin();
  await prisma.customer.update({
    where: { id: customerId },
    data: { notes },
  });
  revalidatePath(`/admin/customers/${customerId}`);
}

export async function bulkSetProductsActive(ids: string[], active: boolean) {
  await requireAdmin();
  await prisma.product.updateMany({
    where: { id: { in: ids } },
    data: { active },
  });
  revalidatePath("/admin/products");
}
