"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useLocale } from "next-intl";
import { ChevronLeft, ChevronRight, LayoutGrid, List, ShoppingCart } from "lucide-react";
import type { ProductCardData } from "@/server/queries/catalog";
import { ProductCard } from "@/components/product/ProductCard";
import { CatalogFilters } from "@/components/catalog/CatalogFilters";
import { formatBDT } from "@/lib/utils";
import { useCartStore } from "@/store/cart";

interface ProductListingViewProps {
  title: string;
  breadcrumbs: { label: string; href?: string }[];
  items: ProductCardData[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  brands: { slug: string; name: string }[];
  specFacets: { key: string; values: string[] }[];
}

export function ProductListingView({
  title,
  breadcrumbs,
  items,
  total,
  page,
  limit,
  totalPages,
  brands,
  specFacets,
}: ProductListingViewProps) {
  const locale = (useLocale() === "bn" ? "bn" : "en") as "en" | "bn";
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const addToCart = useCartStore((s) => s.addItem);

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams.toString());
    next.set(key, value);
    if (key !== "page") next.delete("page");
    router.push(`${pathname}?${next.toString()}`);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="text-muted-foreground mb-4 flex items-center gap-2 text-xs"
      >
        {breadcrumbs.map((b, i) => (
          <React.Fragment key={b.label}>
            {i > 0 && <span>/</span>}
            {b.href ? (
              <Link href={b.href} className="hover:text-primary">
                {b.label}
              </Link>
            ) : (
              <span className="text-foreground font-semibold">{b.label}</span>
            )}
          </React.Fragment>
        ))}
      </nav>

      <div className="border-border bg-surface-elevated mb-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border px-5 py-4">
        <div>
          <h1 className="text-foreground text-xl font-extrabold sm:text-2xl">{title}</h1>
          <p className="text-muted-foreground text-xs">
            {locale === "bn" ? `মোট ${total}টি পণ্য` : `${total} products found`}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            aria-label="Sort products"
            value={searchParams.get("sort") ?? "default"}
            onChange={(e) => setParam("sort", e.target.value)}
            className="border-border bg-surface focus:border-primary rounded-lg border px-3 py-1.5 text-xs font-medium outline-none"
          >
            <option value="default">{locale === "bn" ? "ডিফল্ট" : "Sort: Default"}</option>
            <option value="price_asc">
              {locale === "bn" ? "কম থেকে বেশি দাম" : "Price: Low to High"}
            </option>
            <option value="price_desc">
              {locale === "bn" ? "বেশি থেকে কম দাম" : "Price: High to Low"}
            </option>
            <option value="name_asc">{locale === "bn" ? "নাম (A-Z)" : "Name: A to Z"}</option>
            <option value="newest">{locale === "bn" ? "নতুন পণ্য" : "Newest First"}</option>
          </select>

          <select
            aria-label="Items per page"
            value={String(limit)}
            onChange={(e) => setParam("limit", e.target.value)}
            className="border-border bg-surface focus:border-primary rounded-lg border px-3 py-1.5 text-xs font-medium outline-none"
          >
            <option value="12">12 / page</option>
            <option value="24">24 / page</option>
            <option value="48">48 / page</option>
          </select>

          <div className="border-border flex overflow-hidden rounded-lg border">
            <button
              type="button"
              aria-label="Grid view"
              onClick={() => setViewMode("grid")}
              className={`p-1.5 ${viewMode === "grid" ? "bg-primary text-white" : "bg-surface text-foreground"}`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="List view"
              onClick={() => setViewMode("list")}
              className={`p-1.5 ${viewMode === "list" ? "bg-primary text-white" : "bg-surface text-foreground"}`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        <CatalogFilters brands={brands} specFacets={specFacets} />

        <div>
          {items.length === 0 ? (
            <div className="border-border bg-surface-elevated rounded-xl border p-12 text-center">
              <p className="text-muted-foreground text-sm font-medium">
                {locale === "bn"
                  ? "আপনার ফিল্টার অনুযায়ী কোনো পণ্য পাওয়া যায়নি।"
                  : "No products match your selected filters."}
              </p>
            </div>
          ) : viewMode === "grid" ? (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {items.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((p) => (
                <div
                  key={p.id}
                  className="border-border bg-surface-elevated flex flex-col gap-4 rounded-xl border p-4 sm:flex-row sm:items-center"
                >
                  <Link
                    href={`/products/${p.slug}`}
                    className="bg-muted relative h-32 w-32 shrink-0 overflow-hidden rounded-lg"
                  >
                    <Image src={p.image_url} alt={p.name} fill className="object-cover" />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <p className="text-muted-foreground text-xs font-medium">{p.brand_name}</p>
                    <Link
                      href={`/products/${p.slug}`}
                      className="text-foreground hover:text-primary text-base font-bold"
                    >
                      {p.name}
                    </Link>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {p.key_features.slice(0, 3).map((f) => (
                        <li
                          key={f}
                          className="bg-muted text-muted-foreground rounded px-2 py-0.5 text-[11px]"
                        >
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className="text-primary text-lg font-bold">
                      {formatBDT(p.price, locale)}
                    </span>
                    <button
                      type="button"
                      disabled={p.status !== "in_stock"}
                      onClick={() =>
                        addToCart({
                          productId: p.id,
                          slug: p.slug,
                          name: p.name,
                          sku: p.sku,
                          price: p.price,
                          regularPrice: p.regular_price,
                          imageUrl: p.image_url,
                        })
                      }
                      className="bg-primary hover:bg-primary/90 disabled:bg-muted disabled:text-muted-foreground flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold text-white"
                    >
                      <ShoppingCart className="h-3.5 w-3.5" />
                      <span>{locale === "bn" ? "কার্টে যোগ করুন" : "Add to Cart"}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-8 flex items-center justify-center gap-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setParam("page", String(page - 1))}
                className="border-border bg-surface-elevated flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-medium disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" /> Prev
              </button>
              <span className="text-foreground px-3 text-xs font-semibold">
                Page {page} of {totalPages}
              </span>
              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => setParam("page", String(page + 1))}
                className="border-border bg-surface-elevated flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-medium disabled:opacity-40"
              >
                Next <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
