"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLocale } from "next-intl";
import { ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2 } from "lucide-react";
import { useCartStore } from "@/store/cart";
import { formatBDT } from "@/lib/utils";

export default function CartPage() {
  const locale = (useLocale() === "bn" ? "bn" : "en") as "en" | "bn";
  const { items, updateQty, removeItem } = useCartStore();
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string;
    discount: number;
    description: string;
  } | null>(null);
  const [couponError, setCouponError] = useState("");

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError("");
    if (!couponCode.trim()) return;
    try {
      const res = await fetch("/api/coupons/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: couponCode.trim(), subtotal }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAppliedCoupon(null);
        setCouponError(data.error ?? "Invalid coupon");
      } else {
        setAppliedCoupon(data);
      }
    } catch {
      setCouponError("Could not validate coupon.");
    }
  };

  const discount = appliedCoupon?.discount ?? 0;
  const total = Math.max(0, subtotal - discount);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-foreground text-2xl font-extrabold">
        {locale === "bn" ? "আপনার শপিং কার্ট" : "Shopping Cart"}
      </h1>

      {items.length === 0 ? (
        <div className="border-border bg-surface-elevated mt-6 rounded-2xl border p-12 text-center">
          <ShoppingBag className="text-muted-foreground/40 mx-auto h-12 w-12" />
          <p className="text-muted-foreground mt-3 text-sm">
            {locale === "bn" ? "আপনার কার্টে কোনো পণ্য নেই।" : "Your cart is currently empty."}
          </p>
          <Link
            href="/products"
            className="bg-primary mt-4 inline-block rounded-lg px-5 py-2.5 text-xs font-bold text-white"
          >
            {locale === "bn" ? "কেনাকাটা শুরু করুন" : "Continue Shopping"}
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="space-y-3">
            {items.map((item) => (
              <div
                key={`${item.productId}-${item.variantId ?? "base"}`}
                className="border-border bg-surface-elevated flex flex-col gap-4 rounded-xl border p-4 sm:flex-row sm:items-center"
              >
                <Image
                  src={item.imageUrl}
                  alt={item.name}
                  width={80}
                  height={80}
                  className="h-20 w-20 rounded-lg object-cover"
                />
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/products/${item.slug}`}
                    className="text-foreground hover:text-primary text-sm font-bold"
                  >
                    {item.name}
                  </Link>
                  {item.variantTitle && (
                    <p className="text-muted-foreground text-xs">{item.variantTitle}</p>
                  )}
                  <p className="text-primary mt-1 text-sm font-bold">
                    {formatBDT(item.price, locale)}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="border-border flex items-center rounded-lg border">
                    <button
                      type="button"
                      onClick={() => updateQty(item.productId, item.quantity - 1, item.variantId)}
                      className="hover:bg-muted p-2"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-8 text-center text-xs font-bold">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQty(item.productId, item.quantity + 1, item.variantId)}
                      className="hover:bg-muted p-2"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <p className="text-foreground w-24 text-right text-sm font-bold">
                    {formatBDT(item.price * item.quantity, locale)}
                  </p>

                  <button
                    type="button"
                    aria-label="Remove item"
                    onClick={() => removeItem(item.productId, item.variantId)}
                    className="text-rose-500 hover:text-rose-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="border-border bg-surface-elevated h-fit space-y-4 rounded-2xl border p-5">
            <h2 className="text-foreground text-base font-bold">
              {locale === "bn" ? "অর্ডার সারাংশ" : "Order Summary"}
            </h2>

            <form onSubmit={handleApplyCoupon} className="space-y-2">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="Coupon (e.g. ODL500, TECH10)"
                  className="border-border bg-surface focus:border-primary flex-1 rounded-lg border px-3 py-2 text-xs uppercase outline-none"
                />
                <button
                  type="submit"
                  className="bg-secondary flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-bold text-white"
                >
                  <Tag className="h-3.5 w-3.5" />
                  Apply
                </button>
              </div>
              {couponError && <p className="text-xs text-rose-600">{couponError}</p>}
              {appliedCoupon && (
                <p className="text-xs font-medium text-emerald-700">
                  Applied {appliedCoupon.code}: -{formatBDT(appliedCoupon.discount, locale)}
                </p>
              )}
            </form>

            <div className="border-border space-y-2 border-t pt-4 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-semibold">{formatBDT(subtotal, locale)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Coupon Discount</span>
                  <span>-{formatBDT(discount, locale)}</span>
                </div>
              )}
              <div className="border-border flex justify-between border-t pt-2 text-base font-extrabold">
                <span>Estimated Total</span>
                <span className="text-primary">{formatBDT(total, locale)}</span>
              </div>
            </div>

            <Link
              href={
                appliedCoupon
                  ? `/checkout?coupon=${encodeURIComponent(appliedCoupon.code)}`
                  : "/checkout"
              }
              className="bg-accent hover:bg-accent/90 flex w-full items-center justify-center gap-2 rounded-lg py-3 text-sm font-bold text-white transition"
            >
              <span>{locale === "bn" ? "চেকআউট করুন" : "Proceed to Checkout"}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
