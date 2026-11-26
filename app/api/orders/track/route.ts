import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET(req: NextRequest) {
  const orderNumber = (req.nextUrl.searchParams.get("order") ?? "").trim().toUpperCase();
  const phone = (req.nextUrl.searchParams.get("phone") ?? "").trim();

  if (!orderNumber || !phone) {
    return NextResponse.json(
      { error: "Please provide both Order Number and Phone Number." },
      { status: 400 }
    );
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key || url.includes("your-project")) {
    return NextResponse.json({
      order: {
        order_number: orderNumber,
        customer_name: "Demo Customer",
        status: "confirmed",
        payment_status: "unpaid",
        payment_method: "cod",
        delivery_method: "home_delivery",
        total: 72960,
        created_at: new Date().toISOString(),
        history: [
          { status: "pending", note: "Order placed", created_at: new Date().toISOString() },
          {
            status: "confirmed",
            note: "Confirmed by ODL Tech Dhaka Hub",
            created_at: new Date().toISOString(),
          },
        ],
      },
    });
  }

  const admin = createAdminClient();
  const { data: order } = await admin
    .from("orders")
    .select("*")
    .eq("order_number", orderNumber)
    .eq("customer_phone", phone)
    .maybeSingle();

  if (!order) {
    return NextResponse.json(
      { error: "No matching order found for this Order Number and Phone." },
      { status: 404 }
    );
  }

  const { data: history } = await admin
    .from("order_status_history")
    .select("status, note, created_at")
    .eq("order_id", order.id)
    .order("created_at", { ascending: true });

  return NextResponse.json({ order: { ...order, history: history ?? [] } });
}
