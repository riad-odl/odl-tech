"use client";

import React, { useState } from "react";
import { Building2, CheckCircle2 } from "lucide-react";

export default function QuotePage() {
  const [companyName, setCompanyName] = useState("");
  const [contactName, setContactName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [estimatedBudget, setEstimatedBudget] = useState("");
  const [requirements, setRequirements] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/quotes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        companyName,
        contactName,
        phone,
        email,
        requirements,
        estimatedBudget: estimatedBudget ? Number(estimatedBudget) : undefined,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error ?? "Submission failed");
      return;
    }
    setDone(true);
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <div className="border-border bg-surface-elevated rounded-2xl border p-6 sm:p-8">
        <div className="flex items-center gap-2.5">
          <Building2 className="text-primary h-6 w-6" />
          <h1 className="text-foreground text-2xl font-extrabold">
            Request a Corporate / Bulk Quote
          </h1>
        </div>
        <p className="text-muted-foreground mt-1 text-sm">
          Need laptops, workstations, or networking equipment for your office or university lab? Get
          dedicated B2B pricing from ODL Tech.
        </p>

        {done ? (
          <div className="mt-6 rounded-xl bg-emerald-50 p-6 text-center text-emerald-800">
            <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
            <p className="mt-2 font-bold">Quote Request Received!</p>
            <p className="mt-1 text-xs">
              Our corporate sales team will reach out within 1 business day.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {error && (
              <div className="rounded-lg bg-rose-50 p-3 text-xs font-semibold text-rose-700">
                {error}
              </div>
            )}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold">Company / Organization *</label>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="border-border bg-surface focus:border-primary w-full rounded-lg border px-3 py-2 text-sm outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold">Contact Person *</label>
                <input
                  type="text"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  className="border-border bg-surface focus:border-primary w-full rounded-lg border px-3 py-2 text-sm outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold">Phone *</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="border-border bg-surface focus:border-primary w-full rounded-lg border px-3 py-2 text-sm outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold">Email *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="border-border bg-surface focus:border-primary w-full rounded-lg border px-3 py-2 text-sm outline-none"
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Estimated Budget (BDT)</label>
              <input
                type="number"
                value={estimatedBudget}
                onChange={(e) => setEstimatedBudget(e.target.value)}
                placeholder="e.g. 500000"
                className="border-border bg-surface focus:border-primary w-full rounded-lg border px-3 py-2 text-sm outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">
                Requirements & Quantities *
              </label>
              <textarea
                rows={4}
                required
                value={requirements}
                onChange={(e) => setRequirements(e.target.value)}
                placeholder="e.g. 15x Nexora AeroBook 14, 5x Pixelon 24-inch Monitors..."
                className="border-border bg-surface focus:border-primary w-full rounded-lg border px-3 py-2 text-sm outline-none"
              />
            </div>
            <button
              type="submit"
              className="bg-primary hover:bg-primary/90 w-full rounded-lg py-3 text-sm font-bold text-white"
            >
              Submit Quote Request
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
