"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Plus } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import type { Product } from "@/types";

interface AddToCartButtonProps {
  product: Pick<Product, "id" | "name">;
  className?: string;
}

export default function AddToCartButton({ product, className = "btn-ink w-full" }: AddToCartButtonProps) {
  const addItem = useCartStore((s) => s.addItem);
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  function handleClick() {
    addItem(product.id);
    setAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1600);
  }

  return (
    <button type="button" onClick={handleClick} className={`btn ${className}`} aria-label={`Add ${product.name} to cart`}>
      {added ? <Check size={16} aria-hidden /> : <Plus size={16} aria-hidden />}
      <span aria-live="polite">{added ? "Added" : "Add to cart"}</span>
    </button>
  );
}
