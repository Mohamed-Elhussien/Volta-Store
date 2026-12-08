"use client";

import { useEffect } from "react";
import { useCartStore } from "@/store/cart-store";

/** Loads the saved cart from localStorage once, after the first client render. */
export default function CartHydrator() {
  useEffect(() => {
    Promise.resolve(useCartStore.persist.rehydrate()).finally(() => {
      useCartStore.getState().pruneUnavailable();
      useCartStore.setState({ hydrated: true });
    });
  }, []);

  return null;
}
