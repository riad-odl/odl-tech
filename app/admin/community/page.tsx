"use client";

import React, { useState } from "react";

export default function AdminCommunityPage() {
  const [answerText, setAnswerText] = useState("");
  const [loyaltyEmail, setLoyaltyEmail] = useState("");
  const [points, setPoints] = useState("");
  const [msg, setMsg] = useState("");

  const handleLoyaltyAdjust = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(`Adjusted ${points} loyalty points for ${loyaltyEmail}.`);
    setLoyaltyEmail("");
    setPoints("");
  };

  return (
    <div className="space-y-6">
      <h1 className="text-foreground text-2xl font-extrabold">Reviews, Q&A & Loyalty</h1>
      {msg && (
        <div className="rounded-xl bg-emerald-50 p-3 text-xs font-bold text-emerald-700">{msg}</div>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="border-border bg-surface-elevated rounded-2xl border p-5">
          <h2 className="text-base font-bold">Q&A Moderation</h2>
          <div className="mt-3 space-y-3 text-xs">
            <div className="border-border bg-surface rounded-xl border p-3">
              <p className="font-bold">Q: Does Nexora AeroBook 14 support Linux?</p>
              <div className="mt-2 flex gap-2">
                <input
                  type="text"
                  value={answerText}
                  onChange={(e) => setAnswerText(e.target.value)}
                  placeholder="Write official reply..."
                  className="border-border flex-1 rounded border bg-white px-2.5 py-1.5"
                />
                <button
                  type="button"
                  onClick={() => {
                    setMsg("Q&A reply published!");
                    setAnswerText("");
                  }}
                  className="bg-primary rounded px-3 py-1.5 font-bold text-white"
                >
                  Reply
                </button>
              </div>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleLoyaltyAdjust}
          className="border-border bg-surface-elevated space-y-3 rounded-2xl border p-5"
        >
          <h2 className="text-base font-bold">Loyalty Points Adjustment</h2>
          <input
            type="email"
            required
            placeholder="Customer Email"
            value={loyaltyEmail}
            onChange={(e) => setLoyaltyEmail(e.target.value)}
            className="border-border bg-surface w-full rounded-lg border px-3 py-2 text-xs"
          />
          <input
            type="number"
            required
            placeholder="Points (+ / -)"
            value={points}
            onChange={(e) => setPoints(e.target.value)}
            className="border-border bg-surface w-full rounded-lg border px-3 py-2 text-xs"
          />
          <button
            type="submit"
            className="bg-accent rounded-lg px-4 py-2 text-xs font-bold text-white"
          >
            Apply Adjustment
          </button>
        </form>
      </div>
    </div>
  );
}
