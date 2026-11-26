"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLocale } from "next-intl";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { BannerData } from "@/server/queries/catalog";

export function HeroSlider({ banners }: { banners: BannerData[] }) {
  const locale = useLocale() === "bn" ? "bn" : "en";
  const heroBanners = banners.filter((b) => b.placement === "hero");
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (heroBanners.length <= 1) return;
    const timer = setInterval(() => {
      setIdx((prev) => (prev + 1) % heroBanners.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [heroBanners.length]);

  if (heroBanners.length === 0) return null;
  const active = heroBanners[idx];

  return (
    <section className="bg-secondary relative overflow-hidden rounded-2xl shadow-md">
      <div className="relative h-[320px] w-full sm:h-[400px] lg:h-[440px]">
        <Image
          src={active.image_url}
          alt={locale === "bn" ? active.title_bn : active.title_en}
          fill
          priority
          sizes="(max-width: 1280px) 100vw, 1280px"
          className="object-cover opacity-45"
        />
        <div className="from-secondary/95 via-secondary/75 absolute inset-0 bg-gradient-to-r to-transparent" />

        <div className="relative z-10 flex h-full max-w-2xl flex-col justify-center px-6 sm:px-12">
          <span className="bg-accent/20 text-accent inline-block w-fit rounded-full px-3 py-1 text-xs font-semibold">
            {locale === "bn" ? "ওডিএল টেক এক্সক্লুসিভ" : "ODL Tech Exclusive"}
          </span>
          <h1 className="mt-3 text-2xl leading-tight font-extrabold text-white sm:text-4xl lg:text-5xl">
            {locale === "bn" ? active.title_bn : active.title_en}
          </h1>
          {(active.subtitle_en || active.subtitle_bn) && (
            <p className="mt-3 text-sm text-slate-200 sm:text-base">
              {locale === "bn" ? active.subtitle_bn : active.subtitle_en}
            </p>
          )}
          {active.cta_url && (
            <div className="mt-6">
              <Link
                href={active.cta_url}
                className="bg-accent hover:bg-accent/90 inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-bold text-white shadow-lg transition"
              >
                <span>{locale === "bn" ? active.cta_text_bn : active.cta_text_en}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}
        </div>

        {heroBanners.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() => setIdx((idx - 1 + heroBanners.length) % heroBanners.length)}
              className="absolute top-1/2 left-3 z-20 -translate-y-1/2 rounded-full bg-black/40 p-2 text-white hover:bg-black/60"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              onClick={() => setIdx((idx + 1) % heroBanners.length)}
              className="absolute top-1/2 right-3 z-20 -translate-y-1/2 rounded-full bg-black/40 p-2 text-white hover:bg-black/60"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>
    </section>
  );
}
