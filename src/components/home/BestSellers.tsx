import ProductCard from "@/components/products/ProductCard";
import ScrollRail from "@/components/ui/ScrollRail";
import { getBestsellers } from "@/lib/products";

export default function BestSellers() {
  const bestsellers = getBestsellers();

  return (
    <section className="mt-36" aria-labelledby="bestsellers-heading">
      <ScrollRail
        label="Best selling products"
        heading={
          <>
            <h2 id="bestsellers-heading" className="font-display text-4xl font-extrabold leading-none tracking-tighter md:text-6xl">
              Best sellers
            </h2>
            <p className="mt-3 text-steel">What other people added to their cart most. Use the arrows or swipe.</p>
          </>
        }
      >
        {bestsellers.map((product) => (
          <li key={product.id} className="w-[72%] shrink-0 snap-start sm:w-[42%] lg:w-[28%] xl:w-[23%]">
            <ProductCard product={product} variant="compact" />
          </li>
        ))}
      </ScrollRail>
    </section>
  );
}
