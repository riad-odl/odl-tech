"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { GitCompareArrows, Trash2, X } from "lucide-react";
import { useCompareStore } from "@/store/compare";
import { formatBDT } from "@/lib/utils";

export default function ComparePage() {
  const { items, removeItem, clear } = useCompareStore();
  const [diffOnly, setDiffOnly] = useState(false);

  const allSpecKeys = Array.from(new Set(items.flatMap((item) => Object.keys(item.specs))));

  const visibleSpecKeys = diffOnly
    ? allSpecKeys.filter((key) => {
        const vals = items.map((i) => i.specs[key] ?? "—");
        return new Set(vals).size > 1;
      })
    : allSpecKeys;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <GitCompareArrows className="text-primary h-6 w-6" />
          <h1 className="text-foreground text-2xl font-extrabold">
            Compare Products ({items.length}/4)
          </h1>
        </div>

        {items.length > 0 && (
          <div className="flex items-center gap-4">
            <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold">
              <input
                type="checkbox"
                checked={diffOnly}
                onChange={(e) => setDiffOnly(e.target.checked)}
                className="border-border text-primary rounded"
              />
              Highlight differences only
            </label>
            <button
              type="button"
              onClick={clear}
              className="border-border flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50"
            >
              <Trash2 className="h-3.5 w-3.5" /> Clear All
            </button>
          </div>
        )}
      </div>

      {items.length === 0 ? (
        <div className="border-border bg-surface-elevated rounded-2xl border p-12 text-center">
          <p className="text-muted-foreground text-sm">
            No products added to compare yet. Click the Compare icon on any product card to add up
            to 4 items.
          </p>
          <Link
            href="/products"
            className="bg-primary mt-4 inline-block rounded-lg px-5 py-2.5 text-xs font-bold text-white"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="border-border bg-surface-elevated overflow-x-auto rounded-2xl border">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-border bg-surface border-b">
                <th className="text-muted-foreground w-48 p-4 font-bold">Product</th>
                {items.map((item) => (
                  <th key={item.id} className="relative min-w-[200px] p-4 align-top">
                    <button
                      type="button"
                      aria-label={`Remove ${item.name}`}
                      onClick={() => removeItem(item.id)}
                      className="text-muted-foreground hover:bg-muted absolute top-3 right-3 rounded-full p-1 hover:text-rose-600"
                    >
                      <X className="h-4 w-4" />
                    </button>
                    <Link href={`/products/${item.slug}`} className="block">
                      <Image
                        src={item.imageUrl}
                        alt={item.name}
                        width={120}
                        height={120}
                        className="mx-auto h-28 w-28 rounded-lg object-cover"
                      />
                      <p className="text-foreground hover:text-primary mt-3 line-clamp-2 text-xs font-bold">
                        {item.name}
                      </p>
                    </Link>
                    <p className="text-primary mt-1 text-base font-extrabold">
                      {formatBDT(item.price)}
                    </p>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-border divide-y">
              <tr>
                <th className="text-muted-foreground p-3.5 text-xs font-bold">Brand</th>
                {items.map((item) => (
                  <td key={item.id} className="p-3.5 text-xs font-medium">
                    {item.brandName}
                  </td>
                ))}
              </tr>
              <tr>
                <th className="text-muted-foreground p-3.5 text-xs font-bold">Category</th>
                {items.map((item) => (
                  <td key={item.id} className="p-3.5 text-xs font-medium">
                    {item.categoryName}
                  </td>
                ))}
              </tr>
              {visibleSpecKeys.map((key) => {
                const vals = items.map((i) => i.specs[key] ?? "—");
                const differs = new Set(vals).size > 1;
                return (
                  <tr key={key} className={differs ? "bg-amber-50/50" : ""}>
                    <th className="text-muted-foreground p-3.5 text-xs font-bold">{key}</th>
                    {items.map((item) => (
                      <td key={item.id} className="text-foreground p-3.5 text-xs font-medium">
                        {item.specs[key] ?? "—"}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
