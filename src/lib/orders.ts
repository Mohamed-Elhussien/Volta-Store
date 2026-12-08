import type { Order } from "@/types";
import { readJSON, writeJSON } from "@/lib/storage";

const ORDERS_KEY = "volta.orders";

export function generateOrderId(): string {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const suffix = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `VLT-${date}-${suffix}`;
}

export function saveOrder(order: Order): void {
  writeJSON(ORDERS_KEY, [...readJSON<Order[]>(ORDERS_KEY, []), order]);
}

export function getOrder(id: string): Order | null {
  return readJSON<Order[]>(ORDERS_KEY, []).find((o) => o.id === id) ?? null;
}
