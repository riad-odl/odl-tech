"use client";

import React from "react";
import { useParams } from "next/navigation";
import { Printer } from "lucide-react";
import { formatBDT } from "@/lib/utils";

export default function AdminInvoicePage() {
  const params = useParams<{ id: string }>();
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME || "ODL Tech";

  return (
    <div className="border-border mx-auto max-w-3xl rounded-2xl border bg-white p-8 text-slate-900">
      <div className="flex items-start justify-between border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-primary text-2xl font-extrabold">{siteName}</h1>
          <p className="text-xs text-slate-500">
            House 14, Road 6, Dhanmondi, Dhaka 1205 • Hotline: 09612-000111
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm font-bold text-slate-500 uppercase">Tax Invoice</p>
          <p className="font-mono text-sm font-bold">Ref: {params.id}</p>
        </div>
      </div>

      <table className="mt-6 w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-slate-200 text-xs text-slate-500 uppercase">
            <th className="py-2">Item</th>
            <th className="py-2 text-right">Qty</th>
            <th className="py-2 text-right">Amount</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          <tr>
            <td className="py-3 font-medium">Nexora AeroBook 14 (Ryzen 5, 16GB, 512GB SSD)</td>
            <td className="py-3 text-right">1</td>
            <td className="py-3 text-right">{formatBDT(72900)}</td>
          </tr>
          <tr>
            <td className="py-3 font-medium">Dhaka Delivery</td>
            <td className="py-3 text-right">1</td>
            <td className="py-3 text-right">{formatBDT(60)}</td>
          </tr>
        </tbody>
      </table>

      <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4">
        <button
          type="button"
          onClick={() => window.print()}
          className="bg-primary flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold text-white print:hidden"
        >
          <Printer className="h-4 w-4" /> Print / Save as PDF
        </button>
        <p className="text-primary text-lg font-extrabold">Total: {formatBDT(72960)}</p>
      </div>
    </div>
  );
}
