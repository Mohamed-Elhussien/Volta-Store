"use client";

import { useMemo } from "react";
import Link from "next/link";
import CartItem from "@/components/cart/CartItem";
import CartSummary from "@/components/cart/CartSummary";
import { calculateBill, getSubtotal } from "@/lib/calculations";
import { getCartLines } from "@/lib/cart";
import { selectItems, useCartStore } from "@/store/cart-store";

export default function CartContent() {
  const hydrated = useCartStore((s) => s.hydrated);
  const items = useCartStore(selectItems);
  const clearCart = useCartStore((s) => s.clearCart);
  // Prices come from the catalogue, so they are always current.
  const lines = useMemo(() => getCartLines(items), [items]);

  if (!hydrated) {
    return <div className="h-64 animate-pulse bg-mist/60" aria-label="Loading your cart" role="status" />;
  }

  if (lines.length === 0) {
    return (
      <div className="border border-ink/20 p-10 md:p-16">
        <h2 className="font-display text-4xl font-extrabold tracking-tighter md:text-5xl">Your cart is empty.</h2>
        <p className="mt-3 max-w-md text-steel">Add a laptop, a keyboard, anything. Your picks will wait here.</p>
        <Link href="/" className="btn btn-volt mt-8 px-7 py-4 text-base">
          Back to the homepage
        </Link>
      </div>
    );
  }

  const bill = calculateBill(getSubtotal(lines));

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-8">
        <ul className="divide-y divide-ink/20 border-y border-ink/20">
          {lines.map((line) => (
            <CartItem key={line.product.id} line={line} />
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <Link href="/products" className="font-semibold underline decoration-2 underline-offset-8 hover:decoration-volt">
            Continue shopping
          </Link>
          <button type="button" onClick={clearCart} className="min-h-[44px] text-sm font-semibold text-steel hover:text-flare">
            Empty cart
          </button>
        </div>
      </div>

      <div className="lg:col-span-4">
        <CartSummary bill={bill}>
          <Link href="/checkout" className="btn btn-volt w-full py-4 text-base">
            Proceed to checkout
          </Link>
        </CartSummary>
      </div>
    </div>
  );
}
