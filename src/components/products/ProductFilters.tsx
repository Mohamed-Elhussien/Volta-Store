"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { buildProductsHref, isSortKey, SORT_OPTIONS, type SortKey } from "@/lib/product-filters";

interface ProductFiltersProps {
  categories: string[];
  category?: string;
  query: string;
  sort: SortKey;
}

export default function ProductFilters({ categories, category, query, sort }: ProductFiltersProps) {
  const router = useRouter();

  const chip = (active: boolean) =>
    `shrink-0 whitespace-nowrap px-4 py-2.5 text-sm font-semibold transition-colors ${
      active ? "bg-ink text-paper" : "border border-ink/30 hover:border-ink"
    }`;

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row">
        <form
          role="search"
          className="flex flex-1"
          onSubmit={(e) => {
            e.preventDefault();
            const q = String(new FormData(e.currentTarget).get("q") ?? "").trim();
            // A new search looks through the whole catalogue, so the category is dropped.
            router.push(buildProductsHref({ q, sort }));
          }}
        >
          <input
            key={query}
            type="search"
            name="q"
            defaultValue={query}
            placeholder="Search by name, brand or type"
            aria-label="Search products"
            className="input"
          />
          <button type="submit" className="btn btn-ink" aria-label="Search">
            <Search size={18} aria-hidden />
          </button>
        </form>

        <div className="flex items-center gap-2">
          <label htmlFor="sort" className="text-sm font-semibold">
            Sort by
          </label>
          <select
            id="sort"
            value={sort}
            onChange={(e) => {
              const value = e.target.value;
              router.push(buildProductsHref({ category, q: query, sort: isSortKey(value) ? value : "featured" }));
            }}
            className="input h-[46px] w-auto pr-8"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <nav aria-label="Filter by category" className="-mx-5 overflow-x-auto px-5 md:mx-0 md:px-0">
        <ul className="flex gap-2 md:flex-wrap">
          <li>
            <Link href={buildProductsHref({ sort })} className={chip(!category)} aria-current={!category ? "true" : undefined}>
              All
            </Link>
          </li>
          {categories.map((name) => (
            <li key={name}>
              <Link
                href={buildProductsHref({ category: name, sort })}
                className={chip(category === name)}
                aria-current={category === name ? "true" : undefined}
              >
                {name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
