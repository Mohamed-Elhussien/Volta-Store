import Link from "next/link";
import SafeImage from "@/components/ui/SafeImage";
import AddToCartButton from "@/components/products/AddToCartButton";
import PriceTag from "@/components/products/PriceTag";
import { getDiscountPercent } from "@/lib/utils";
import type { Product } from "@/types";

type Variant = "default" | "tall" | "compact";

const aspect: Record<Variant, string> = {
  default: "aspect-[4/3]",
  tall: "aspect-[4/5]",
  compact: "aspect-square",
};

const sizes: Record<Variant, string> = {
  default: "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 50vw",
  tall: "(min-width: 768px) 30vw, 100vw",
  compact: "(min-width: 1024px) 24vw, (min-width: 640px) 40vw, 70vw",
};

export default function ProductCard({ product, variant = "default" }: { product: Product; variant?: Variant }) {
  const discount = getDiscountPercent(product);
  const href = `/products/${product.id}`;

  return (
    <article className="group flex h-full flex-col border-t-2 border-ink/20 pt-3 transition-colors duration-200 hover:border-volt">
      {/* The photo link repeats the name link, so it is hidden from keyboard and screen reader users. */}
      <Link href={href} className={`relative block overflow-hidden bg-mist ${aspect[variant]}`} tabIndex={-1} aria-hidden>
        <SafeImage
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes={sizes[variant]}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {discount > 0 && (
          <span className="absolute left-0 top-0 bg-volt px-2.5 py-1 text-sm font-bold">-{discount}%</span>
        )}
      </Link>

      <div className="flex flex-1 flex-col pt-4">
        <p className="text-sm text-steel">{product.category}</p>
        <h3 className="mt-1 font-display text-lg font-bold leading-tight">
          <Link href={href} className="decoration-volt decoration-2 underline-offset-4 hover:underline">
            {product.name}
            {discount > 0 && <span className="sr-only">, {discount} percent off</span>}
          </Link>
        </h3>
        {variant !== "compact" && <p className="mt-2 line-clamp-2 text-sm text-steel">{product.description}</p>}
        <div className="mt-auto pt-4">
          <PriceTag product={product} />
          <AddToCartButton product={product} className="btn-ink mt-3 w-full" />
        </div>
      </div>
    </article>
  );
}
