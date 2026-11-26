"use client";

import React from "react";
import { SEED_BLOG_POSTS, SEED_PAGES, SEED_STORES } from "@/scripts/seed/data/settings-and-cms";

export default function AdminCmsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-foreground text-2xl font-extrabold">Blog, Static Pages & Showrooms</h1>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="border-border bg-surface-elevated rounded-2xl border p-5">
          <h2 className="text-base font-bold">Blog Posts ({SEED_BLOG_POSTS.length})</h2>
          <ul className="divide-border mt-3 divide-y text-xs">
            {SEED_BLOG_POSTS.map((p) => (
              <li key={p.slug} className="py-2 font-medium">
                {p.title_en}
              </li>
            ))}
          </ul>
        </div>

        <div className="border-border bg-surface-elevated rounded-2xl border p-5">
          <h2 className="text-base font-bold">Static Pages ({SEED_PAGES.length})</h2>
          <ul className="divide-border mt-3 divide-y text-xs">
            {SEED_PAGES.map((p) => (
              <li key={p.slug} className="flex justify-between py-2">
                <span className="font-medium">{p.title_en}</span>
                <span className="text-muted-foreground font-mono">/{p.slug}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-border bg-surface-elevated rounded-2xl border p-5">
          <h2 className="text-base font-bold">Showrooms ({SEED_STORES.length})</h2>
          <ul className="divide-border mt-3 divide-y text-xs">
            {SEED_STORES.map((s) => (
              <li key={s.slug} className="py-2">
                <p className="font-semibold">{s.name_en}</p>
                <p className="text-muted-foreground">{s.phone}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
