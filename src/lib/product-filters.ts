import type { Product } from "@/types";

export const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "name-asc", label: "Name: A to Z" },
  { value: "name-desc", label: "Name: Z to A" },
] as const;

export type SortKey = (typeof SORT_OPTIONS)[number]["value"];

export interface ProductQuery {
  category?: string;
  q?: string;
  sort?: SortKey;
}

export function isSortKey(value: string | undefined): value is SortKey {
  return SORT_OPTIONS.some((option) => option.value === value);
}

export function filterProducts(list: Product[], { category, q, sort = "featured" }: ProductQuery): Product[] {
  const term = q?.trim().toLowerCase();

  const result = list.filter((p) => {
    if (category && p.category !== category) return false;
    if (!term) return true;
    return [p.name, p.description, p.category].some((text) => text.toLowerCase().includes(term));
  });

  switch (sort) {
    case "price-asc":
      return [...result].sort((a, b) => a.price - b.price);
    case "price-desc":
      return [...result].sort((a, b) => b.price - a.price);
    case "name-asc":
      return [...result].sort((a, b) => a.name.localeCompare(b.name));
    case "name-desc":
      return [...result].sort((a, b) => b.name.localeCompare(a.name));
    default:
      return result;
  }
}

export function buildProductsHref({ category, q, sort }: ProductQuery): string {
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (q) params.set("q", q);
  if (sort && sort !== "featured") params.set("sort", sort);
  const query = params.toString();
  return query ? `/products?${query}` : "/products";
}
