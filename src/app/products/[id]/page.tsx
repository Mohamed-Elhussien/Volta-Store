import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RotateCcw, ShieldCheck, Truck } from "lucide-react";
import PriceTag from "@/components/products/PriceTag";
import ProductCard from "@/components/products/ProductCard";
import ProductPurchase from "@/components/products/ProductPurchase";
import SafeImage from "@/components/ui/SafeImage";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/calculations";
import { buildProductsHref } from "@/lib/product-filters";
import { getProductById, getRelatedProducts, products } from "@/lib/products";
import { formatPrice, getDiscountPercent } from "@/lib/utils";

interface ProductPageProps {
  params: { id: string };
}

/** Every product page is generated at build time. */
export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export function generateMetadata({ params }: ProductPageProps): Metadata {
  const product = getProductById(params.id);
  if (!product) return { title: "Product not found" };
  return {
    title: product.name,
    description: product.description,
    openGraph: { title: product.name, description: product.description, images: [product.image] },
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProductById(params.id);
  if (!product) return notFound();

  const discount = getDiscountPercent(product);
  const saving = product.originalPrice ? product.originalPrice - product.price : 0;
  const related = getRelatedProducts(product, 3);

  const promises = [
    { icon: Truck, text: `Free delivery on orders over ${formatPrice(FREE_SHIPPING_THRESHOLD)}` },
    { icon: ShieldCheck, text: "Two-year warranty" },
    { icon: RotateCcw, text: "30-day returns" },
  ];

  // Structured data helps search engines show price information.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.image,
    category: product.category,
    sku: product.id,
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <div className="container-page py-8 md:py-12">
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-x-2 text-sm text-steel">
          <li>
            <Link href="/" className="hover:text-ink hover:underline">Home</Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link href={buildProductsHref({ category: product.category })} className="hover:text-ink hover:underline">
              {product.category}
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li aria-current="page" className="font-semibold text-ink">
            {product.name}
          </li>
        </ol>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-12">
        <div className="relative aspect-[4/3] overflow-hidden bg-mist lg:col-span-7">
          <SafeImage
            src={product.image}
            alt={product.imageAlt}
            fill
            priority
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="object-cover"
          />
          {discount > 0 && <span className="absolute left-0 top-0 bg-volt px-3 py-1.5 font-bold">-{discount}%</span>}
        </div>

        <div className="lg:col-span-5 lg:pt-2">
          <p className="text-sm text-steel">{product.category}</p>
          <h1 className="mt-2 font-display text-4xl font-extrabold leading-[0.95] tracking-tighter md:text-5xl">{product.name}</h1>

          <div className="mt-6">
            <PriceTag product={product} large />
            {saving > 0 && (
              <p className="mt-1 text-sm font-semibold">
                You save {formatPrice(saving)} ({discount}%)
              </p>
            )}
          </div>

          <p className="mt-6 max-w-prose text-steel">{product.description}</p>

          <div className="mt-8">
            <ProductPurchase product={product} />
          </div>

          <ul className="mt-10 divide-y divide-ink/15 border-y border-ink/15">
            {promises.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 py-3 text-sm">
                <Icon size={20} strokeWidth={1.5} aria-hidden />
                {text}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-24" aria-labelledby="related-heading">
          <h2 id="related-heading" className="font-display text-3xl font-extrabold tracking-tighter md:text-4xl">
            More in {product.category}
          </h2>
          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:gap-x-6">
            {related.map((item) => (
              <li key={item.id}>
                <ProductCard product={item} variant="compact" />
              </li>
            ))}
          </ul>
        </section>
      )}

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </div>
  );
}
