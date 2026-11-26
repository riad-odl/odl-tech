"use client";

import React, { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, PackageCheck, Search, Truck } from "lucide-react";
import { formatBDT } from "@/lib/utils";

const STEPS = ["pending", "confirmed", "processing", "shipped", "delivered"] as const;

function TrackOrderContent() {
  const sp = useSearchParams();
  const [orderNumber, setOrderNumber] = useState(sp.get("order") ?? "");
  const [phone, setPhone] = useState("");
  const [result, setResult] = useState<{
    order_number: string;
    customer_name: string;
    status: string;
    payment_status: string;
    payment_method: string;
    total: number;
    history: { status: string; note: string | null; created_at: string }[];
  } | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch(
        `/api/orders/track?order=${encodeURIComponent(orderNumber)}&phone=${encodeURIComponent(phone)}`
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Order not found");
      setResult(data.order);
    } catch (err: unknown) {
      setResult(null);
      setError(err instanceof Error ? err.message : "Could not track order");
    } finally {
      setLoading(false);
    }
  };

  const activeIdx = result ? STEPS.indexOf(result.status as (typeof STEPS)[number]) : -1;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <div className="border-border bg-surface-elevated rounded-2xl border p-6 sm:p-8">
        <div className="flex items-center gap-2.5">
          <Truck className="text-primary h-6 w-6" />
          <h1 className="text-foreground text-2xl font-extrabold">Track Your Order</h1>
        </div>
        <p className="text-muted-foreground mt-1 text-sm">
          Enter your ODL Tech order number and phone number to view live fulfillment status.
        </p>

        <form onSubmit={handleTrack} className="mt-5 grid gap-3 sm:grid-cols-3">
          <input
            type="text"
            required
            value={orderNumber}
            onChange={(e) => setOrderNumber(e.target.value)}
            placeholder="Order ID (e.g. ODL-123456-789)"
            className="border-border bg-surface focus:border-primary rounded-lg border px-3 py-2.5 text-sm outline-none"
          />
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Phone (e.g. 017XXXXXXXX)"
            className="border-border bg-surface focus:border-primary rounded-lg border px-3 py-2.5 text-sm outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-primary hover:bg-primary/90 flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold text-white"
          >
            <Search className="h-4 w-4" />
            <span>{loading ? "Checking..." : "Track Order"}</span>
          </button>
        </form>

        {error && (
          <div className="mt-4 rounded-lg bg-rose-50 p-3 text-xs font-semibold text-rose-700">
            {error}
          </div>
        )}

        {result && (
          <div className="border-border mt-8 space-y-6 border-t pt-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-muted-foreground text-xs">Order Number</p>
                <p className="text-primary font-mono text-lg font-extrabold">
                  {result.order_number}
                </p>
              </div>
              <div className="text-right">
                <p className="text-muted-foreground text-xs">
                  Total ({result.payment_method.toUpperCase()})
                </p>
                <p className="text-foreground text-lg font-extrabold">{formatBDT(result.total)}</p>
              </div>
            </div>

            {/* 5-step Timeline */}
            <div className="grid grid-cols-5 gap-2">
              {STEPS.map((step, idx) => {
                const done = idx <= activeIdx;
                return (
                  <div key={step} className="flex flex-col items-center text-center">
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                        done ? "bg-emerald-600 text-white" : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {done ? <CheckCircle2 className="h-4 w-4" /> : idx + 1}
                    </div>
                    <span className="text-foreground mt-1.5 text-[11px] font-semibold capitalize">
                      {step}
                    </span>
                  </div>
                );
              })}
            </div>

            {result.history.length > 0 && (
              <div className="bg-surface space-y-2 rounded-xl p-4">
                <p className="text-muted-foreground flex items-center gap-1.5 text-xs font-bold uppercase">
                  <PackageCheck className="text-primary h-4 w-4" /> Status Updates
                </p>
                {result.history.map((h, i) => (
                  <div key={i} className="flex justify-between text-xs">
                    <span className="font-semibold capitalize">
                      {h.status}: {h.note}
                    </span>
                    <span className="text-muted-foreground">
                      {new Date(h.created_at).toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm">Loading...</div>}>
      <TrackOrderContent />
    </Suspense>
  );
}
