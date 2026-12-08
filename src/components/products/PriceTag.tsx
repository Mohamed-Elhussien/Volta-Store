import { formatPrice } from "@/lib/utils";
import type { Product } from "@/types";

export default function PriceTag({ product, large = false }: { product: Product; large?: boolean }) {
  return (
    <p className="flex flex-wrap items-baseline gap-x-3">
      <span className={`font-display font-extrabold tabular-nums ${large ? "text-4xl" : "text-xl"}`}>
        {formatPrice(product.price)}
      </span>
      {product.originalPrice && product.originalPrice > product.price && (
        <span className="text-sm tabular-nums text-steel line-through">
          <span className="sr-only">Was </span>
          {formatPrice(product.originalPrice)}
        </span>
      )}
    </p>
  );
}
