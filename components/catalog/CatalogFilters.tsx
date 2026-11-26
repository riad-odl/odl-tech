"use client";

import React, { useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useLocale } from "next-intl";
import { Filter, RotateCcw } from "lucide-react";

interface CatalogFiltersProps {
  brands: { slug: string; name: string }[];
  specFacets: { key: string; values: string[] }[];
}

export function CatalogFilters({ brands, specFacets }: CatalogFiltersProps) {
  const locale = useLocale() === "bn" ? "bn" : "en";
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [minPrice, setMinPrice] = useState(searchParams.get("minPrice") ?? "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") ?? "");

  const updateParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(searchParams.toString());
    if (!value) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    next.delete("page");
    router.push(`${pathname}?${next.toString()}`);
  };

  const toggleMultiParam = (key: string, val: string) => {
    const current = (searchParams.get(key) ?? "").split(",").filter(Boolean);
    const updated = current.includes(val) ? current.filter((v) => v !== val) : [...current, val];
    updateParam(key, updated.length > 0 ? updated.join(",") : null);
  };

  const applyPriceRange = (e: React.FormEvent) => {
    e.preventDefault();
    const next = new URLSearchParams(searchParams.toString());
    if (minPrice) next.set("minPrice", minPrice);
    else next.delete("minPrice");
    if (maxPrice) next.set("maxPrice", maxPrice);
    else next.delete("maxPrice");
    next.delete("page");
    router.push(`${pathname}?${next.toString()}`);
  };

  const selectedBrands = (searchParams.get("brand") ?? "").split(",").filter(Boolean);
  const selectedStatuses = (searchParams.get("status") ?? "").split(",").filter(Boolean);

  return (
    <aside className="border-border bg-surface-elevated space-y-5 rounded-xl border p-4">
      <div className="border-border flex items-center justify-between border-b pb-3">
        <div className="text-foreground flex items-center gap-2 text-sm font-bold">
          <Filter className="text-primary h-4 w-4" />
          <span>{locale === "bn" ? "ফিল্টার" : "Filters"}</span>
        </div>
        <button
          type="button"
          onClick={() => {
            setMinPrice("");
            setMaxPrice("");
            router.push(pathname);
          }}
          className="text-muted-foreground hover:text-primary flex items-center gap-1 text-xs font-medium"
        >
          <RotateCcw className="h-3 w-3" />
          <span>{locale === "bn" ? "রিসেট" : "Reset"}</span>
        </button>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="text-muted-foreground mb-2 text-xs font-bold tracking-wider uppercase">
          {locale === "bn" ? "মূল্য সীমা (৳)" : "Price Range (৳)"}
        </h3>
        <form onSubmit={applyPriceRange} className="space-y-2">
          <div className="flex items-center gap-2">
            <input
              type="number"
              min={0}
              placeholder="Min"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              className="border-border bg-surface focus:border-primary w-full rounded-lg border px-2.5 py-1.5 text-xs outline-none"
            />
            <span className="text-muted-foreground text-xs">-</span>
            <input
              type="number"
              min={0}
              placeholder="Max"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="border-border bg-surface focus:border-primary w-full rounded-lg border px-2.5 py-1.5 text-xs outline-none"
            />
          </div>
          <button
            type="submit"
            className="bg-primary/10 text-primary hover:bg-primary/20 w-full rounded-lg py-1.5 text-xs font-semibold"
          >
            {locale === "bn" ? "প্রয়োগ করুন" : "Apply Price"}
          </button>
        </form>
      </div>

      {/* Availability */}
      <div>
        <h3 className="text-muted-foreground mb-2 text-xs font-bold tracking-wider uppercase">
          {locale === "bn" ? "স্টক অবস্থা" : "Availability"}
        </h3>
        <div className="space-y-1.5 text-xs">
          {[
            { value: "in_stock", label: locale === "bn" ? "স্টকে আছে" : "In Stock" },
            { value: "out_of_stock", label: locale === "bn" ? "স্টক নেই" : "Out of Stock" },
            { value: "upcoming", label: locale === "bn" ? "শীঘ্রই আসছে" : "Up Coming" },
          ].map((opt) => (
            <label key={opt.value} className="flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={selectedStatuses.includes(opt.value)}
                onChange={() => toggleMultiParam("status", opt.value)}
                className="border-border text-primary rounded"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Brands */}
      {brands.length > 0 && (
        <div>
          <h3 className="text-muted-foreground mb-2 text-xs font-bold tracking-wider uppercase">
            {locale === "bn" ? "ব্র্যান্ড" : "Brand"}
          </h3>
          <div className="max-h-44 space-y-1.5 overflow-y-auto text-xs">
            {brands.map((b) => (
              <label key={b.slug} className="flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={selectedBrands.includes(b.slug)}
                  onChange={() => toggleMultiParam("brand", b.slug)}
                  className="border-border text-primary rounded"
                />
                <span>{b.name}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Dynamic Spec Facets */}
      {specFacets.map((facet) => {
        const paramKey = `spec_${facet.key}`;
        const selectedVals = (searchParams.get(paramKey) ?? "").split(",").filter(Boolean);
        return (
          <div key={facet.key}>
            <h3 className="text-muted-foreground mb-2 text-xs font-bold tracking-wider uppercase">
              {facet.key}
            </h3>
            <div className="max-h-40 space-y-1.5 overflow-y-auto text-xs">
              {facet.values.map((val) => (
                <label key={val} className="flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={selectedVals.includes(val)}
                    onChange={() => toggleMultiParam(paramKey, val)}
                    className="border-border text-primary rounded"
                  />
                  <span className="truncate">{val}</span>
                </label>
              ))}
            </div>
          </div>
        );
      })}
    </aside>
  );
}
