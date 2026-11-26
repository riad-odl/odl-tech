"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Printer } from "lucide-react";
import { formatBDT } from "@/lib/utils";

interface AdminOrder {
  id: string;
  order_number: string;
  customer_name: string;
  customer_phone: string;
  status: string;
  payment_status: string;
  payment_method: string;
  total: number;
  created_at: string;
}

const ORDER_STATUSES = [
  "pending",
  "confirmed",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
  "returned",
];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [savedMsg, setSavedMsg] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/api/admin/orders")
      .then((r) => r.json())
      .then((data) => {
        if (active) setOrders(data.orders ?? []);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const updateOrderStatus = async (id: string, status: string) => {
    const res = await fetch("/api/admin/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      setSavedMsg("Order status updated!");
      setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
      setTimeout(() => setSavedMsg(""), 2000);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-foreground text-2xl font-extrabold">Orders Management</h1>
        {savedMsg && <span className="text-xs font-bold text-emerald-700">{savedMsg}</span>}
      </div>

      <div className="border-border bg-surface-elevated overflow-x-auto rounded-2xl border">
        <table className="w-full text-left text-xs">
          <thead className="border-border bg-surface text-muted-foreground border-b">
            <tr>
              <th className="p-3">Order #</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Payment</th>
              <th className="p-3">Total</th>
              <th className="p-3">Status</th>
              <th className="p-3 text-right">Invoice</th>
            </tr>
          </thead>
          <tbody className="divide-border divide-y">
            {orders.map((o) => (
              <tr key={o.id}>
                <td className="text-primary p-3 font-mono font-bold">{o.order_number}</td>
                <td className="p-3">
                  <p className="font-semibold">{o.customer_name}</p>
                  <p className="text-muted-foreground">{o.customer_phone}</p>
                </td>
                <td className="p-3 uppercase">
                  {o.payment_method} ({o.payment_status})
                </td>
                <td className="p-3 font-bold">{formatBDT(o.total)}</td>
                <td className="p-3">
                  <select
                    value={o.status}
                    onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                    className="border-border bg-surface rounded border px-2 py-1 text-xs font-semibold capitalize"
                  >
                    {ORDER_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="p-3 text-right">
                  <Link
                    href={`/admin/orders/${o.id}/invoice`}
                    className="border-border hover:bg-muted inline-flex items-center gap-1 rounded border px-2.5 py-1 font-semibold"
                  >
                    <Printer className="h-3.5 w-3.5" /> Invoice
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
