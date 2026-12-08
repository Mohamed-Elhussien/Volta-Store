import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { CartItem } from "@/types";
import { calculateBill, getSubtotal, getTotalItems, MAX_QUANTITY } from "@/lib/calculations";
import { getCartLines } from "@/lib/cart";
import { getProductById } from "@/lib/products";

interface CartState {
  /** Only ids and quantities are stored. Names, prices and images come from the catalogue. */
  items: CartItem[];
  /** True once the persisted cart has been read from localStorage (see CartHydrator). */
  hydrated: boolean;
  addItem: (id: string, quantity?: number) => void;
  removeItem: (id: string) => void;
  increaseQuantity: (id: string) => void;
  decreaseQuantity: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  /** Drops saved entries whose product is no longer in the catalogue. */
  pruneUnavailable: () => void;
}

const clamp = (quantity: number) => Math.min(MAX_QUANTITY, Math.max(1, Math.floor(quantity)));

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      hydrated: false,

      addItem: (id, quantity = 1) =>
        set((state) => {
          if (!getProductById(id)) return state; // ignore unknown products
          const existing = state.items.find((i) => i.id === id);
          if (existing) {
            return {
              items: state.items.map((i) => (i.id === id ? { ...i, quantity: clamp(i.quantity + quantity) } : i)),
            };
          }
          return { items: [...state.items, { id, quantity: clamp(quantity) }] };
        }),

      removeItem: (id) => set((state) => ({ items: state.items.filter((i) => i.id !== id) })),

      increaseQuantity: (id) =>
        set((state) => ({
          items: state.items.map((i) => (i.id === id ? { ...i, quantity: clamp(i.quantity + 1) } : i)),
        })),

      decreaseQuantity: (id) =>
        set((state) => ({
          items: state.items.map((i) => (i.id === id ? { ...i, quantity: clamp(i.quantity - 1) } : i)),
        })),

      updateQuantity: (id, quantity) => {
        if (!Number.isFinite(quantity)) return; // ignore invalid input
        set((state) => ({
          items: state.items.map((i) => (i.id === id ? { ...i, quantity: clamp(quantity) } : i)),
        }));
      },

      clearCart: () => set({ items: [] }),

      pruneUnavailable: () =>
        set((state) => {
          const items = state.items.filter((i) => getProductById(i.id));
          return items.length === state.items.length ? state : { items };
        }),
    }),
    {
      name: "volta-cart",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
      // Version 0 carts also stored name, price and image. Keep only id and quantity.
      migrate: (persisted) => {
        const old = persisted as { items?: { id?: unknown; quantity?: unknown }[] } | null;
        const items: CartItem[] = [];
        for (const entry of old?.items ?? []) {
          if (typeof entry.id === "string" && typeof entry.quantity === "number") {
            items.push({ id: entry.id, quantity: clamp(entry.quantity) });
          }
        }
        return { items };
      },
      // Read localStorage after mount (see CartHydrator) so server and client markup match.
      skipHydration: true,
    },
  ),
);

/* Selectors: components subscribe only to the value they render. */
export const selectItems = (state: CartState) => state.items;
export const selectTotalItems = (state: CartState) => getTotalItems(state.items);
export const selectSubtotal = (state: CartState) => getSubtotal(getCartLines(state.items));
export const selectFinalTotal = (state: CartState) => calculateBill(selectSubtotal(state)).total;
