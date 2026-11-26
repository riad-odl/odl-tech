"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import {
  Award,
  Bell,
  Calculator,
  CheckCircle2,
  GitCompareArrows,
  Heart,
  Minus,
  Plus,
  Share2,
  ShieldCheck,
  ShoppingCart,
  Star,
  Zap,
} from "lucide-react";
import type { ProductDetailData, ProductVariantData } from "@/server/queries/catalog";
import { calculateDiscountPercent, formatBDT } from "@/lib/utils";
import { calculateEmiMonthly } from "@/lib/pricing";
import { useCartStore } from "@/store/cart";
import { useCompareStore } from "@/store/compare";
import { useWishlistStore } from "@/store/wishlist";
import { ProductGallery } from "@/components/product/ProductGallery";

export function ProductDetailClient({ product }: { product: ProductDetailData }) {
  const locale = (useLocale() === "bn" ? "bn" : "en") as "en" | "bn";
  const router = useRouter();

  const [selectedVariant, setSelectedVariant] = useState<ProductVariantData | null>(
    product.variants[0] ?? null
  );
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState<"specs" | "description" | "qa" | "reviews">("specs");
  const [notifyEmail, setNotifyEmail] = useState("");
  const [notifyDone, setNotifyDone] = useState(false);
  const [copied, setCopied] = useState(false);

  const addToCart = useCartStore((s) => s.addItem);
  const addToCompare = useCompareStore((s) => s.addItem);
  const toggleWishlist = useWishlistStore((s) => s.toggleItem);
  const wishlisted = useWishlistStore((s) => s.items.some((i) => i.id === product.id));

  // Track recently viewed in localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem("odl_recently_viewed");
      const list: { slug: string; name: string; price: number; image_url: string }[] = raw
        ? JSON.parse(raw)
        : [];
      const updated = [
        {
          slug: product.slug,
          name: product.name,
          price: product.price,
          image_url: product.image_url,
        },
        ...list.filter((i) => i.slug !== product.slug),
      ].slice(0, 8);
      localStorage.setItem("odl_recently_viewed", JSON.stringify(updated));
    } catch {
      // ignore storage errors
    }
  }, [product]);

  const effectivePrice = product.price + (selectedVariant?.price_delta ?? 0);
  const effectiveRegular = product.regular_price + (selectedVariant?.price_delta ?? 0);
  const discountPct = calculateDiscountPercent(effectiveRegular, effectivePrice);
  const loyaltyPointsEstimate = Math.floor(effectivePrice / 100);

  const handleAddToCart = (redirectCheckout = false) => {
    addToCart(
      {
        productId: product.id,
        variantId: selectedVariant?.id,
        variantTitle: selectedVariant?.title,
        slug: product.slug,
        name: product.name,
        sku: selectedVariant?.sku ?? product.sku,
        price: effectivePrice,
        regularPrice: effectiveRegular,
        imageUrl: product.image_url,
      },
      qty
    );
    if (redirectCheckout) {
      router.push("/checkout");
    }
  };

  const handleStockNotify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!notifyEmail) return;
    await fetch("/api/stock-notify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId: product.id, email: notifyEmail }),
    });
    setNotifyDone(true);
    setNotifyEmail("");
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({ title: product.name, url: window.location.href }).catch(() => {});
    } else {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-10">
      {/* Top 2-Column Overview */}
      <div className="border-border bg-surface-elevated grid gap-8 rounded-2xl border p-5 sm:p-8 lg:grid-cols-2">
        <ProductGallery images={product.images} name={product.name} />

        <div className="flex flex-col">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="bg-primary/10 text-primary rounded px-2.5 py-1 font-bold">
              {product.brand_name}
            </span>
            <span className="text-muted-foreground">
              SKU: {selectedVariant?.sku ?? product.sku}
            </span>
            <span
              className={`ml-auto rounded px-2.5 py-1 font-bold ${
                product.status === "in_stock"
                  ? "bg-emerald-50 text-emerald-700"
                  : product.status === "out_of_stock"
                    ? "bg-rose-50 text-rose-700"
                    : "bg-amber-50 text-amber-700"
              }`}
            >
              {product.status === "in_stock"
                ? locale === "bn"
                  ? "স্টকে আছে"
                  : "In Stock"
                : product.status === "out_of_stock"
                  ? locale === "bn"
                    ? "স্টক নেই"
                    : "Out of Stock"
                  : locale === "bn"
                    ? "শীঘ্রই আসছে"
                    : "Up Coming"}
            </span>
          </div>

          <h1 className="text-foreground mt-3 text-2xl font-extrabold sm:text-3xl">
            {product.name}
          </h1>

          <div className="mt-2 flex items-center gap-3 text-xs">
            <div className="flex items-center gap-1 text-amber-500">
              <Star className="h-4 w-4 fill-amber-400" />
              <span className="text-foreground font-bold">{product.rating_avg.toFixed(1)}</span>
              <span className="text-muted-foreground">({product.reviews.length} reviews)</span>
            </div>
            <span className="text-muted-foreground">•</span>
            <span className="flex items-center gap-1 text-emerald-700">
              <ShieldCheck className="h-4 w-4" />
              {product.warranty} Warranty
            </span>
          </div>

          {/* Price Block */}
          <div className="bg-surface mt-5 flex flex-wrap items-baseline gap-3 rounded-xl p-4">
            <span className="text-primary text-3xl font-extrabold">
              {formatBDT(effectivePrice, locale)}
            </span>
            {effectiveRegular > effectivePrice && (
              <>
                <span className="text-muted-foreground text-base line-through">
                  {formatBDT(effectiveRegular, locale)}
                </span>
                <span className="bg-accent rounded px-2 py-0.5 text-xs font-bold text-white">
                  Save {discountPct}%
                </span>
              </>
            )}
          </div>

          {/* Key Features */}
          {product.key_features.length > 0 && (
            <div className="mt-5">
              <h2 className="text-muted-foreground text-xs font-bold tracking-wider uppercase">
                {locale === "bn" ? "মূল বৈশিষ্ট্য" : "Key Features"}
              </h2>
              <ul className="mt-2 space-y-1.5">
                {product.key_features.map((feat) => (
                  <li key={feat} className="text-foreground flex items-center gap-2 text-sm">
                    <CheckCircle2 className="text-primary h-4 w-4 shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Variants */}
          {product.variants.length > 0 && (
            <div className="mt-5">
              <h2 className="text-muted-foreground text-xs font-bold tracking-wider uppercase">
                {locale === "bn" ? "ভ্যারিয়েন্ট নির্বাচন করুন" : "Select Configuration"}
              </h2>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.variants.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedVariant(v)}
                    className={`rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                      selectedVariant?.id === v.id
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border bg-surface text-foreground hover:border-primary/50"
                    }`}
                  >
                    {v.title}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          {product.status === "in_stock" ? (
            <div className="mt-6 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <div className="border-border bg-surface flex items-center rounded-lg border">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="hover:bg-muted p-2.5"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-bold">{qty}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQty((q) => q + 1)}
                    className="hover:bg-muted p-2.5"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => handleAddToCart(false)}
                  className="bg-primary hover:bg-primary/90 flex flex-1 items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-bold text-white transition"
                >
                  <ShoppingCart className="h-4 w-4" />
                  <span>{locale === "bn" ? "কার্টে যোগ করুন" : "Add to Cart"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleAddToCart(true)}
                  className="bg-accent hover:bg-accent/90 flex flex-1 items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-bold text-white transition"
                >
                  <Zap className="h-4 w-4" />
                  <span>{locale === "bn" ? "এখনই কিনুন" : "Buy Now"}</span>
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleStockNotify}
              className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4"
            >
              <p className="flex items-center gap-1.5 text-xs font-bold text-amber-900">
                <Bell className="h-4 w-4" />
                {locale === "bn" ? "স্টকে এলে ইমেইলে জানান" : "Notify me when back in stock"}
              </p>
              <div className="mt-2 flex gap-2">
                <input
                  type="email"
                  required
                  value={notifyEmail}
                  onChange={(e) => setNotifyEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="flex-1 rounded-lg border border-amber-300 bg-white px-3 py-2 text-xs outline-none"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-amber-600 px-4 py-2 text-xs font-bold text-white hover:bg-amber-700"
                >
                  Notify Me
                </button>
              </div>
              {notifyDone && (
                <p className="mt-1.5 text-xs font-medium text-emerald-700">
                  We will email you as soon as this item is restocked!
                </p>
              )}
            </form>
          )}

          {/* Secondary Actions & EMI / Loyalty Info */}
          <div className="border-border mt-4 flex flex-wrap items-center gap-3 border-t pt-4 text-xs">
            <button
              type="button"
              onClick={() =>
                toggleWishlist({
                  id: product.id,
                  slug: product.slug,
                  name: product.name,
                  price: effectivePrice,
                  regularPrice: effectiveRegular,
                  imageUrl: product.image_url,
                  status: product.status,
                })
              }
              className={`flex items-center gap-1.5 rounded-lg border px-3 py-2 font-medium ${
                wishlisted
                  ? "border-rose-300 bg-rose-50 text-rose-600"
                  : "border-border hover:bg-muted"
              }`}
            >
              <Heart className="h-4 w-4" />
              <span>{wishlisted ? "Wishlisted" : "Wishlist"}</span>
            </button>

            <button
              type="button"
              onClick={() =>
                addToCompare({
                  id: product.id,
                  slug: product.slug,
                  name: product.name,
                  price: effectivePrice,
                  regularPrice: effectiveRegular,
                  imageUrl: product.image_url,
                  categoryName: product.category_name_en,
                  brandName: product.brand_name,
                  specs: product.specs,
                })
              }
              className="border-border hover:bg-muted flex items-center gap-1.5 rounded-lg border px-3 py-2 font-medium"
            >
              <GitCompareArrows className="h-4 w-4" />
              <span>Compare</span>
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="border-border hover:bg-muted flex items-center gap-1.5 rounded-lg border px-3 py-2 font-medium"
            >
              <Share2 className="h-4 w-4" />
              <span>{copied ? "Link Copied!" : "Share"}</span>
            </button>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {effectivePrice >= 10000 && (
              <div className="border-border bg-surface flex items-start gap-2.5 rounded-xl border p-3 text-xs">
                <Calculator className="text-primary h-4 w-4 shrink-0" />
                <div>
                  <p className="text-foreground font-bold">0% EMI Available</p>
                  <p className="text-muted-foreground">
                    From {formatBDT(calculateEmiMonthly(effectivePrice, 12), locale)}/mo for 12
                    months
                  </p>
                </div>
              </div>
            )}
            <div className="border-border bg-surface flex items-start gap-2.5 rounded-xl border p-3 text-xs">
              <Award className="text-accent h-4 w-4 shrink-0" />
              <div>
                <p className="text-foreground font-bold">Earn {loyaltyPointsEstimate} Points</p>
                <p className="text-muted-foreground">
                  Redeemable as ৳{loyaltyPointsEstimate} discount
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs: Specs, Description, Q&A, Reviews */}
      <div className="border-border bg-surface-elevated rounded-2xl border">
        <div className="border-border flex flex-wrap border-b px-4">
          {[
            { id: "specs", label: locale === "bn" ? "স্পেসিফিকেশন" : "Specification" },
            { id: "description", label: locale === "bn" ? "বিবরণ" : "Description" },
            {
              id: "qa",
              label: `${locale === "bn" ? "প্রশ্নোত্তর" : "Questions"} (${product.qas.length})`,
            },
            {
              id: "reviews",
              label: `${locale === "bn" ? "রিভিউ" : "Reviews"} (${product.reviews.length})`,
            },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`border-b-2 px-5 py-3.5 text-sm font-bold transition ${
                activeTab === tab.id
                  ? "border-primary text-primary"
                  : "text-muted-foreground hover:text-foreground border-transparent"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-6">
          {activeTab === "specs" && (
            <div className="border-border overflow-hidden rounded-xl border">
              <table className="w-full text-left text-sm">
                <tbody className="divide-border divide-y">
                  {Object.entries(product.specs).map(([k, v]) => (
                    <tr key={k} className="odd:bg-surface">
                      <th className="text-muted-foreground w-1/3 px-4 py-3 font-semibold">{k}</th>
                      <td className="text-foreground px-4 py-3 font-medium">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === "description" && (
            <div className="prose text-foreground max-w-none text-sm leading-relaxed">
              <p>{locale === "bn" ? product.description_bn : product.description_en}</p>
            </div>
          )}

          {activeTab === "qa" && (
            <div className="space-y-4">
              {product.qas.map((qa) => (
                <div key={qa.id} className="border-border bg-surface rounded-xl border p-4">
                  <p className="text-foreground text-sm font-bold">
                    Q: {qa.question}{" "}
                    <span className="text-muted-foreground text-xs font-normal">
                      — {qa.asker_name}
                    </span>
                  </p>
                  {qa.answer && (
                    <p className="text-primary mt-2 text-sm">
                      <strong>A:</strong> {qa.answer}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="space-y-4">
              {product.reviews.map((rev) => (
                <div key={rev.id} className="border-border bg-surface rounded-xl border p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-foreground text-sm font-bold">{rev.author_name}</span>
                    <span className="flex items-center gap-1 text-xs font-bold text-amber-500">
                      <Star className="h-3.5 w-3.5 fill-amber-400" /> {rev.rating}/5
                    </span>
                  </div>
                  {rev.title && (
                    <p className="text-foreground mt-1 text-xs font-semibold">{rev.title}</p>
                  )}
                  <p className="text-muted-foreground mt-1 text-sm">{rev.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
