import type { MetadataRoute } from "next";
import { buildProductsHref } from "@/lib/product-filters";
import { getCategories, products } from "@/lib/products";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/products",
    ...getCategories().map((category) => buildProductsHref({ category })),
    ...products.map((product) => `/products/${product.id}`),
    "/login",
    "/register",
  ];
  return paths.map((path) => ({ url: `${base}${path}` }));
}
