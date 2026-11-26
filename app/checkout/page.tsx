"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useLocale } from "next-intl";
import { CheckCircle2, ShieldCheck, Store, Truck } from "lucide-react";
import { useCartStore } from "@/store/cart";
import { formatBDT } from "@/lib/utils";
import { calculateOrderTotals } from "@/lib/pricing";

interface DivisionItem {
  name_en: string;
  name_bn: string;
  slug: string;
  districts: {
    name_en: string;
    name_bn: string;
    slug: string;
    upazilas: { name_en: string; name_bn: string; slug: string }[];
  }[];
}

interface StoreItem {
  id: string;
  name_en: string;
  address_en: string;
  city: string;
}

function CheckoutContent() {
  const locale = (useLocale() === "bn" ? "bn" : "en") as "en" | "bn";
  const router = useRouter();
  const searchParams = useSearchParams();
  const { items, clearCart } = useCartStore();

  const [divisions, setDivisions] = useState<DivisionItem[]>([]);
  const [stores, setStores] = useState<StoreItem[]>([]);

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [deliveryMethod, setDeliveryMethod] = useState<"home_delivery" | "store_pickup">(
    "home_delivery"
  );
  const [pickupStoreId, setPickupStoreId] = useState("");
  const [selectedDiv, setSelectedDiv] = useState("Dhaka");
  const [selectedDist, setSelectedDist] = useState("Dhaka");
  const [selectedUpazila, setSelectedUpazila] = useState("Dhanmondi");
  const [shippingAddress, setShippingAddress] = useState("");
  const [orderNotes, setOrderNotes] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "sslcommerz" | "bkash">("cod");
  const [couponCode, setCouponCode] = useState(searchParams.get("coupon") ?? "");
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch("/api/locations")
      .then((r) => r.json())
      .then((d) => {
        setDivisions(d.divisions ?? []);
        setStores(d.stores ?? []);
        if (d.stores?.[0]?.id) setPickupStoreId(d.stores[0].id);
      })
      .catch(() => {});
  }, []);

  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);

  useEffect(() => {
    if (!couponCode.trim() || subtotal <= 0) return;
    fetch("/api/coupons/validate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: couponCode.trim(), subtotal }),
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.discount) setCouponDiscount(d.discount);
      })
      .catch(() => {});
  }, [couponCode, subtotal]);

  const currentDivObj = divisions.find((d) => d.name_en === selectedDiv);
  const districts = currentDivObj?.districts ?? [];
  const currentDistObj = districts.find((d) => d.name_en === selectedDist);
  const upazilas = currentDistObj?.upazilas ?? [];

  const totals = calculateOrderTotals({
    subtotal,
    deliveryMethod,
    isDhaka: selectedDist.toLowerCase() === "dhaka",
    couponDiscount,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (items.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          customerPhone,
          customerEmail,
          deliveryMethod,
          pickupStoreId: deliveryMethod === "store_pickup" ? pickupStoreId : undefined,
          division: selectedDiv,
          district: selectedDist,
          upazila: selectedUpazila,
          shippingAddress:
            deliveryMethod === "store_pickup"
              ? `Store Pickup: ${stores.find((s) => s.id === pickupStoreId)?.name_en ?? "Showroom"}`
              : shippingAddress,
          orderNotes,
          paymentMethod,
          couponCode: couponCode.trim() || undefined,
          items: items.map((i) => ({
            productId: i.productId,
            variantId: i.variantId,
            variantTitle: i.variantTitle,
            name: i.name,
            sku: i.sku,
            price: i.price,
            quantity: i.quantity,
          })),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error ?? "Order failed");
      }

      if (paymentMethod === "sslcommerz" || paymentMethod === "bkash") {
        const payRes = await fetch(`/api/payments/${paymentMethod}/init`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            orderNumber: data.orderNumber,
            amount: data.total,
            customerName,
            customerPhone,
            customerEmail,
          }),
        });
        const payData = await payRes.json();
        if (payData?.gatewayUrl) {
          clearCart();
          window.location.href = payData.gatewayUrl;
          return;
        }
      }

      clearCart();
      router.push(
        `/checkout/success?order=${encodeURIComponent(data.orderNumber)}&total=${data.total}&method=${data.paymentMethod}`
      );
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Could not place order");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-foreground text-2xl font-extrabold">
        {locale === "bn" ? "চেকআউট" : "Checkout"}
      </h1>

      {error && (
        <div className="mt-4 rounded-xl bg-rose-50 p-4 text-sm font-semibold text-rose-700">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 grid gap-6 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          {/* Customer Info */}
          <div className="border-border bg-surface-elevated rounded-2xl border p-5 sm:p-6">
            <h2 className="text-foreground text-base font-bold">1. Customer Details</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold">Full Name *</label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Tanvir Ahmed"
                  className="border-border bg-surface focus:border-primary w-full rounded-lg border px-3 py-2 text-sm outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold">Phone Number *</label>
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="017XXXXXXXX"
                  className="border-border bg-surface focus:border-primary w-full rounded-lg border px-3 py-2 text-sm outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold">
                  Email (for order receipt)
                </label>
                <input
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="border-border bg-surface focus:border-primary w-full rounded-lg border px-3 py-2 text-sm outline-none"
                />
              </div>
            </div>
          </div>

          {/* Delivery Method & Address */}
          <div className="border-border bg-surface-elevated rounded-2xl border p-5 sm:p-6">
            <h2 className="text-foreground text-base font-bold">2. Delivery Method</h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setDeliveryMethod("home_delivery")}
                className={`flex items-center gap-3 rounded-xl border p-4 text-left transition ${
                  deliveryMethod === "home_delivery"
                    ? "border-primary bg-primary/5"
                    : "border-border hover:bg-surface"
                }`}
              >
                <Truck className="text-primary h-5 w-5" />
                <div>
                  <p className="text-sm font-bold">Home Delivery</p>
                  <p className="text-muted-foreground text-xs">৳60 Dhaka • ৳130 Nationwide</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setDeliveryMethod("store_pickup")}
                className={`flex items-center gap-3 rounded-xl border p-4 text-left transition ${
                  deliveryMethod === "store_pickup"
                    ? "border-primary bg-primary/5"
                    : "border-border hover:bg-surface"
                }`}
              >
                <Store className="text-accent h-5 w-5" />
                <div>
                  <p className="text-sm font-bold">Store Pickup (Free)</p>
                  <p className="text-muted-foreground text-xs">Dhaka, Chattogram & Sylhet</p>
                </div>
              </button>
            </div>

            {deliveryMethod === "home_delivery" ? (
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold">Division</label>
                  <select
                    value={selectedDiv}
                    onChange={(e) => {
                      const nextDiv = e.target.value;
                      setSelectedDiv(nextDiv);
                      const divObj = divisions.find((d) => d.name_en === nextDiv);
                      const firstDist = divObj?.districts[0]?.name_en ?? "";
                      setSelectedDist(firstDist);
                      setSelectedUpazila(divObj?.districts[0]?.upazilas[0]?.name_en ?? "");
                    }}
                    className="border-border bg-surface focus:border-primary w-full rounded-lg border px-3 py-2 text-sm outline-none"
                  >
                    {divisions.map((d) => (
                      <option key={d.slug} value={d.name_en}>
                        {d.name_en}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold">District</label>
                  <select
                    value={selectedDist}
                    onChange={(e) => {
                      const nextDist = e.target.value;
                      setSelectedDist(nextDist);
                      const distObj = districts.find((d) => d.name_en === nextDist);
                      setSelectedUpazila(distObj?.upazilas[0]?.name_en ?? "");
                    }}
                    className="border-border bg-surface focus:border-primary w-full rounded-lg border px-3 py-2 text-sm outline-none"
                  >
                    {districts.map((d) => (
                      <option key={d.slug} value={d.name_en}>
                        {d.name_en}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold">Upazila / Thana</label>
                  <select
                    value={selectedUpazila}
                    onChange={(e) => setSelectedUpazila(e.target.value)}
                    className="border-border bg-surface focus:border-primary w-full rounded-lg border px-3 py-2 text-sm outline-none"
                  >
                    {upazilas.map((u) => (
                      <option key={u.slug} value={u.name_en}>
                        {u.name_en}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-3">
                  <label className="mb-1 block text-xs font-semibold">Full Street Address *</label>
                  <input
                    type="text"
                    required
                    value={shippingAddress}
                    onChange={(e) => setShippingAddress(e.target.value)}
                    placeholder="House, Road, Flat/Floor, Area"
                    className="border-border bg-surface focus:border-primary w-full rounded-lg border px-3 py-2 text-sm outline-none"
                  />
                </div>
              </div>
            ) : (
              <div className="mt-4">
                <label className="mb-1 block text-xs font-semibold">Select Showroom</label>
                <select
                  value={pickupStoreId}
                  onChange={(e) => setPickupStoreId(e.target.value)}
                  className="border-border bg-surface focus:border-primary w-full rounded-lg border px-3 py-2 text-sm outline-none"
                >
                  {stores.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name_en} — {s.address_en}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="mt-4">
              <label className="mb-1 block text-xs font-semibold">Order Notes (optional)</label>
              <textarea
                rows={2}
                value={orderNotes}
                onChange={(e) => setOrderNotes(e.target.value)}
                placeholder="Any delivery instructions..."
                className="border-border bg-surface focus:border-primary w-full rounded-lg border px-3 py-2 text-sm outline-none"
              />
            </div>
          </div>

          {/* Payment Method */}
          <div className="border-border bg-surface-elevated rounded-2xl border p-5 sm:p-6">
            <h2 className="text-foreground text-base font-bold">3. Payment Method</h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {[
                { id: "cod", label: "Cash on Delivery", sub: "Pay when you receive" },
                { id: "bkash", label: "bKash", sub: "Instant mobile wallet" },
                { id: "sslcommerz", label: "SSLCommerz", sub: "Cards / NetBanking" },
              ].map((pm) => (
                <button
                  key={pm.id}
                  type="button"
                  onClick={() => setPaymentMethod(pm.id as typeof paymentMethod)}
                  className={`rounded-xl border p-4 text-left transition ${
                    paymentMethod === pm.id
                      ? "border-primary bg-primary/5"
                      : "border-border hover:bg-surface"
                  }`}
                >
                  <p className="text-sm font-bold">{pm.label}</p>
                  <p className="text-muted-foreground text-xs">{pm.sub}</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="border-border bg-surface-elevated h-fit space-y-4 rounded-2xl border p-5">
          <h2 className="text-foreground text-base font-bold">Order Summary ({items.length})</h2>
          <ul className="border-border max-h-56 space-y-2 overflow-y-auto border-b pb-3 text-xs">
            {items.map((item) => (
              <li
                key={`${item.productId}-${item.variantId ?? "base"}`}
                className="flex justify-between gap-2"
              >
                <span className="line-clamp-1">
                  {item.name} × {item.quantity}
                </span>
                <span className="shrink-0 font-bold">
                  {formatBDT(item.price * item.quantity, locale)}
                </span>
              </li>
            ))}
          </ul>

          <div className="flex gap-2">
            <input
              type="text"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value)}
              placeholder="Coupon code"
              className="border-border bg-surface flex-1 rounded-lg border px-3 py-1.5 text-xs uppercase outline-none"
            />
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span>{formatBDT(totals.subtotal, locale)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Delivery Fee</span>
              <span>
                {totals.deliveryFee === 0 ? "Free" : formatBDT(totals.deliveryFee, locale)}
              </span>
            </div>
            {totals.couponDiscount > 0 && (
              <div className="flex justify-between text-emerald-700">
                <span>Coupon Discount</span>
                <span>-{formatBDT(totals.couponDiscount, locale)}</span>
              </div>
            )}
            <div className="border-border flex justify-between border-t pt-2 text-base font-extrabold">
              <span>Total</span>
              <span className="text-primary">{formatBDT(totals.total, locale)}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting || items.length === 0}
            className="bg-accent hover:bg-accent/90 flex w-full items-center justify-center gap-2 rounded-lg py-3 text-sm font-bold text-white transition disabled:opacity-60"
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>{submitting ? "Placing Order..." : "Confirm Order"}</span>
          </button>

          <p className="text-muted-foreground flex items-center justify-center gap-1.5 text-[11px]">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
            <span>Secure checkout • Official warranty</span>
          </p>
        </div>
      </form>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm">Loading checkout...</div>}>
      <CheckoutContent />
    </Suspense>
  );
}
