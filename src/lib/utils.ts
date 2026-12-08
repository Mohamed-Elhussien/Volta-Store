import type { Product } from "@/types";

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const dateTime = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeStyle: "short" });

export function formatPrice(value: number): string {
  return currency.format(value);
}

export function formatDate(iso: string): string {
  return dateTime.format(new Date(iso));
}

/** Whole-number discount percentage, or 0 when the product is not discounted. */
export function getDiscountPercent(product: Pick<Product, "price" | "originalPrice">): number {
  const { price, originalPrice } = product;
  if (!originalPrice || originalPrice <= price) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}
