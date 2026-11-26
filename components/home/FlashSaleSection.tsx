"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { Flame } from "lucide-react";
import type { ProductCardData } from "@/server/queries/catalog";
import { ProductCard } from "@/components/product/ProductCard";
import { toBanglaDigits } from "@/lib/utils";

export function FlashSaleSection({
  endsAt,
  products,
}: {
  endsAt: string;
  products: ProductCardData[];
}) {
  const t = useTranslations("home");
  const locale = useLocale() === "bn" ? "bn" : "en";
  const [remaining, setRemaining] = useState({ d: 0, h: 0, m: 0, s: 0 });

  useEffect(() => {
    const target = new Date(endsAt).getTime();
    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      setRemaining({
        d: Math.floor(diff / (1000 * 60 * 60 * 24)),
        h: Math.floor((diff / (1000 * 60 * 60)) % 24),
        m: Math.floor((diff / (1000 * 60)) % 60),
        s: Math.floor((diff / 1000) % 60),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [endsAt]);

  const fmt = (n: number) => {
    const padded = String(n).padStart(2, "0");
    return locale === "bn" ? toBanglaDigits(padded) : padded;
  };

  if (products.length === 0) return null;

  return (
    <section className="border-accent/30 to-surface-elevated rounded-2xl border bg-gradient-to-br from-orange-50/80 p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="bg-accent flex h-9 w-9 items-center justify-center rounded-lg text-white">
            <Flame className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-foreground text-xl font-extrabold">{t("flashSale")}</h2>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-bold">
          <span className="text-muted-foreground">{t("endsIn")}:</span>
          {[
            { label: "D", val: fmt(remaining.d) },
            { label: "H", val: fmt(remaining.h) },
            { label: "M", val: fmt(remaining.m) },
            { label: "S", val: fmt(remaining.s) },
          ].map((unit) => (
            <span
              key={unit.label}
              className="bg-secondary rounded-md px-2.5 py-1.5 font-mono text-white"
            >
              {unit.val}
              {unit.label}
            </span>
          ))}
          <Link href="/offers" className="text-primary ml-2 hover:underline">
            {t("viewAll")} →
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
