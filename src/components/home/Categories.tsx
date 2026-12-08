import Link from "next/link";
import SafeImage from "@/components/ui/SafeImage";
import { buildProductsHref } from "@/lib/product-filters";
import { getProductsByCategory } from "@/lib/products";

function TileImage({ category, sizes }: { category: string; sizes: string }) {
  const product = getProductsByCategory(category)[0];
  if (!product) return null;
  return (
    <SafeImage
      src={product.image}
      alt=""
      fill
      sizes={sizes}
      className="object-cover transition-transform duration-500 group-hover:scale-105"
    />
  );
}

function count(category: string) {
  const n = getProductsByCategory(category).length;
  return `${n} ${n === 1 ? "product" : "products"}`;
}

const tile = "group relative flex overflow-hidden";

export default function Categories() {
  return (
    <section className="container-page mt-28" aria-labelledby="categories-heading">
      <h2 id="categories-heading" className="max-w-2xl font-display text-4xl font-extrabold leading-none tracking-tighter md:text-6xl">
        Start with the thing you use most.
      </h2>

      <div className="mt-10 grid gap-4 md:grid-cols-12">
        {/* Laptops: tall, dark, image bleeds off the bottom */}
        <Link href={buildProductsHref({ category: "Laptops" })} className={`${tile} min-h-[30rem] flex-col justify-between bg-ink p-6 text-paper md:col-span-6 md:row-span-2`}>
          <div>
            <h3 className="font-display text-5xl font-extrabold tracking-tighter md:text-7xl">Laptops</h3>
            <p className="mt-3 max-w-xs text-paper/70">From 1.2 kg ultrabooks to 240 Hz gaming machines. {count("Laptops")}.</p>
          </div>
          <div className="relative -mx-6 -mb-6 mt-8 h-64 md:h-96">
            <TileImage category="Laptops" sizes="(min-width: 768px) 50vw, 100vw" />
          </div>
        </Link>

        {/* Monitors: wide, text left, image right */}
        <Link href={buildProductsHref({ category: "Monitors" })} className={`${tile} min-h-[15rem] bg-mist md:col-span-6`}>
          <div className="relative z-10 flex w-1/2 flex-col justify-between p-6">
            <h3 className="font-display text-4xl font-extrabold tracking-tighter md:text-5xl">Monitors</h3>
            <p className="text-sm text-steel">{count("Monitors")}</p>
          </div>
          <div className="relative w-1/2">
            <TileImage category="Monitors" sizes="(min-width: 768px) 25vw, 50vw" />
          </div>
        </Link>

        {/* Keyboards: accent colour, image sits low */}
        <Link href={buildProductsHref({ category: "Keyboards" })} className={`${tile} min-h-[15rem] flex-col justify-between bg-volt p-6 md:col-span-3`}>
          <h3 className="font-display text-3xl font-extrabold tracking-tighter md:text-4xl">Keyboards</h3>
          <div className="relative -mx-6 -mb-6 mt-6 h-28">
            <TileImage category="Keyboards" sizes="(min-width: 768px) 25vw, 100vw" />
          </div>
        </Link>

        {/* Accessories: image on top, outlined */}
        <Link href={buildProductsHref({ category: "Accessories" })} className={`${tile} min-h-[15rem] flex-col border border-ink md:col-span-3`}>
          <div className="relative h-28">
            <TileImage category="Accessories" sizes="(min-width: 768px) 25vw, 100vw" />
          </div>
          <div className="p-6">
            <h3 className="font-display text-3xl font-extrabold tracking-tighter md:text-4xl">Accessories</h3>
            <p className="mt-1 text-sm text-steel">Mice and everything on the desk. {count("Accessories")}.</p>
          </div>
        </Link>

        {/* Home appliances: full-width strip */}
        <Link href={buildProductsHref({ category: "Home Appliances" })} className={`${tile} min-h-[13rem] flex-col bg-ink text-paper sm:flex-row md:col-span-12`}>
          <div className="flex flex-1 flex-col justify-between p-6 md:p-8">
            <h3 className="font-display text-4xl font-extrabold tracking-tighter md:text-6xl">Home appliances</h3>
            <p className="mt-4 max-w-sm text-paper/70">Washers, air fryers and coffee machines that earn their counter space. {count("Home Appliances")}.</p>
          </div>
          <div className="relative h-48 sm:h-auto sm:w-1/2">
            <TileImage category="Home Appliances" sizes="(min-width: 640px) 50vw, 100vw" />
          </div>
        </Link>
      </div>
    </section>
  );
}
