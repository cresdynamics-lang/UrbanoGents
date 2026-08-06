import { prisma } from "./prisma";

export async function confirmOrderPayment(orderId: string) {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { items: true },
  });
  if (!order || order.paymentStatus === "paid") return;

  await prisma.$transaction(async (tx) => {
    await tx.order.update({
      where: { id: orderId },
      data: { paymentStatus: "paid", status: "CONFIRMED" },
    });

    for (const item of order.items) {
      if (!item.productId) continue;
      const variant = await tx.productVariant.findFirst({
        where: {
          productId: item.productId,
          size: item.size,
          colorName: item.color,
        },
      });
      if (variant) {
        await tx.productVariant.update({
          where: { id: variant.id },
          data: { stockQty: Math.max(0, variant.stockQty - item.quantity) },
        });
      }
    }
  });
}

export async function confirmOrderByNumber(orderNumber: string) {
  const order = await prisma.order.findUnique({ where: { orderNumber } });
  if (order) await confirmOrderPayment(order.id);
}
