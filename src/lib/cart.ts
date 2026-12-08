import type { CartItem, CartLine, OrderItem } from "@/types";
import { getProductById } from "@/lib/products";

/** Joins stored cart entries with the catalogue. Entries whose product no longer exists are skipped. */
export function getCartLines(items: CartItem[]): CartLine[] {
  const lines: CartLine[] = [];
  for (const { id, quantity } of items) {
    const product = getProductById(id);
    if (product) lines.push({ product, quantity });
  }
  return lines;
}

/** Freezes the current prices so a receipt never changes after the purchase. */
export function toOrderItems(lines: CartLine[]): OrderItem[] {
  return lines.map(({ product, quantity }) => ({
    id: product.id,
    name: product.name,
    price: product.price,
    image: product.image,
    quantity,
  }));
}
