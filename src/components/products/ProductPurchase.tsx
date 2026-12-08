"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check, Plus } from "lucide-react";
import QuantityControl from "@/components/ui/QuantityControl";
import { MAX_QUANTITY } from "@/lib/calculations";
import { useCartStore } from "@/store/cart-store";
import type { Product } from "@/types";

/** Quantity picker and Add to cart for the product detail page. */
export default function ProductPurchase({ product }: { product: Pick<Product, "id" | "name"> }) {
  const addItem = useCartStore((s) => s.addItem);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const clamp = (value: number) => Math.min(MAX_QUANTITY, Math.max(1, Math.floor(value)));

  function handleAdd() {
    addItem(product.id, quantity);
    setAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 2500);
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-4">
        <QuantityControl
          name={product.name}
          value={quantity}
          onDecrease={() => setQuantity((q) => clamp(q - 1))}
          onIncrease={() => setQuantity((q) => clamp(q + 1))}
          onChange={(value) => {
            if (Number.isFinite(value)) setQuantity(clamp(value));
          }}
        />
        <button type="button" onClick={handleAdd} className="btn btn-volt flex-1 px-8 py-4 text-base sm:flex-none">
          {added ? <Check size={18} aria-hidden /> : <Plus size={18} aria-hidden />}
          <span aria-live="polite">{added ? "Added to cart" : "Add to cart"}</span>
        </button>
      </div>
      {added && (
        <p className="mt-3 text-sm">
          <Link href="/cart" className="font-semibold underline decoration-2 underline-offset-4 hover:decoration-volt">
            View your cart
          </Link>
        </p>
      )}
    </div>
  );
}
