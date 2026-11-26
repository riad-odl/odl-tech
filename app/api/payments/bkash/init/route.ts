import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  orderNumber: z.string().min(1),
  amount: z.number().positive(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid bKash payload" }, { status: 400 });
    }

    const appKey = process.env.BKASH_APP_KEY;
    const appSecret = process.env.BKASH_APP_SECRET;
    const username = process.env.BKASH_USERNAME;
    const password = process.env.BKASH_PASSWORD;
    const baseUrl = process.env.BKASH_BASE_URL || "https://tokenized.sandbox.bka.sh/v1.2.0-beta";
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

    if (!appKey || !appSecret || !username || !password || appKey.startsWith("your-")) {
      return NextResponse.json({
        gatewayUrl: `${siteUrl}/checkout/success?order=${encodeURIComponent(parsed.data.orderNumber)}&total=${parsed.data.amount}&method=bkash`,
        sandboxSimulated: true,
      });
    }

    const tokenRes = await fetch(`${baseUrl}/tokenized/checkout/token/grant`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        username,
        password,
      },
      body: JSON.stringify({ app_key: appKey, app_secret: appSecret }),
    });
    const tokenData = await tokenRes.json();
    if (!tokenData?.id_token) {
      return NextResponse.json({ error: "bKash token grant failed" }, { status: 502 });
    }

    const createRes = await fetch(`${baseUrl}/tokenized/checkout/create`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: tokenData.id_token,
        "X-APP-Key": appKey,
      },
      body: JSON.stringify({
        mode: "0011",
        payerReference: parsed.data.orderNumber,
        callbackURL: `${siteUrl}/api/payments/bkash/callback?order=${encodeURIComponent(parsed.data.orderNumber)}`,
        amount: String(parsed.data.amount),
        currency: "BDT",
        intent: "sale",
        merchantInvoiceNumber: parsed.data.orderNumber,
      }),
    });
    const createData = await createRes.json();
    if (createData?.bkashURL) {
      return NextResponse.json({ gatewayUrl: createData.bkashURL });
    }

    return NextResponse.json({ error: "bKash payment creation failed" }, { status: 502 });
  } catch {
    return NextResponse.json({ error: "bKash init error" }, { status: 500 });
  }
}
