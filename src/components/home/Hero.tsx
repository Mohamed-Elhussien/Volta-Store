import Link from "next/link";
import { RotateCcw, ShieldCheck, Truck } from "lucide-react";
import SafeImage from "@/components/ui/SafeImage";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/calculations";
import { getHeroProduct } from "@/lib/products";
import { formatPrice } from "@/lib/utils";

const promises = [
  { icon: Truck, title: "Free delivery", text: `On orders over ${formatPrice(FREE_SHIPPING_THRESHOLD)}` },
  { icon: ShieldCheck, title: "Two-year warranty", text: "On every laptop and monitor" },
  { icon: RotateCcw, title: "30-day returns", text: "Changed your mind? Send it back" },
];

export default function Hero() {
  const product = getHeroProduct();

  return (
    <section className="container-page pt-10 md:pt-14">
      <div className="grid grid-cols-12 gap-x-6">
        <div className="col-span-12 lg:col-span-8">
          <h1 className="font-display text-[clamp(3.25rem,12vw,9.5rem)] font-extrabold leading-[0.86] tracking-tighter">
            Hardware
            <br />
            worth
            <br />
            <span className="ml-[0.5em] inline-block">keeping.</span>
          </h1>

          <p className="mt-8 max-w-md text-lg text-steel">
            Laptops, screens and keyboards picked for how they feel after eight hours, not just how they look in a spec sheet.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link href="/products?category=Laptops" className="btn btn-volt px-7 py-4 text-base">
              Shop laptops
            </Link>
            <Link href="/products" className="font-semibold underline decoration-2 underline-offset-8 hover:decoration-volt">
              Browse everything
            </Link>
          </div>
        </div>

        <div className="col-span-12 mt-12 lg:col-span-4 lg:mt-24">
          <div className="reveal-wipe relative aspect-[4/5] overflow-hidden bg-ink">
            <SafeImage
              src={product.image}
              alt={product.imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 30vw, 100vw"
              className="object-cover"
            />
          </div>
          <Link
            href="/products?category=Laptops"
            className="relative -mt-14 ml-5 block border border-ink bg-paper p-4 transition-colors hover:bg-volt lg:-ml-14"
          >
            <span className="block text-sm text-steel">Featured laptop</span>
            <span className="mt-1 block font-display text-lg font-bold leading-tight">{product.name}</span>
            <span className="mt-1 block font-semibold tabular-nums">{formatPrice(product.price)}</span>
          </Link>
        </div>
      </div>

      <ul className="mt-16 grid border-t border-ink/20 sm:grid-cols-3">
        {promises.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex items-start gap-4 py-6 sm:pr-6">
            <Icon size={26} strokeWidth={1.5} aria-hidden />
            <div>
              <p className="font-display font-bold">{title}</p>
              <p className="text-sm text-steel">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
