import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET(req: NextRequest) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const paymentID = req.nextUrl.searchParams.get("paymentID");
  const status = req.nextUrl.searchParams.get("status");
  const orderNumber = req.nextUrl.searchParams.get("order");

  if (status !== "success" || !paymentID || !orderNumber) {
    return NextResponse.redirect(`${siteUrl}/checkout?error=bkash_cancelled`);
  }

  try {
    const admin = createAdminClient();
    await admin
      .from("orders")
      .update({ payment_status: "paid", status: "confirmed" })
      .eq("order_number", orderNumber);

    return NextResponse.redirect(
      `${siteUrl}/checkout/success?order=${encodeURIComponent(orderNumber)}&method=bkash`
    );
  } catch {
    return NextResponse.redirect(`${siteUrl}/checkout?error=bkash_error`);
  }
}
