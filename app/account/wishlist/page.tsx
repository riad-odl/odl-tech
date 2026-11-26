"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingCart, Trash2 } from "lucide-react";
import { useWishlistStore } from "@/store/wishlist";
import { useCartStore } from "@/store/cart";
import { formatBDT } from "@/lib/utils";

export default function WishlistPage() {
  const { items, removeItem } = useWishlistStore();
  const addToCart = useCartStore((s) => s.addItem);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-6 flex items-center gap-2.5">
        <Heart className="h-6 w-6 text-rose-500" />
        <h1 className="text-foreground text-2xl font-extrabold">My Wishlist ({items.length})</h1>
      </div>

      {items.length === 0 ? (
        <div className="border-border bg-surface-elevated rounded-2xl border p-12 text-center">
          <p className="text-muted-foreground text-sm">Your wishlist is empty.</p>
          <Link
            href="/products"
            className="bg-primary mt-4 inline-block rounded-lg px-5 py-2.5 text-xs font-bold text-white"
          >
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="border-border bg-surface-elevated flex flex-col rounded-xl border p-4"
            >
              <Link
                href={`/products/${item.slug}`}
                className="bg-muted relative aspect-square overflow-hidden rounded-lg"
              >
                <Image src={item.imageUrl} alt={item.name} fill className="object-cover" />
              </Link>
              <Link
                href={`/products/${item.slug}`}
                className="text-foreground hover:text-primary mt-3 line-clamp-2 text-sm font-bold"
              >
                {item.name}
              </Link>
              <p className="text-primary mt-1 text-base font-extrabold">{formatBDT(item.price)}</p>
              <div className="mt-auto flex gap-2 pt-3">
                <button
                  type="button"
                  disabled={item.status !== "in_stock"}
                  onClick={() =>
                    addToCart({
                      productId: item.id,
                      slug: item.slug,
                      name: item.name,
                      sku: item.slug.toUpperCase(),
                      price: item.price,
                      regularPrice: item.regularPrice,
                      imageUrl: item.imageUrl,
                    })
                  }
                  className="bg-primary disabled:bg-muted disabled:text-muted-foreground flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold text-white"
                >
                  <ShoppingCart className="h-3.5 w-3.5" />
                  Add to Cart
                </button>
                <button
                  type="button"
                  aria-label="Remove"
                  onClick={() => removeItem(item.id)}
                  className="border-border rounded-lg border p-2 text-rose-500 hover:bg-rose-50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
