import type { Bill, CartItem, CartLine } from "@/types";

export const TAX_RATE = 0.14;
export const SHIPPING_FEE = 25;
export const FREE_SHIPPING_THRESHOLD = 1000;
export const MAX_QUANTITY = 100;

const round2 = (n: number) => Math.round(n * 100) / 100;

export function getLineTotal(item: { price: number; quantity: number }): number {
  return round2(item.price * item.quantity);
}

export function getTotalItems(items: Pick<CartItem, "quantity">[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function getSubtotal(lines: CartLine[]): number {
  return round2(lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0));
}

/** Turns a subtotal into the full bill: shipping, tax and the final total. */
export function calculateBill(subtotal: number): Bill {
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const tax = round2(subtotal * TAX_RATE);
  return { subtotal, shipping, tax, total: round2(subtotal + shipping + tax) };
}
