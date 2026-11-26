"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useLocale } from "next-intl";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCartStore } from "@/store/cart";
import { formatBDT } from "@/lib/utils";

export function MiniCartDrawer() {
  const locale = (useLocale() === "bn" ? "bn" : "en") as "en" | "bn";
  const { items, isDrawerOpen, setDrawerOpen, updateQty, removeItem } = useCartStore();

  if (!isDrawerOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs">
      <div className="bg-surface-elevated flex h-full w-full max-w-md flex-col shadow-2xl">
        <div className="border-border flex items-center justify-between border-b px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="text-primary h-5 w-5" />
            <h2 className="text-foreground text-base font-bold">
              {locale === "bn" ? "শপিং কার্ট" : "Shopping Cart"} ({items.length})
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close cart"
            onClick={() => setDrawerOpen(false)}
            className="text-muted-foreground hover:bg-muted rounded-lg p-1.5"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag className="text-muted-foreground/40 h-12 w-12" />
              <p className="text-muted-foreground mt-3 text-sm font-medium">
                {locale === "bn" ? "আপনার কার্ট বর্তমানে খালি।" : "Your cart is currently empty."}
              </p>
              <Link
                href="/products"
                onClick={() => setDrawerOpen(false)}
                className="bg-primary mt-4 rounded-lg px-4 py-2 text-xs font-semibold text-white"
              >
                {locale === "bn" ? "পণ্য দেখুন" : "Browse Products"}
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={`${item.productId}-${item.variantId ?? "base"}`}
                  className="border-border flex gap-3 rounded-xl border p-3"
                >
                  <Image
                    src={item.imageUrl}
                    alt={item.name}
                    width={64}
                    height={64}
                    className="h-16 w-16 rounded-lg object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/products/${item.slug}`}
                      onClick={() => setDrawerOpen(false)}
                      className="text-foreground hover:text-primary line-clamp-2 text-xs font-semibold"
                    >
                      {item.name}
                    </Link>
                    {item.variantTitle && (
                      <p className="text-muted-foreground mt-0.5 text-[11px]">
                        {item.variantTitle}
                      </p>
                    )}
                    <p className="text-primary mt-1 text-sm font-bold">
                      {formatBDT(item.price, locale)}
                    </p>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="border-border flex items-center rounded-md border">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() =>
                            updateQty(item.productId, item.quantity - 1, item.variantId)
                          }
                          className="hover:bg-muted p-1"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-2.5 text-xs font-semibold">{item.quantity}</span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() =>
                            updateQty(item.productId, item.quantity + 1, item.variantId)
                          }
                          className="hover:bg-muted p-1"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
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
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-border border-t p-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                {locale === "bn" ? "সাবটোটাল" : "Subtotal"}
              </span>
              <span className="text-primary text-lg font-bold">{formatBDT(subtotal, locale)}</span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <Link
                href="/cart"
                onClick={() => setDrawerOpen(false)}
                className="border-border text-foreground hover:bg-muted rounded-lg border py-2.5 text-center text-xs font-semibold"
              >
                {locale === "bn" ? "কার্ট দেখুন" : "View Cart"}
              </Link>
              <Link
                href="/checkout"
                onClick={() => setDrawerOpen(false)}
                className="bg-accent hover:bg-accent/90 rounded-lg py-2.5 text-center text-xs font-semibold text-white"
              >
                {locale === "bn" ? "চেকআউট" : "Checkout"}
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
