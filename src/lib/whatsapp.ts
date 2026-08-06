import type { CartItem } from "./cart-store";

export function getWhatsAppNumber() {
  return process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "254715075496";
}

export function buildWhatsAppUrl(message: string, number?: string) {
  const phone = number || getWhatsAppNumber();
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function productInquiryMessage(productName: string) {
  return `Hi, I'd like to ask about ${productName}`;
}

export function saleOrderMessage(opts: {
  name: string;
  size?: string;
  color?: string;
  price: number;
  quantity?: number;
}) {
  const qty = opts.quantity ?? 1;
  const variant =
    opts.size || opts.color
      ? ` — ${[opts.size, opts.color].filter(Boolean).join(" / ")}`
      : "";
  return [
    "Hi Urbano Gents,",
    "I'd like to order this sale item:",
    "",
    `• ${opts.name}${variant} × ${qty} @ KES ${opts.price.toLocaleString()}`,
    `Total: KES ${(opts.price * qty).toLocaleString()}`,
    "",
    "Please confirm availability. Thank you!",
  ].join("\n");
}

export function cartOrderMessage(
  items: CartItem[],
  customerName?: string,
  total?: number
) {
  const lines = items.map(
    (i) =>
      `• ${i.name} — ${i.size} / ${i.color} × ${i.quantity} @ KES ${i.unitPrice.toLocaleString()}`
  );
  const totalLine =
    total != null
      ? `\nTotal: KES ${total.toLocaleString()}`
      : `\nTotal: KES ${items
          .reduce((s, i) => s + i.unitPrice * i.quantity, 0)
          .toLocaleString()}`;

  return [
    "Hi Urbano Gents,",
    customerName ? `My name is ${customerName}.` : null,
    "I'd like to order:",
    "",
    ...lines,
    totalLine,
    "",
    "Please confirm availability. Thank you!",
  ]
    .filter(Boolean)
    .join("\n");
}
