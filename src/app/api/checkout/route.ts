import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { generateOrderNumber } from "@/lib/utils";
import { createIntaSendCheckout } from "@/lib/intasend";
import { confirmOrderPayment } from "@/lib/orders";
import { Prisma } from "@prisma/client";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      name,
      phone,
      email,
      address,
      notes = "",
      paymentMethod = "mpesa",
      deliveryZone = "NAIROBI",
      deliveryFee = 0,
      items,
    } = body;

    if (!name || !phone || !address || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const subtotal = items.reduce(
      (sum: number, i: { unitPrice: number; quantity: number }) =>
        sum + Number(i.unitPrice) * Number(i.quantity),
      0
    );
    const fee = Number(deliveryFee) || 0;
    const total = subtotal + fee;

    let customer = await prisma.customer.findFirst({ where: { phone } });
    if (customer) {
      customer = await prisma.customer.update({
        where: { id: customer.id },
        data: { name, email: email || customer.email },
      });
    } else {
      customer = await prisma.customer.create({
        data: { name, phone, email: email || null },
      });
    }

    const orderNumber = generateOrderNumber();
    const order = await prisma.order.create({
      data: {
        orderNumber,
        channel: "CHECKOUT",
        status: "NEW",
        customerId: customer.id,
        customerName: name,
        customerPhone: phone,
        customerEmail: email || null,
        shippingAddress: address || null,
        deliveryZone: String(deliveryZone),
        deliveryFee: new Prisma.Decimal(fee),
        notes,
        subtotal: new Prisma.Decimal(subtotal),
        total: new Prisma.Decimal(total),
        paymentMethod,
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

    const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
    const nameParts = name.trim().split(/\s+/);
    const checkout = await createIntaSendCheckout({
      first_name: nameParts[0] || name,
      last_name: nameParts.slice(1).join(" ") || name,
      email: email || `${phone}@urbanogents.local`,
      phone_number: phone,
      amount: total,
      api_ref: orderNumber,
      redirect_url: `${baseUrl}/checkout/success?order=${orderNumber}`,
      comment: `Urbano Gents order ${orderNumber}`,
    });

    await prisma.order.update({
      where: { id: order.id },
      data: { intasendInvoiceId: checkout.id },
    });

    if (checkout.mock) {
      // Simulate paid + stock decrement in dev
      await confirmOrderPayment(order.id);
    }

    return NextResponse.json({
      ok: true,
      orderNumber,
      checkoutUrl: checkout.url,
    });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Checkout failed" },
      { status: 500 }
    );
  }
}
