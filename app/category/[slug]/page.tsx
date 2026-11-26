import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getLocale } from "next-intl/server";
import { filterCatalogProducts } from "@/server/queries/catalog";
import { ProductListingView } from "@/components/catalog/ProductListingView";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = await filterCatalogProducts({ categorySlug: slug });
  if (!data.currentCategory) return { title: "Category Not Found" };
  return {
    title: data.currentCategory.name_en,
    description: `Shop ${data.currentCategory.name_en} in Bangladesh with official warranty and BDT pricing at ODL Tech.`,
  };
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [{ slug }, sp, locale] = await Promise.all([params, searchParams, getLocale()]);

  const specs: Record<string, string> = {};
  for (const [k, v] of Object.entries(sp)) {
    if (k.startsWith("spec_") && typeof v === "string") {
      specs[k.replace("spec_", "")] = v;
    }
  }

  const data = await filterCatalogProducts({
    categorySlug: slug,
    brand: typeof sp.brand === "string" ? sp.brand : undefined,
    status: typeof sp.status === "string" ? sp.status : undefined,
    minPrice: typeof sp.minPrice === "string" ? Number(sp.minPrice) : undefined,
    maxPrice: typeof sp.maxPrice === "string" ? Number(sp.maxPrice) : undefined,
    specs,
    sort: typeof sp.sort === "string" ? sp.sort : undefined,
    page: typeof sp.page === "string" ? Number(sp.page) : 1,
    limit: typeof sp.limit === "string" ? Number(sp.limit) : 12,
  });

  if (!data.currentCategory) {
    notFound();
  }

  const catName = locale === "bn" ? data.currentCategory.name_bn : data.currentCategory.name_en;

  return (
    <Suspense fallback={<div className="p-8 text-center text-sm">Loading category...</div>}>
      <ProductListingView
        title={catName}
        breadcrumbs={[{ label: locale === "bn" ? "হোম" : "Home", href: "/" }, { label: catName }]}
        items={data.items}
        total={data.total}
        page={data.page}
        limit={data.limit}
        totalPages={data.totalPages}
        brands={data.brandFacets}
        specFacets={data.specFacets}
      />
    </Suspense>
  );
}
