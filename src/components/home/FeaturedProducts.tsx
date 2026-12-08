import Link from "next/link";
import AddToCartButton from "@/components/products/AddToCartButton";
import PriceTag from "@/components/products/PriceTag";
import ProductCard from "@/components/products/ProductCard";
import SafeImage from "@/components/ui/SafeImage";
import { getFeatured } from "@/lib/products";
import { getDiscountPercent } from "@/lib/utils";

// Staggered offsets keep the row from reading as one flat grid.
const offsets = ["md:mt-0", "md:mt-14", "md:mt-28"];

export default function FeaturedProducts() {
  const [lead, ...rest] = getFeatured();
  if (!lead) return null;
  const others = rest.slice(0, 3);
  const discount = getDiscountPercent(lead);

  return (
    <section className="container-page mt-28" aria-labelledby="featured-heading">
      <div className="flex items-end justify-between gap-6">
        <h2 id="featured-heading" className="font-display text-4xl font-extrabold leading-none tracking-tighter md:text-6xl">
          Staff picks
        </h2>
        <Link href="/products" className="font-semibold underline decoration-2 underline-offset-8 hover:decoration-volt">
          See all products
        </Link>
      </div>

      <article className="mt-10 grid items-end gap-8 lg:grid-cols-12">
        <div className="relative aspect-[4/3] overflow-hidden bg-mist lg:col-span-8">
          <SafeImage src={lead.image} alt={lead.imageAlt} fill sizes="(min-width: 1024px) 66vw, 100vw" className="object-cover" />
          {discount > 0 && <span className="absolute left-0 top-0 bg-volt px-3 py-1.5 font-bold">-{discount}%</span>}
        </div>
        <div className="lg:col-span-4 lg:pb-2">
          <p className="text-sm text-steel">{lead.category}</p>
          <h3 className="mt-2 font-display text-4xl font-extrabold leading-[0.95] tracking-tighter">
            <Link href={`/products/${lead.id}`} className="decoration-volt decoration-4 underline-offset-4 hover:underline">
              {lead.name}
            </Link>
          </h3>
          <p className="mt-4 text-steel">{lead.description}</p>
          <div className="mt-6">
            <PriceTag product={lead} large />
          </div>
          <AddToCartButton product={lead} className="btn-volt mt-5 w-full sm:w-auto sm:px-10" />
        </div>
      </article>

      <ul className="mt-16 grid gap-8 md:grid-cols-3">
        {others.map((product, index) => (
          <li key={product.id} className={offsets[index]}>
            <ProductCard product={product} variant="tall" />
          </li>
        ))}
      </ul>
    </section>
  );
}
