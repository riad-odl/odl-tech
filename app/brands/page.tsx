import type { Metadata } from "next";
import Link from "next/link";
import { SEED_BRANDS } from "@/scripts/seed/data/catalog";

export const metadata: Metadata = {
  title: "Brands",
  description: "Explore official tech brands available at ODL Tech Bangladesh.",
};

export default function BrandsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-foreground text-2xl font-extrabold">All Brands</h1>
      <p className="text-muted-foreground mt-1 text-sm">
        Genuine laptops, components, monitors, and accessories from trusted brands.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {SEED_BRANDS.map((b) => (
          <Link
            key={b.slug}
            href={`/products?brand=${b.slug}`}
            className="border-border bg-surface-elevated hover:border-primary flex flex-col justify-between rounded-2xl border p-5 transition hover:shadow-md"
          >
            <div>
              <span className="text-primary text-lg font-extrabold">{b.name}</span>
              <p className="text-muted-foreground mt-2 text-xs leading-relaxed">
                {b.description_en}
              </p>
            </div>
            <span className="text-accent mt-4 text-xs font-bold">View Products →</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
