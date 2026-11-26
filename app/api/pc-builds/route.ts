import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

const schema = z.object({
  name: z.string().min(1).max(120),
  totalPrice: z.number().nonnegative(),
  estimatedWattage: z.number().nonnegative(),
  items: z.array(
    z.object({
      slot: z.string(),
      productId: z.string(),
    })
  ),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid build payload" }, { status: 400 });
    }

    const shareCode = `RIG-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (url && key && !url.includes("your-project")) {
      const supabaseServer = await createClient();
      const {
        data: { user },
      } = await supabaseServer.auth.getUser();
      const admin = createAdminClient();

      const { data: buildRow, error } = await admin
        .from("pc_builds")
        .insert({
          user_id: user?.id ?? null,
          share_code: shareCode,
          name: parsed.data.name,
          total_price: parsed.data.totalPrice,
          estimated_wattage: parsed.data.estimatedWattage,
          is_public: true,
        })
        .select("id, share_code")
        .single();

      if (!error && buildRow) {
        const dbItems = parsed.data.items
          .filter((i) => !i.productId.startsWith("seed-"))
          .map((i) => ({
            build_id: buildRow.id,
            slot: i.slot,
            product_id: i.productId,
            quantity: 1,
          }));
        if (dbItems.length > 0) {
          await admin.from("pc_build_items").insert(dbItems);
        }
      }
    }

    return NextResponse.json({ ok: true, shareCode });
  } catch {
    return NextResponse.json({ error: "Could not save build" }, { status: 500 });
  }
}
