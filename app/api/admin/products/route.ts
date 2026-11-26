import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth/admin-guard";
import { createAdminClient } from "@/lib/supabase/admin";
import { getAllCatalogProducts } from "@/server/queries/catalog";

const productSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(2),
  slug: z.string().min(2),
  sku: z.string().min(2),
  category_id: z.string().uuid().optional(),
  brand_id: z.string().uuid().optional(),
  regular_price: z.number().nonnegative(),
  price: z.number().nonnegative(),
  status: z.enum(["in_stock", "out_of_stock", "upcoming"]),
  warranty: z.string().default("1 Year"),
});

export async function GET(req: NextRequest) {
  const session = await getAdminSession();
  if (!session.authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  const format = req.nextUrl.searchParams.get("format");
  const products = await getAllCatalogProducts();

  if (format === "csv") {
    const header = "name,slug,sku,category,brand,regular_price,price,status,warranty\n";
    const rows = products
      .map(
        (p) =>
          `"${p.name.replace(/"/g, '""')}","${p.slug}","${p.sku}","${p.category_slug}","${p.brand_name}",${p.regular_price},${p.price},"${p.status}","${p.warranty}"`
      )
      .join("\n");
    return new NextResponse(header + rows, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="odltech-products.csv"',
      },
    });
  }

  return NextResponse.json({ products });
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session.authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  try {
    const body = await req.json();
    if (Array.isArray(body.csvRows)) {
      // Bulk CSV import
      const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
      if (url && key && !url.includes("your-project")) {
        const admin = createAdminClient();
        const [{ data: cats }, { data: brands }] = await Promise.all([
          admin.from("categories").select("id, slug"),
          admin.from("brands").select("id, name"),
        ]);
        const defaultCat = cats?.[0]?.id;
        const defaultBrand = brands?.[0]?.id;
        if (defaultCat && defaultBrand) {
          for (const row of body.csvRows) {
            if (!row.name || !row.slug || !row.sku) continue;
            await admin.from("products").upsert(
              {
                name: String(row.name),
                slug: String(row.slug),
                sku: String(row.sku),
                category_id: cats?.find((c) => c.slug === row.category)?.id ?? defaultCat,
                brand_id: brands?.find((b) => b.name === row.brand)?.id ?? defaultBrand,
                regular_price: Number(row.regular_price ?? 0),
                price: Number(row.price ?? 0),
                status: ["in_stock", "out_of_stock", "upcoming"].includes(row.status)
                  ? row.status
                  : "in_stock",
                warranty: String(row.warranty ?? "1 Year"),
              },
              { onConflict: "slug" }
            );
          }
        }
      }
      return NextResponse.json({ ok: true, imported: body.csvRows.length });
    }

    const parsed = productSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid product" },
        { status: 400 }
      );
    }

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (url && key && !url.includes("your-project")) {
      const admin = createAdminClient();
      const { data: cat } = await admin.from("categories").select("id").limit(1).single();
      const { data: brand } = await admin.from("brands").select("id").limit(1).single();
      await admin.from("products").upsert(
        {
          name: parsed.data.name,
          slug: parsed.data.slug,
          sku: parsed.data.sku,
          category_id: parsed.data.category_id ?? cat?.id ?? "",
          brand_id: parsed.data.brand_id ?? brand?.id ?? "",
          regular_price: parsed.data.regular_price,
          price: parsed.data.price,
          status: parsed.data.status,
          warranty: parsed.data.warranty,
        },
        { onConflict: "slug" }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Failed to save product" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const session = await getAdminSession();
  if (!session.authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }
  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (url && key && !url.includes("your-project") && !id.startsWith("seed-")) {
    const admin = createAdminClient();
    await admin.from("products").delete().eq("id", id);
  }
  return NextResponse.json({ ok: true });
}
