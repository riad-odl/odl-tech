"use client";

import React, { useState } from "react";
import { SEED_BANNERS } from "@/scripts/seed/data/settings-and-cms";

export default function AdminPromotionsPage() {
  const [code, setCode] = useState("");
  const [value, setValue] = useState("");
  const [msg, setMsg] = useState("");

  const handleCreateCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/crud", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        table: "coupons",
        action: "upsert",
        payload: {
          code: code.toUpperCase(),
          discount_type: "fixed",
          discount_value: Number(value),
          min_order_amount: 5000,
          is_active: true,
        },
      }),
    });
    if (res.ok) {
      setMsg(`Coupon ${code.toUpperCase()} saved!`);
      setCode("");
      setValue("");
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-foreground text-2xl font-extrabold">Coupons & Banners</h1>
      {msg && (
        <div className="rounded-xl bg-emerald-50 p-3 text-xs font-bold text-emerald-700">{msg}</div>
      )}

      <div className="border-border bg-surface-elevated rounded-2xl border p-5">
        <h2 className="text-base font-bold">Create Coupon</h2>
        <form onSubmit={handleCreateCoupon} className="mt-3 flex flex-wrap gap-3">
          <input
            type="text"
            required
            placeholder="Code (e.g. EID1000)"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="border-border bg-surface rounded-lg border px-3 py-2 text-xs uppercase"
          />
          <input
            type="number"
            required
            placeholder="Fixed Discount (BDT)"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="border-border bg-surface rounded-lg border px-3 py-2 text-xs"
          />
          <button
            type="submit"
            className="bg-primary rounded-lg px-4 py-2 text-xs font-bold text-white"
          >
            Save Coupon
          </button>
        </form>
      </div>

      <div className="border-border bg-surface-elevated rounded-2xl border p-5">
        <h2 className="text-base font-bold">Active Banners ({SEED_BANNERS.length})</h2>
        <ul className="divide-border mt-3 divide-y text-xs">
          {SEED_BANNERS.map((b) => (
            <li key={b.title_en} className="flex items-center justify-between py-2.5">
              <span className="font-semibold">{b.title_en}</span>
              <span className="bg-primary/10 text-primary rounded px-2 py-0.5 font-bold uppercase">
                {b.placement}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
