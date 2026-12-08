"use client";

import Link from "next/link";
import { Trash2 } from "lucide-react";
import QuantityControl from "@/components/ui/QuantityControl";
import SafeImage from "@/components/ui/SafeImage";
import { getLineTotal } from "@/lib/calculations";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";
import type { CartLine } from "@/types";

export default function CartItem({ line }: { line: CartLine }) {
  const { product, quantity } = line;
  const increase = useCartStore((s) => s.increaseQuantity);
  const decrease = useCartStore((s) => s.decreaseQuantity);
  const update = useCartStore((s) => s.updateQuantity);
  const remove = useCartStore((s) => s.removeItem);

  return (
    <li className="grid grid-cols-[96px_1fr] gap-x-4 gap-y-4 py-6 sm:grid-cols-[128px_1fr_auto]">
      <Link href={`/products/${product.id}`} className="relative aspect-square bg-mist" tabIndex={-1} aria-hidden>
        <SafeImage src={product.image} alt="" fill sizes="128px" className="object-cover" />
      </Link>

      <div className="flex flex-col justify-between">
        <div>
          <h3 className="font-display text-lg font-bold leading-tight">
            <Link href={`/products/${product.id}`} className="decoration-volt decoration-2 underline-offset-4 hover:underline">
              {product.name}
            </Link>
          </h3>
          <p className="mt-1 text-sm tabular-nums text-steel">{formatPrice(product.price)} each</p>
        </div>
        <button
          type="button"
          onClick={() => remove(product.id)}
          className="mt-3 inline-flex min-h-[44px] w-fit items-center gap-1.5 text-sm font-semibold text-steel hover:text-flare"
          aria-label={`Remove ${product.name} from cart`}
        >
          <Trash2 size={16} aria-hidden />
          Remove
        </button>
      </div>

      <div className="col-span-2 flex items-center justify-between sm:col-span-1 sm:flex-col sm:items-end sm:justify-between">
        <QuantityControl
          name={product.name}
          value={quantity}
          onDecrease={() => decrease(product.id)}
          onIncrease={() => increase(product.id)}
          onChange={(value) => update(product.id, value)}
        />
        <p className="font-display text-xl font-extrabold tabular-nums">
          {formatPrice(getLineTotal({ price: product.price, quantity }))}
        </p>
      </div>
    </li>
  );
}
