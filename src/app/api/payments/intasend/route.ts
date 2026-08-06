import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { confirmOrderByNumber, confirmOrderPayment } from "@/lib/orders";

export async function POST(req: Request) {
  try {
    const secret = process.env.INTASEND_WEBHOOK_SECRET;
    if (secret) {
      const header = req.headers.get("x-intasend-signature") || "";
      if (header !== secret) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
    }

    const body = await req.json();
    const state = body?.state || body?.invoice?.state || body?.data?.state;
    const apiRef =
      body?.api_ref ||
      body?.invoice?.api_ref ||
      body?.data?.api_ref ||
      body?.account_reference;
    const invoiceId = body?.invoice_id || body?.invoice?.id || body?.id;

    if (String(state).toUpperCase() === "COMPLETE" || String(state).toUpperCase() === "COMPLETED") {
      if (apiRef) {
        await confirmOrderByNumber(String(apiRef));
      } else if (invoiceId) {
        const order = await prisma.order.findFirst({
          where: { intasendInvoiceId: String(invoiceId) },
        });
        if (order) await confirmOrderPayment(order.id);
      }
    }

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Webhook failed" }, { status: 500 });
  }
}
