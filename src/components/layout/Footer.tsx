import Link from "next/link";
import { buildProductsHref } from "@/lib/product-filters";
import { getCategories } from "@/lib/products";

export default function Footer() {
  const categories = getCategories();

  return (
    <footer className="mt-24 bg-ink text-paper print:hidden">
      <div className="container-page py-14">
        <p className="font-display text-[clamp(4rem,19vw,16rem)] font-extrabold leading-[0.8] tracking-tighter">
          volta<span className="inline-block h-[0.12em] w-[0.12em] bg-volt" aria-hidden />
        </p>

        <div className="mt-14 grid gap-10 border-t border-paper/20 pt-10 md:grid-cols-12">
          <p className="max-w-xs text-paper/70 md:col-span-4">
            Laptops, screens, keyboards and the rest of the gear on your desk. Chosen carefully, shipped fast.
          </p>

          <nav aria-label="Shop by category" className="md:col-span-4">
            <h2 className="font-display text-lg font-bold">Shop</h2>
            <ul className="mt-3 space-y-2 text-paper/70">
              {categories.map((category) => (
                <li key={category}>
                  <Link href={buildProductsHref({ category })} className="hover:text-volt">
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Account" className="md:col-span-4">
            <h2 className="font-display text-lg font-bold">Account</h2>
            <ul className="mt-3 space-y-2 text-paper/70">
              <li><Link href="/login" className="hover:text-volt">Sign in</Link></li>
              <li><Link href="/register" className="hover:text-volt">Create an account</Link></li>
              <li><Link href="/cart" className="hover:text-volt">Your cart</Link></li>
            </ul>
          </nav>
        </div>

        <p className="mt-12 text-sm text-paper/60">
          Volta is a demo store built for a Software Engineering course. No real payments are taken and no orders are shipped.
        </p>
      </div>
    </footer>
  );
}
