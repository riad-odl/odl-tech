"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { GitCompareArrows, Heart, ShoppingCart, Star } from "lucide-react";
import type { ProductCardData } from "@/server/queries/catalog";
import { calculateDiscountPercent, formatBDT } from "@/lib/utils";
import { useCartStore } from "@/store/cart";
import { useCompareStore } from "@/store/compare";
import { useWishlistStore } from "@/store/wishlist";

export function ProductCard({ product }: { product: ProductCardData }) {
  const t = useTranslations("product");
  const locale = (useLocale() === "bn" ? "bn" : "en") as "en" | "bn";

  const addToCart = useCartStore((s) => s.addItem);
  const addToCompare = useCompareStore((s) => s.addItem);
  const toggleWishlist = useWishlistStore((s) => s.toggleItem);
  const wishlisted = useWishlistStore((s) => s.items.some((i) => i.id === product.id));

  const discountPct = calculateDiscountPercent(product.regular_price, product.price);

  const statusBadge = {
    in_stock: { label: t("inStock"), cls: "bg-emerald-50 text-emerald-700" },
    out_of_stock: { label: t("outOfStock"), cls: "bg-rose-50 text-rose-700" },
    upcoming: { label: t("upcoming"), cls: "bg-amber-50 text-amber-700" },
  }[product.status];

  return (
    <div className="group border-border bg-surface-elevated hover:border-primary/40 flex flex-col overflow-hidden rounded-xl border transition hover:shadow-md">
      <div className="bg-muted relative aspect-square overflow-hidden">
        <Link href={`/products/${product.slug}`} className="block h-full w-full">
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition duration-300 group-hover:scale-105"
          />
        </Link>

        {discountPct > 0 && (
          <span className="bg-accent absolute top-2.5 left-2.5 rounded-md px-2 py-0.5 text-[11px] font-bold text-white">
            -{discountPct}%
          </span>
        )}

        <div className="absolute top-2.5 right-2.5 flex flex-col gap-1.5">
          <button
            type="button"
            aria-label={t("wishlist")}
            onClick={() =>
              toggleWishlist({
                id: product.id,
                slug: product.slug,
                name: product.name,
                price: product.price,
                regularPrice: product.regular_price,
                imageUrl: product.image_url,
                status: product.status,
              })
            }
            className={`rounded-full p-1.5 shadow-sm transition ${
              wishlisted ? "bg-rose-500 text-white" : "text-foreground bg-white/90 hover:bg-white"
            }`}
          >
            <Heart className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label={t("compare")}
            onClick={() =>
              addToCompare({
                id: product.id,
                slug: product.slug,
                name: product.name,
                price: product.price,
                regularPrice: product.regular_price,
                imageUrl: product.image_url,
                categoryName: product.category_name_en,
                brandName: product.brand_name,
                specs: product.specs,
              })
            }
            className="text-foreground rounded-full bg-white/90 p-1.5 shadow-sm transition hover:bg-white"
          >
            <GitCompareArrows className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px]">
          <span className="text-muted-foreground font-medium">{product.brand_name}</span>
          <span className={`rounded px-1.5 py-0.5 font-semibold ${statusBadge.cls}`}>
            {statusBadge.label}
          </span>
        </div>

        <Link
          href={`/products/${product.slug}`}
          className="text-foreground hover:text-primary mt-1.5 line-clamp-2 text-sm font-semibold transition"
        >
          {product.name}
        </Link>

        <div className="mt-1.5 flex items-center gap-1 text-xs text-amber-500">
          <Star className="h-3.5 w-3.5 fill-amber-400" />
          <span className="text-foreground font-medium">{product.rating_avg.toFixed(1)}</span>
          <span className="text-muted-foreground">({product.review_count})</span>
        </div>

        <div className="mt-auto pt-3">
          <div className="flex items-baseline gap-2">
            <span className="text-primary text-base font-bold">
              {formatBDT(product.price, locale)}
            </span>
            {product.regular_price > product.price && (
              <span className="text-muted-foreground text-xs line-through">
                {formatBDT(product.regular_price, locale)}
              </span>
            )}
          </div>

          <button
            type="button"
            disabled={product.status !== "in_stock"}
            onClick={() =>
              addToCart({
                productId: product.id,
                slug: product.slug,
                name: product.name,
                sku: product.sku,
                price: product.price,
                regularPrice: product.regular_price,
                imageUrl: product.image_url,
              })
            }
            className="bg-primary text-primary-foreground hover:bg-primary/90 disabled:bg-muted disabled:text-muted-foreground mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition disabled:cursor-not-allowed"
          >
            <ShoppingCart className="h-3.5 w-3.5" />
            <span>{product.status === "in_stock" ? t("addToCart") : statusBadge.label}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
