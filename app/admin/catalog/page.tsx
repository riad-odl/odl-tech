"use client";

import React, { useState } from "react";
import { SEED_BRANDS, SEED_CATEGORIES } from "@/scripts/seed/data/catalog";

export default function AdminCatalogPage() {
  const [catName, setCatName] = useState("");
  const [catSlug, setCatSlug] = useState("");
  const [brandName, setBrandName] = useState("");
  const [msg, setMsg] = useState("");

  const saveEntity = async (table: "categories" | "brands", payload: Record<string, unknown>) => {
    const res = await fetch("/api/admin/crud", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ table, action: "upsert", payload }),
    });
    if (res.ok) {
      setMsg(`Saved to ${table}!`);
      setTimeout(() => setMsg(""), 2500);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-foreground text-2xl font-extrabold">Categories & Brands</h1>
      {msg && (
        <div className="rounded-xl bg-emerald-50 p-3 text-xs font-bold text-emerald-700">{msg}</div>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="border-border bg-surface-elevated rounded-2xl border p-5">
          <h2 className="text-base font-bold">Categories ({SEED_CATEGORIES.length})</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              saveEntity("categories", { name_en: catName, name_bn: catName, slug: catSlug });
              setCatName("");
              setCatSlug("");
            }}
            className="mt-3 flex gap-2"
          >
            <input
              type="text"
              required
              placeholder="Name"
              value={catName}
              onChange={(e) => setCatName(e.target.value)}
              className="border-border bg-surface flex-1 rounded-lg border px-3 py-1.5 text-xs"
            />
            <input
              type="text"
              required
              placeholder="slug"
              value={catSlug}
              onChange={(e) => setCatSlug(e.target.value)}
              className="border-border bg-surface w-28 rounded-lg border px-3 py-1.5 text-xs"
            />
            <button
              type="submit"
              className="bg-primary rounded-lg px-3 py-1.5 text-xs font-bold text-white"
            >
              Add
            </button>
          </form>
          <ul className="divide-border mt-4 max-h-72 divide-y overflow-y-auto text-xs">
            {SEED_CATEGORIES.map((c) => (
              <li key={c.slug} className="flex justify-between py-2">
                <span className="font-semibold">{c.name_en}</span>
                <span className="text-muted-foreground font-mono">{c.slug}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-border bg-surface-elevated rounded-2xl border p-5">
          <h2 className="text-base font-bold">Brands ({SEED_BRANDS.length})</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              saveEntity("brands", { name: brandName, slug: brandName.toLowerCase() });
              setBrandName("");
            }}
            className="mt-3 flex gap-2"
          >
            <input
              type="text"
              required
              placeholder="Brand Name"
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              className="border-border bg-surface flex-1 rounded-lg border px-3 py-1.5 text-xs"
            />
            <button
              type="submit"
              className="bg-primary rounded-lg px-3 py-1.5 text-xs font-bold text-white"
            >
              Add
            </button>
          </form>
          <ul className="divide-border mt-4 max-h-72 divide-y overflow-y-auto text-xs">
            {SEED_BRANDS.map((b) => (
              <li key={b.slug} className="flex justify-between py-2">
                <span className="font-semibold">{b.name}</span>
                <span className="text-muted-foreground font-mono">{b.slug}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
