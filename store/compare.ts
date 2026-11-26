"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CompareItem {
  id: string;
  slug: string;
  name: string;
  price: number;
  regularPrice: number;
  imageUrl: string;
  categoryName: string;
  brandName: string;
  specs: Record<string, string>;
}

interface CompareStore {
  items: CompareItem[];
  addItem: (item: CompareItem) => { ok: boolean; reason?: string };
  removeItem: (id: string) => void;
  clear: () => void;
}

export const useCompareStore = create<CompareStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) => {
        const current = get().items;
        if (current.some((i) => i.id === item.id)) {
          return { ok: true };
        }
        if (current.length >= 4) {
          return { ok: false, reason: "You can compare up to 4 products at once." };
        }
        set({ items: [...current, item] });
        return { ok: true };
      },
      removeItem: (id) => set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
      clear: () => set({ items: [] }),
    }),
    { name: "odl-tech-compare" }
  )
);
