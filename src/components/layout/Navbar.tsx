import Link from "next/link";
import { Search } from "lucide-react";
import AccountMenu from "@/components/layout/AccountMenu";
import CartButton from "@/components/layout/CartButton";
import MobileMenu from "@/components/layout/MobileMenu";
import { buildProductsHref } from "@/lib/product-filters";

const links = [
  { label: "Shop all", href: buildProductsHref({}) },
  { label: "Laptops", href: buildProductsHref({ category: "Laptops" }) },
  { label: "Monitors", href: buildProductsHref({ category: "Monitors" }) },
  { label: "Keyboards", href: buildProductsHref({ category: "Keyboards" }) },
  { label: "Home", href: buildProductsHref({ category: "Home Appliances" }) },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/15 bg-paper/95 backdrop-blur print:hidden">
      <div className="container-page relative flex h-16 items-center gap-8">
        <Link href="/" className="flex items-baseline font-display text-2xl font-extrabold tracking-tighter">
          volta
          <span className="ml-0.5 inline-block h-2.5 w-2.5 bg-volt" aria-hidden />
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-6 text-sm font-semibold">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="decoration-2 underline-offset-8 hover:underline hover:decoration-volt">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <form action="/products" role="search" className="mr-2 hidden items-center border-b border-ink/40 focus-within:border-ink lg:flex">
            <input
              type="search"
              name="q"
              placeholder="Search products"
              aria-label="Search products"
              className="h-10 w-44 bg-transparent text-sm placeholder:text-steel focus:outline-none"
            />
            <button type="submit" aria-label="Search" className="grid h-10 w-9 place-items-center">
              <Search size={18} aria-hidden />
            </button>
          </form>
          <AccountMenu />
          <CartButton />
          <MobileMenu links={links} />
        </div>
      </div>
    </header>
  );
}
