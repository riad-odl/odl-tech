import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";

const initSchema = z.object({
  orderNumber: z.string().min(1),
  amount: z.number().positive(),
  customerName: z.string().min(1),
  customerPhone: z.string().min(1),
  customerEmail: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = initSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid payment payload" }, { status: 400 });
    }

    const storeId = process.env.SSLCOMMERZ_STORE_ID;
    const storePass = process.env.SSLCOMMERZ_STORE_PASSWORD;
    const isLive = process.env.SSLCOMMERZ_IS_LIVE === "true";
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

    // Sandbox simulation fallback when credentials are placeholders
    if (!storeId || !storePass || storeId.startsWith("your-")) {
      return NextResponse.json({
        gatewayUrl: `${siteUrl}/checkout/success?order=${encodeURIComponent(parsed.data.orderNumber)}&total=${parsed.data.amount}&method=sslcommerz`,
        sandboxSimulated: true,
      });
    }

    const endpoint = isLive
      ? "https://securepay.sslcommerz.com/gwprocess/v4/api.php"
      : "https://sandbox.sslcommerz.com/gwprocess/v4/api.php";

    const formData = new URLSearchParams({
      store_id: storeId,
      store_passwd: storePass,
      total_amount: String(parsed.data.amount),
      currency: "BDT",
      tran_id: parsed.data.orderNumber,
      success_url: `${siteUrl}/api/payments/sslcommerz/ipn?status=success&order=${encodeURIComponent(parsed.data.orderNumber)}`,
      fail_url: `${siteUrl}/checkout?error=payment_failed`,
      cancel_url: `${siteUrl}/checkout?error=payment_cancelled`,
      ipn_url: `${siteUrl}/api/payments/sslcommerz/ipn`,
      cus_name: parsed.data.customerName,
      cus_email: parsed.data.customerEmail || "customer@odltech.test",
      cus_phone: parsed.data.customerPhone,
      cus_add1: "Dhaka, Bangladesh",
      cus_city: "Dhaka",
      cus_country: "Bangladesh",
      shipping_method: "NO",
      product_name: "ODL Tech Order",
      product_category: "Electronics",
      product_profile: "general",
    });

    const resp = await fetch(endpoint, { method: "POST", body: formData });
    const data = await resp.json();

    if (data?.status === "SUCCESS" && data?.GatewayPageURL) {
      const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
      if (url && key && !url.includes("your-project")) {
        const admin = createAdminClient();
        const { data: order } = await admin
          .from("orders")
          .select("id")
          .eq("order_number", parsed.data.orderNumber)
          .maybeSingle();
        if (order) {
          await admin.from("payments").insert({
            order_id: order.id,
            gateway: "sslcommerz",
            transaction_id: parsed.data.orderNumber,
            amount: parsed.data.amount,
            status: "pending",
          });
        }
      }
      return NextResponse.json({ gatewayUrl: data.GatewayPageURL });
    }

    return NextResponse.json({ error: "SSLCommerz initialization failed" }, { status: 502 });
  } catch {
    return NextResponse.json({ error: "Payment error" }, { status: 500 });
  }
}
