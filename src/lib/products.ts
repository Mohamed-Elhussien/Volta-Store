import data from "@/data/products.json";
import type { Product } from "@/types";
import { getDiscountPercent } from "@/lib/utils";

/**
 * products.json is the single source of truth for the catalogue.
 * Assigning it to Product[] makes TypeScript check the JSON shape at build time.
 */
export const products: Product[] = data;

const byId = new Map(products.map((p) => [p.id, p]));

export function getProductById(id: string): Product | undefined {
  return byId.get(id);
}

export function getRelatedProducts(product: Product, limit: number): Product[] {
  return products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, limit);
}

export function getCategories(): string[] {
  return Array.from(new Set(products.map((p) => p.category)));
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category);
}

export function getFeatured(): Product[] {
  return products.filter((p) => p.featured);
}

export function getBestsellers(): Product[] {
  return products.filter((p) => p.bestseller);
}

export function getDeals(limit: number): Product[] {
  return [...products]
    .filter((p) => getDiscountPercent(p) > 0)
    .sort((a, b) => getDiscountPercent(b) - getDiscountPercent(a))
    .slice(0, limit);
}

export function getHeroProduct(): Product {
  return products.find((p) => p.featured && p.category === "Laptops") ?? products[0];
}
