import type { Metadata } from "next";
import { Suspense } from "react";
import { getLocale } from "next-intl/server";
import { filterCatalogProducts } from "@/server/queries/catalog";
import { ProductListingView } from "@/components/catalog/ProductListingView";

export const metadata: Metadata = {
  title: "All Products",
  description:
    "Browse laptops, desktops, PC components, monitors, networking, and accessories at ODL Tech.",
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const locale = await getLocale();

  const specs: Record<string, string> = {};
  for (const [k, v] of Object.entries(sp)) {
    if (k.startsWith("spec_") && typeof v === "string") {
      specs[k.replace("spec_", "")] = v;
    }
  }

  const data = await filterCatalogProducts({
    q: typeof sp.q === "string" ? sp.q : undefined,
    brand: typeof sp.brand === "string" ? sp.brand : undefined,
    status: typeof sp.status === "string" ? sp.status : undefined,
    minPrice: typeof sp.minPrice === "string" ? Number(sp.minPrice) : undefined,
    maxPrice: typeof sp.maxPrice === "string" ? Number(sp.maxPrice) : undefined,
    specs,
    sort: typeof sp.sort === "string" ? sp.sort : undefined,
    page: typeof sp.page === "string" ? Number(sp.page) : 1,
    limit: typeof sp.limit === "string" ? Number(sp.limit) : 12,
  });

  const title =
    typeof sp.q === "string" && sp.q.trim()
      ? `${locale === "bn" ? "খোঁজের ফলাফল" : "Search"}: "${sp.q}"`
      : locale === "bn"
        ? "সকল পণ্য"
        : "All Products";

  return (
    <Suspense fallback={<div className="p-8 text-center text-sm">Loading products...</div>}>
      <ProductListingView
        title={title}
        breadcrumbs={[
          { label: locale === "bn" ? "হোম" : "Home", href: "/" },
          { label: locale === "bn" ? "সকল পণ্য" : "Products" },
        ]}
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
