"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import {
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Plus,
  Printer,
  Save,
  Share2,
  ShoppingCart,
  Trash2,
  X,
  Zap,
} from "lucide-react";
import type { ProductCardData } from "@/server/queries/catalog";
import { evaluatePcBuild, type PcBuildPart, type PcBuilderSlot } from "@/lib/pc-builder";
import { formatBDT } from "@/lib/utils";
import { useCartStore } from "@/store/cart";

const SLOTS: { slot: PcBuilderSlot; label: string; categorySlug: string; required?: boolean }[] = [
  { slot: "cpu", label: "Processor (CPU)", categorySlug: "cpu", required: true },
  { slot: "motherboard", label: "Motherboard", categorySlug: "motherboard", required: true },
  { slot: "ram", label: "Memory (RAM)", categorySlug: "ram", required: true },
  { slot: "storage", label: "SSD / Storage", categorySlug: "storage", required: true },
  { slot: "gpu", label: "Graphics Card (GPU)", categorySlug: "gpu" },
  { slot: "psu", label: "Power Supply (PSU)", categorySlug: "psu", required: true },
  { slot: "casing", label: "PC Casing", categorySlug: "casing", required: true },
  { slot: "cooler", label: "CPU Cooler", categorySlug: "cooler" },
  { slot: "monitor", label: "Monitor", categorySlug: "monitor" },
];

export function PcBuilderClient({ products }: { products: ProductCardData[] }) {
  const addToCart = useCartStore((s) => s.addItem);
  const [buildName, setBuildName] = useState("My Custom ODL Tech Rig");
  const [selection, setSelection] = useState<Partial<Record<PcBuilderSlot, ProductCardData>>>({});
  const [pickerSlot, setPickerSlot] = useState<(typeof SLOTS)[number] | null>(null);
  const [saving, setSaving] = useState(false);
  const [shareCode, setShareCode] = useState<string | null>(null);

  const evaluation = useMemo(() => {
    const mapped: Partial<Record<PcBuilderSlot, PcBuildPart>> = {};
    for (const [k, v] of Object.entries(selection)) {
      if (v) {
        mapped[k as PcBuilderSlot] = { id: v.id, name: v.name, price: v.price, specs: v.specs };
      }
    }
    return evaluatePcBuild(mapped);
  }, [selection]);

  const selectedCount = Object.values(selection).filter(Boolean).length;

  const pickerProducts = pickerSlot
    ? products.filter((p) => p.category_slug === pickerSlot.categorySlug && p.status === "in_stock")
    : [];

  const handleAddAllToCart = () => {
    for (const item of Object.values(selection)) {
      if (!item) continue;
      addToCart({
        productId: item.id,
        slug: item.slug,
        name: item.name,
        sku: item.sku,
        price: item.price,
        regularPrice: item.regular_price,
        imageUrl: item.image_url,
      });
    }
  };

  const handleSaveBuild = async () => {
    if (selectedCount === 0) return;
    setSaving(true);
    try {
      const res = await fetch("/api/pc-builds", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: buildName,
          totalPrice: evaluation.totalPrice,
          estimatedWattage: evaluation.estimatedWattage,
          items: Object.entries(selection)
            .filter(([, v]) => Boolean(v))
            .map(([slot, v]) => ({ slot, productId: v!.id })),
        }),
      });
      const data = await res.json();
      if (data?.shareCode) setShareCode(data.shareCode);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="border-border bg-surface-elevated flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-5">
        <div className="flex items-center gap-3">
          <div className="bg-accent/15 text-accent flex h-11 w-11 items-center justify-center rounded-xl">
            <Cpu className="h-6 w-6" />
          </div>
          <div>
            <input
              type="text"
              value={buildName}
              onChange={(e) => setBuildName(e.target.value)}
              aria-label="Build Name"
              className="text-foreground focus:border-primary border-b border-transparent bg-transparent text-lg font-extrabold outline-none"
            />
            <p className="text-muted-foreground text-xs">
              Select components below — compatibility & wattage update automatically.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="bg-surface rounded-xl px-4 py-2 text-right">
            <p className="text-muted-foreground flex items-center justify-end gap-1 text-[11px] font-semibold">
              <Zap className="h-3.5 w-3.5 text-amber-500" /> Est. Wattage
            </p>
            <p className="text-foreground text-sm font-extrabold">{evaluation.estimatedWattage}W</p>
          </div>
          <div className="bg-primary/10 rounded-xl px-4 py-2 text-right">
            <p className="text-primary text-[11px] font-semibold">Total Build Cost</p>
            <p className="text-primary text-lg font-extrabold">
              {formatBDT(evaluation.totalPrice)}
            </p>
          </div>
        </div>
      </div>

      {/* Compatibility Banner */}
      {selectedCount > 0 && (
        <div
          className={`rounded-xl border p-4 text-xs ${
            evaluation.issues.length === 0
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : evaluation.isCompatible
                ? "border-amber-200 bg-amber-50 text-amber-900"
                : "border-rose-200 bg-rose-50 text-rose-800"
          }`}
        >
          {evaluation.issues.length === 0 ? (
            <p className="flex items-center gap-2 font-bold">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              All selected components are compatible!
            </p>
          ) : (
            <ul className="space-y-1">
              {evaluation.issues.map((issue, idx) => (
                <li key={idx} className="flex items-center gap-2 font-semibold">
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                  <span>{issue.message}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {/* Slots Table */}
      <div className="divide-border border-border bg-surface-elevated divide-y overflow-hidden rounded-2xl border">
        {SLOTS.map((s) => {
          const chosen = selection[s.slot];
          return (
            <div
              key={s.slot}
              className="flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center"
            >
              <div className="w-48 shrink-0">
                <p className="text-foreground text-sm font-bold">
                  {s.label} {s.required && <span className="text-accent">*</span>}
                </p>
              </div>

              {chosen ? (
                <div className="flex flex-1 items-center gap-3">
                  <Image
                    src={chosen.image_url}
                    alt={chosen.name}
                    width={48}
                    height={48}
                    className="h-12 w-12 rounded-lg object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-foreground truncate text-sm font-semibold">{chosen.name}</p>
                    <p className="text-muted-foreground text-xs">
                      {Object.entries(chosen.specs)
                        .slice(0, 3)
                        .map(([k, v]) => `${k}: ${v}`)
                        .join(" • ")}
                    </p>
                  </div>
                  <p className="text-primary text-sm font-bold">{formatBDT(chosen.price)}</p>
                  <button
                    type="button"
                    onClick={() => setPickerSlot(s)}
                    className="border-border hover:bg-muted rounded-lg border px-3 py-1.5 text-xs font-semibold"
                  >
                    Change
                  </button>
                  <button
                    type="button"
                    aria-label={`Remove ${s.label}`}
                    onClick={() => setSelection((prev) => ({ ...prev, [s.slot]: undefined }))}
                    className="p-1.5 text-rose-500 hover:text-rose-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <div className="flex flex-1 items-center justify-between">
                  <span className="text-muted-foreground text-xs">No component selected</span>
                  <button
                    type="button"
                    onClick={() => setPickerSlot(s)}
                    className="bg-primary hover:bg-primary/90 flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold text-white"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Choose {s.label.split(" ")[0]}
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Actions Footer */}
      <div className="border-border bg-surface-elevated flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-5">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            disabled={selectedCount === 0 || saving}
            onClick={handleSaveBuild}
            className="border-border hover:bg-muted flex items-center gap-1.5 rounded-lg border px-4 py-2.5 text-xs font-bold disabled:opacity-40"
          >
            <Save className="h-4 w-4" />
            {saving ? "Saving..." : "Save Build"}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="border-border hover:bg-muted flex items-center gap-1.5 rounded-lg border px-4 py-2.5 text-xs font-bold"
          >
            <Printer className="h-4 w-4" />
            Print Build
          </button>
          {shareCode && (
            <span className="flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700">
              <Share2 className="h-3.5 w-3.5" /> Saved! Code: {shareCode}
            </span>
          )}
        </div>

        <button
          type="button"
          disabled={selectedCount === 0}
          onClick={handleAddAllToCart}
          className="bg-accent hover:bg-accent/90 flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-bold text-white disabled:opacity-40"
        >
          <ShoppingCart className="h-4 w-4" />
          Add All ({selectedCount}) to Cart
        </button>
      </div>

      {/* Component Picker Modal */}
      {pickerSlot && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="bg-surface-elevated flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl shadow-2xl">
            <div className="border-border flex items-center justify-between border-b px-5 py-4">
              <h3 className="text-base font-bold">Select {pickerSlot.label}</h3>
              <button
                type="button"
                onClick={() => setPickerSlot(null)}
                className="hover:bg-muted rounded-lg p-1"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="divide-border divide-y overflow-y-auto p-4">
              {pickerProducts.map((p) => (
                <div key={p.id} className="flex items-center gap-3 py-3">
                  <Image
                    src={p.image_url}
                    alt={p.name}
                    width={56}
                    height={56}
                    className="h-14 w-14 rounded-lg object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-foreground text-sm font-bold">{p.name}</p>
                    <p className="text-muted-foreground text-xs">
                      {Object.entries(p.specs)
                        .slice(0, 3)
                        .map(([k, v]) => `${k}: ${v}`)
                        .join(" • ")}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-primary text-sm font-extrabold">{formatBDT(p.price)}</p>
                    <button
                      type="button"
                      onClick={() => {
                        setSelection((prev) => ({ ...prev, [pickerSlot.slot]: p }));
                        setPickerSlot(null);
                      }}
                      className="bg-primary mt-1 rounded-lg px-3 py-1.5 text-xs font-bold text-white"
                    >
                      Select
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
