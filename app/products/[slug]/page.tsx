import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getLocale } from "next-intl/server";
import { getProductBySlug } from "@/server/queries/catalog";
import { ProductDetailClient } from "@/components/product/ProductDetailClient";
import { ProductCard } from "@/components/product/ProductCard";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };

  return {
    title: product.name,
    description: product.short_description_en,
    openGraph: {
      title: product.name,
      description: product.short_description_en,
      images: [product.image_url],
    },
  };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const [{ slug }, locale] = await Promise.all([params, getLocale()]);
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.sku,
    image: product.images,
    description: product.short_description_en,
    brand: { "@type": "Brand", name: product.brand_name },
    offers: {
      "@type": "Offer",
      priceCurrency: "BDT",
      price: product.price,
      availability:
        product.status === "in_stock"
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
    },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="text-muted-foreground mb-4 flex flex-wrap items-center gap-2 text-xs"
      >
        <Link href="/" className="hover:text-primary">
          {locale === "bn" ? "হোম" : "Home"}
        </Link>
        <span>/</span>
        <Link href={`/category/${product.category_slug}`} className="hover:text-primary">
          {locale === "bn" ? product.category_name_bn : product.category_name_en}
        </Link>
        <span>/</span>
        <span className="text-foreground font-semibold">{product.name}</span>
      </nav>

      <ProductDetailClient product={product} />

      {product.related.length > 0 && (
        <section className="mt-12">
          <h2 className="text-foreground mb-5 text-xl font-extrabold">
            {locale === "bn" ? "সম্পর্কিত পণ্য" : "Related Products"}
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {product.related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
