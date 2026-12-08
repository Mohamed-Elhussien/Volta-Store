import type { Metadata } from "next";
import Link from "next/link";
import ProductFilters from "@/components/products/ProductFilters";
import ProductGrid from "@/components/products/ProductGrid";
import { filterProducts, isSortKey } from "@/lib/product-filters";
import { getCategories, products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop all",
  description: "Browse every laptop, monitor, keyboard, headphone and appliance in the Volta catalogue.",
};

type Param = string | string[] | undefined;
const first = (value: Param) => (Array.isArray(value) ? value[0] : value);

export default function ProductsPage({ searchParams }: { searchParams: Record<string, Param> }) {
  const categories = getCategories();
  const categoryParam = first(searchParams.category);
  const category = categoryParam && categories.includes(categoryParam) ? categoryParam : undefined;
  const query = first(searchParams.q)?.trim() ?? "";
  const sortParam = first(searchParams.sort);
  const sort = isSortKey(sortParam) ? sortParam : "featured";

  const results = filterProducts(products, { category, q: query, sort });

  return (
    <div className="container-page py-10 md:py-14">
      <h1 className="font-display text-5xl font-extrabold tracking-tighter md:text-7xl">{category ?? "Everything"}</h1>
      <p className="mt-3 text-steel" aria-live="polite">
        {results.length} {results.length === 1 ? "product" : "products"}
        {query && ` matching "${query}"`}
      </p>

      <div className="mt-8">
        <ProductFilters categories={categories} category={category} query={query} sort={sort} />
      </div>

      <div className="mt-10">
        {results.length > 0 ? (
          <ProductGrid products={results} />
        ) : (
          <div className="border border-ink/20 p-10">
            <h2 className="font-display text-3xl font-bold">Nothing matches that search.</h2>
            <p className="mt-2 max-w-md text-steel">Try a shorter keyword, or clear the filters to see the whole catalogue.</p>
            <Link href="/products" className="btn btn-ink mt-6">
              Clear filters
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
