import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth/admin-guard";
import { createAdminClient } from "@/lib/supabase/admin";

const updateSchema = z.object({
  id: z.string().min(1),
  status: z.enum([
    "pending",
    "confirmed",
    "processing",
    "shipped",
    "delivered",
    "cancelled",
    "returned",
  ]),
  payment_status: z.enum(["unpaid", "pending", "paid", "failed", "refunded"]).optional(),
  internal_notes: z.string().optional(),
});

export async function GET() {
  const session = await getAdminSession();
  if (!session.authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key || url.includes("your-project")) {
    return NextResponse.json({
      orders: [
        {
          id: "demo-1",
          order_number: "ODL-100201",
          customer_name: "Tanvir Ahmed",
          customer_phone: "01711000111",
          status: "confirmed",
          payment_status: "unpaid",
          payment_method: "cod",
          total: 72960,
          created_at: new Date().toISOString(),
        },
        {
          id: "demo-2",
          order_number: "ODL-100202",
          customer_name: "Nusrat Jahan",
          customer_phone: "01811000222",
          status: "delivered",
          payment_status: "paid",
          payment_method: "bkash",
          total: 13400,
          created_at: new Date().toISOString(),
        },
      ],
    });
  }

  const admin = createAdminClient();
  const { data } = await admin
    .from("orders")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(100);

  return NextResponse.json({ orders: data ?? [] });
}

export async function PATCH(req: NextRequest) {
  const session = await getAdminSession();
  if (!session.authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  const body = await req.json();
  const parsed = updateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid order update" }, { status: 400 });
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (url && key && !url.includes("your-project") && !parsed.data.id.startsWith("demo-")) {
    const admin = createAdminClient();
    await admin
      .from("orders")
      .update({
        status: parsed.data.status,
        ...(parsed.data.payment_status ? { payment_status: parsed.data.payment_status } : {}),
        ...(parsed.data.internal_notes !== undefined
          ? { internal_notes: parsed.data.internal_notes }
          : {}),
      })
      .eq("id", parsed.data.id);

    await admin.from("order_status_history").insert({
      order_id: parsed.data.id,
      status: parsed.data.status,
      note: `Updated by ${session.email ?? "admin"}`,
      changed_by: session.userId !== "demo-admin" ? session.userId : null,
    });
  }

  return NextResponse.json({ ok: true });
}
