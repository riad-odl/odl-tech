import type { Metadata } from "next";
import { Tag } from "lucide-react";
import { getHomePageData } from "@/server/queries/catalog";
import { ProductCard } from "@/components/product/ProductCard";

export const metadata: Metadata = {
  title: "Offers & Flash Deals",
  description: "Active flash deals and coupon codes at ODL Tech Bangladesh.",
};

export default async function OffersPage() {
  const home = await getHomePageData();

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8">
      <div>
        <h1 className="text-foreground text-2xl font-extrabold">Offers & Campaigns</h1>
        <p className="text-muted-foreground mt-1 text-sm">
          Use active coupon codes at cart or checkout for instant BDT savings.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { code: "ODL500", desc: "৳500 off on orders above ৳10,000" },
          { code: "TECH10", desc: "10% off up to ৳2,000 on orders above ৳15,000" },
          { code: "PCBUILD1000", desc: "৳1,000 off on custom PC builds above ৳50,000" },
        ].map((c) => (
          <div
            key={c.code}
            className="border-accent flex items-start gap-3 rounded-2xl border border-dashed bg-orange-50/60 p-5"
          >
            <Tag className="text-accent h-5 w-5 shrink-0" />
            <div>
              <p className="text-foreground font-mono text-base font-extrabold">{c.code}</p>
              <p className="text-muted-foreground mt-1 text-xs">{c.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <section>
        <h2 className="text-foreground mb-4 text-xl font-extrabold">Flash Sale Deals</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {home.flashSaleProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
