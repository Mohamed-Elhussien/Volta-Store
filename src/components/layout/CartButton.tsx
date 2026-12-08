"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { selectTotalItems, useCartStore } from "@/store/cart-store";

export default function CartButton() {
  // Shows 0 until the saved cart is loaded, so server and client markup agree.
  const count = useCartStore((s) => (s.hydrated ? selectTotalItems(s) : 0));

  return (
    <Link
      href="/cart"
      aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`}
      className="relative grid h-11 w-11 place-items-center transition-colors hover:bg-ink hover:text-paper"
    >
      <ShoppingBag size={22} aria-hidden />
      {count > 0 && (
        <span className="absolute right-0.5 top-0.5 grid h-5 min-w-5 place-items-center bg-volt px-1 text-xs font-bold tabular-nums text-ink">
          {count}
        </span>
      )}
    </Link>
  );
}
