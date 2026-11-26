"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ZoomIn } from "lucide-react";

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  return (
    <div className="space-y-3">
      <div
        onClick={() => setZoomed((z) => !z)}
        className="group border-border bg-muted relative aspect-square cursor-zoom-in overflow-hidden rounded-2xl border"
      >
        <Image
          src={images[activeIdx] ?? images[0]}
          alt={name}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className={`object-cover transition-transform duration-300 ${
            zoomed ? "scale-150" : "group-hover:scale-105"
          }`}
        />
        <span className="absolute right-3 bottom-3 flex items-center gap-1 rounded-full bg-black/50 px-2.5 py-1 text-[11px] font-medium text-white">
          <ZoomIn className="h-3.5 w-3.5" />
          {zoomed ? "Click to reset" : "Click to zoom"}
        </span>
      </div>

      {images.length > 1 && (
        <div className="flex gap-2.5 overflow-x-auto">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => {
                setActiveIdx(i);
                setZoomed(false);
              }}
              className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                i === activeIdx ? "border-primary" : "border-border opacity-70 hover:opacity-100"
              }`}
            >
              <Image src={src} alt={`${name} thumbnail ${i + 1}`} fill className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
