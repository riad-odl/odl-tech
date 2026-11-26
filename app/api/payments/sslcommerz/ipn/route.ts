import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(req: NextRequest) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  try {
    const formData = await req.formData();
    const tranId = String(formData.get("tran_id") ?? "");
    const valId = String(formData.get("val_id") ?? "");
    const status = String(formData.get("status") ?? "");

    if (!tranId) {
      return NextResponse.redirect(`${siteUrl}/checkout?error=invalid_ipn`);
    }

    const storeId = process.env.SSLCOMMERZ_STORE_ID;
    const storePass = process.env.SSLCOMMERZ_STORE_PASSWORD;
    const isLive = process.env.SSLCOMMERZ_IS_LIVE === "true";

    let verified = false;
    if (storeId && storePass && valId) {
      const valUrl = isLive
        ? `https://securepay.sslcommerz.com/validator/api/validationserverAPI.php?val_id=${encodeURIComponent(valId)}&store_id=${encodeURIComponent(storeId)}&store_passwd=${encodeURIComponent(storePass)}&format=json`
        : `https://sandbox.sslcommerz.com/validator/api/validationserverAPI.php?val_id=${encodeURIComponent(valId)}&store_id=${encodeURIComponent(storeId)}&store_passwd=${encodeURIComponent(storePass)}&format=json`;
      const res = await fetch(valUrl);
      const data = await res.json();
      verified = data?.status === "VALID" || data?.status === "VALIDATED";
    }

    if (verified && (status === "VALID" || status === "VALIDATED")) {
      const admin = createAdminClient();
      await admin
        .from("orders")
        .update({ payment_status: "paid", status: "confirmed" })
        .eq("order_number", tranId);
      await admin
        .from("payments")
        .update({ status: "paid", val_id: valId })
        .eq("transaction_id", tranId);

      return NextResponse.redirect(
        `${siteUrl}/checkout/success?order=${encodeURIComponent(tranId)}&method=sslcommerz`
      );
    }

    return NextResponse.redirect(`${siteUrl}/checkout?error=payment_verification_failed`);
  } catch {
    return NextResponse.redirect(`${siteUrl}/checkout?error=ipn_error`);
  }
}
