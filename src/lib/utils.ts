import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatKes(amount: number | string) {
  const value = typeof amount === "string" ? Number(amount) : amount;
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export function productPrice(product: {
  price: number | string;
  salePrice?: number | string | null;
  saleEntry?: { id: string } | null;
}) {
  const base = Number(product.price);
  const sale = product.salePrice != null ? Number(product.salePrice) : null;
  const onSale = Boolean(product.saleEntry) || (sale != null && sale < base);
  return {
    base,
    current: onSale && sale != null ? sale : base,
    onSale: onSale && sale != null && sale < base,
  };
}

export function generateOrderNumber() {
  const now = new Date();
  const stamp = now.toISOString().slice(0, 10).replace(/-/g, "");
  const rand = Math.floor(Math.random() * 9000) + 1000;
  return `UG-${stamp}-${rand}`;
}
