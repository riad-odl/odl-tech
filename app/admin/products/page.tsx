"use client";

import React, { useEffect, useState } from "react";
import { Download, Plus, Trash2, Upload } from "lucide-react";
import { formatBDT } from "@/lib/utils";

interface AdminProduct {
  id: string;
  name: string;
  slug: string;
  sku: string;
  category_slug: string;
  brand_name: string;
  regular_price: number;
  price: number;
  status: "in_stock" | "out_of_stock" | "upcoming";
  warranty: string;
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [sku, setSku] = useState("");
  const [regularPrice, setRegularPrice] = useState("");
  const [price, setPrice] = useState("");
  const [status, setStatus] = useState<"in_stock" | "out_of_stock" | "upcoming">("in_stock");
  const [message, setMessage] = useState("");

  const loadProducts = async () => {
    const res = await fetch("/api/admin/products");
    const data = await res.json();
    setProducts(data.products ?? []);
  };

  useEffect(() => {
    let active = true;
    fetch("/api/admin/products")
      .then((r) => r.json())
      .then((data) => {
        if (active) setProducts(data.products ?? []);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        slug,
        sku,
        regular_price: Number(regularPrice),
        price: Number(price),
        status,
        warranty: "2 Years",
      }),
    });
    if (res.ok) {
      setMessage("Product saved!");
      setName("");
      setSlug("");
      setSku("");
      setRegularPrice("");
      setPrice("");
      loadProducts();
    }
  };

  const handleCsvUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const lines = text.split(/\r?\n/).filter(Boolean);
    if (lines.length < 2) return;
    const headers = lines[0].split(",").map((h) => h.trim());
    const csvRows = lines.slice(1).map((line) => {
      const vals = line.split(",");
      const obj: Record<string, string> = {};
      headers.forEach((h, i) => {
        obj[h] = (vals[i] ?? "").replace(/^"|"$/g, "").trim();
      });
      return obj;
    });
    const res = await fetch("/api/admin/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ csvRows }),
    });
    if (res.ok) {
      setMessage(`Imported ${csvRows.length} CSV rows!`);
      loadProducts();
    }
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/admin/products?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    loadProducts();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-foreground text-2xl font-extrabold">Products & CSV</h1>
        <div className="flex items-center gap-2">
          <a
            href="/api/admin/products?format=csv"
            className="border-border bg-surface-elevated hover:bg-muted flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-bold"
          >
            <Download className="h-4 w-4" /> Export CSV
          </a>
          <label className="bg-secondary hover:bg-secondary/90 flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold text-white">
            <Upload className="h-4 w-4" /> Import CSV
            <input type="file" accept=".csv" onChange={handleCsvUpload} className="hidden" />
          </label>
        </div>
      </div>

      {message && (
        <div className="rounded-xl bg-emerald-50 p-3 text-xs font-bold text-emerald-700">
          {message}
        </div>
      )}

      {/* Quick Add Form */}
      <form
        onSubmit={handleAdd}
        className="border-border bg-surface-elevated grid gap-3 rounded-2xl border p-5 sm:grid-cols-6"
      >
        <input
          type="text"
          required
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border-border bg-surface rounded-lg border px-3 py-2 text-xs sm:col-span-2"
        />
        <input
          type="text"
          required
          placeholder="Slug"
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          className="border-border bg-surface rounded-lg border px-3 py-2 text-xs"
        />
        <input
          type="text"
          required
          placeholder="SKU"
          value={sku}
          onChange={(e) => setSku(e.target.value)}
          className="border-border bg-surface rounded-lg border px-3 py-2 text-xs"
        />
        <input
          type="number"
          required
          placeholder="Price (BDT)"
          value={price}
          onChange={(e) => {
            setPrice(e.target.value);
            if (!regularPrice) setRegularPrice(e.target.value);
          }}
          className="border-border bg-surface rounded-lg border px-3 py-2 text-xs"
        />
        <div className="flex gap-2">
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as typeof status)}
            className="border-border bg-surface rounded-lg border px-2 py-2 text-xs"
          >
            <option value="in_stock">In Stock</option>
            <option value="out_of_stock">Out of Stock</option>
            <option value="upcoming">Upcoming</option>
          </select>
          <button
            type="submit"
            className="bg-primary flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-bold text-white"
          >
            <Plus className="h-4 w-4" /> Add
          </button>
        </div>
      </form>

      {/* Products Table */}
      <div className="border-border bg-surface-elevated overflow-x-auto rounded-2xl border">
        <table className="w-full text-left text-xs">
          <thead className="border-border bg-surface text-muted-foreground border-b">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">SKU</th>
              <th className="p-3">Category</th>
              <th className="p-3">Price</th>
              <th className="p-3">Status</th>
              <th className="p-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-border divide-y">
            {products.map((p) => (
              <tr key={p.id}>
                <td className="text-foreground p-3 font-semibold">{p.name}</td>
                <td className="text-muted-foreground p-3 font-mono">{p.sku}</td>
                <td className="p-3">{p.category_slug}</td>
                <td className="text-primary p-3 font-bold">{formatBDT(p.price)}</td>
                <td className="p-3 uppercase">{p.status}</td>
                <td className="p-3 text-right">
                  <button
                    type="button"
                    onClick={() => handleDelete(p.id)}
                    className="text-rose-500 hover:text-rose-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
