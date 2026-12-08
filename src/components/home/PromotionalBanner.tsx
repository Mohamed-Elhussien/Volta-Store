import Link from "next/link";
import AddToCartButton from "@/components/products/AddToCartButton";
import SafeImage from "@/components/ui/SafeImage";
import { getDeals } from "@/lib/products";
import { formatPrice, getDiscountPercent } from "@/lib/utils";

export default function PromotionalBanner() {
  const deals = getDeals(3);
  if (deals.length === 0) return null;
  const biggest = getDiscountPercent(deals[0]);

  return (
    <section className="mt-28 bg-volt text-ink" aria-labelledby="deals-heading">
      <div className="container-page grid gap-12 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-6">
          <h2 id="deals-heading" className="font-display text-[clamp(3.5rem,11vw,9rem)] font-extrabold leading-[0.85] tracking-tighter">
            Up to
            <br />
            {biggest}% off
          </h2>
          <p className="mt-6 max-w-sm text-lg">Price drops on the gear people ask us about most. They stay marked down while stock lasts.</p>
          <Link href="/products?sort=price-asc" className="btn btn-ink mt-8 px-7 py-4 text-base">
            See every offer
          </Link>
        </div>

        <ul className="divide-y divide-ink/30 border-y border-ink/30 lg:col-span-6 lg:self-end">
          {deals.map((product) => (
            <li key={product.id} className="grid grid-cols-[88px_1fr] items-center gap-4 py-5 sm:grid-cols-[112px_1fr_auto]">
              <div className="relative aspect-square overflow-hidden bg-paper">
                <SafeImage src={product.image} alt={product.imageAlt} fill sizes="112px" className="object-cover" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold leading-tight">{product.name}</h3>
                <p className="mt-1 tabular-nums">
                  <span className="font-bold">{formatPrice(product.price)}</span>{" "}
                  <span className="line-through opacity-70">{product.originalPrice ? formatPrice(product.originalPrice) : null}</span>{" "}
                  <span className="font-bold">(-{getDiscountPercent(product)}%)</span>
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <AddToCartButton product={product} className="btn-ink w-full" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
