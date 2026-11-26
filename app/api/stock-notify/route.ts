import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";

const schema = z.object({
  productId: z.string().min(1),
  email: z.string().email("Please enter a valid email address."),
  phone: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid input" },
        { status: 400 }
      );
    }

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (url && key && !url.includes("your-project") && !parsed.data.productId.startsWith("seed-")) {
      const supabase = createAdminClient();
      await supabase.from("stock_notifications").upsert(
        {
          product_id: parsed.data.productId,
          email: parsed.data.email,
          phone: parsed.data.phone ?? null,
        },
        { onConflict: "product_id,email" }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Failed to register notification" }, { status: 500 });
  }
}
