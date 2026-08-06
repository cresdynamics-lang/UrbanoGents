import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { generateOrderNumber } from "@/lib/utils";
import { Prisma } from "@prisma/client";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      items,
      customerName = "WhatsApp Customer",
      customerPhone = "",
      customerEmail,
      notes = "",
    } = body;

    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: "No items" }, { status: 400 });
    }

    const subtotal = items.reduce(
      (sum: number, i: { unitPrice: number; quantity: number }) =>
        sum + Number(i.unitPrice) * Number(i.quantity),
      0
    );

    let customerId: string | undefined;
    if (customerPhone) {
      let customer = await prisma.customer.findFirst({
        where: { phone: customerPhone },
      });
      if (customer) {
        customer = await prisma.customer.update({
          where: { id: customer.id },
          data: {
            name: customerName,
            email: customerEmail || customer.email,
          },
        });
      } else {
        customer = await prisma.customer.create({
          data: {
            name: customerName,
            phone: customerPhone,
            email: customerEmail || null,
          },
        });
      }
      customerId = customer.id;
    }

    const order = await prisma.order.create({
      data: {
        orderNumber: generateOrderNumber(),
        channel: "WHATSAPP",
        status: "NEW",
        customerId,
        customerName,
        customerPhone: customerPhone || "whatsapp",
        customerEmail: customerEmail || null,
        notes,
        subtotal: new Prisma.Decimal(subtotal),
        total: new Prisma.Decimal(subtotal),
        paymentMethod: "whatsapp",
        paymentStatus: "pending",
        items: {
          create: items.map(
            (i: {
              productId?: string;
              productName: string;
              size: string;
              color: string;
              quantity: number;
              unitPrice: number;
              imageUrl?: string;
              isSaleItem?: boolean;
            }) => ({
              productId: i.productId || null,
              productName: i.productName,
              size: i.size,
              color: i.color,
              quantity: Number(i.quantity),
              unitPrice: new Prisma.Decimal(i.unitPrice),
              imageUrl: i.imageUrl || null,
              isSaleItem: Boolean(i.isSaleItem),
            })
          ),
        },
      },
    });

    return NextResponse.json({ ok: true, orderNumber: order.orderNumber });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Failed to log order" }, { status: 500 });
  }
}
