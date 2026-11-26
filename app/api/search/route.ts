import { NextRequest, NextResponse } from "next/server";
import { getAllCatalogProducts } from "@/server/queries/catalog";

export async function GET(request: NextRequest) {
  const q = (request.nextUrl.searchParams.get("q") ?? "").trim().toLowerCase();
  if (q.length < 2) {
    return NextResponse.json({ results: [] });
  }

  const products = await getAllCatalogProducts();
  const terms = q.split(/\s+/).filter(Boolean);

  const matched = products
    .filter((p) => {
      const hay = `${p.name} ${p.sku} ${p.brand_name} ${p.category_name_en}`.toLowerCase();
      return terms.every((t) => hay.includes(t));
    })
    .slice(0, 8)
    .map((p) => ({
      id: p.id,
      slug: p.slug,
      name: p.name,
      category: p.category_name_en,
      price: p.price,
      regular_price: p.regular_price,
      image_url: p.image_url,
      status: p.status,
    }));

  return NextResponse.json({ results: matched });
}
