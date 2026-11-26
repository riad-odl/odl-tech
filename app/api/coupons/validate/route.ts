import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";
import { calculateCouponDiscount } from "@/lib/pricing";

const schema = z.object({
  code: z.string().min(1),
  subtotal: z.number().nonnegative(),
});

interface CouponRecord {
  code: string;
  description_en: string;
  discount_type: "fixed" | "percentage";
  discount_value: number;
  min_order_amount: number;
  max_discount_amount: number | null;
}

const FALLBACK_COUPONS: CouponRecord[] = [
  {
    code: "ODL500",
    description_en: "৳500 off on orders above ৳10,000",
    discount_type: "fixed" as const,
    discount_value: 500,
    min_order_amount: 10000,
    max_discount_amount: null,
  },
  {
    code: "TECH10",
    description_en: "10% off up to ৳2,000 on orders above ৳15,000",
    discount_type: "percentage" as const,
    discount_value: 10,
    min_order_amount: 15000,
    max_discount_amount: 2000,
  },
  {
    code: "PCBUILD1000",
    description_en: "৳1,000 off on custom PC builds above ৳50,000",
    discount_type: "fixed" as const,
    discount_value: 1000,
    min_order_amount: 50000,
    max_discount_amount: null,
  },
];

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid coupon request" }, { status: 400 });
    }

    const code = parsed.data.code.trim().toUpperCase();
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

    let coupon: CouponRecord | null = null;

    if (url && key && !url.includes("your-project")) {
      const supabase = createAdminClient();
      const { data } = await supabase
        .from("coupons")
        .select("*")
        .eq("code", code)
        .eq("is_active", true)
        .maybeSingle();

      if (data) {
        coupon = {
          code: data.code,
          description_en: data.description_en ?? "",
          discount_type: data.discount_type,
          discount_value: Number(data.discount_value),
          min_order_amount: Number(data.min_order_amount),
          max_discount_amount: data.max_discount_amount ? Number(data.max_discount_amount) : null,
        };
      }
    } else {
      coupon = FALLBACK_COUPONS.find((c) => c.code === code) ?? null;
    }

    if (!coupon) {
      return NextResponse.json({ error: "Coupon code not found or expired." }, { status: 404 });
    }

    if (parsed.data.subtotal < coupon.min_order_amount) {
      return NextResponse.json(
        { error: `Minimum order amount of ৳${coupon.min_order_amount} required.` },
        { status: 400 }
      );
    }

    const discount = calculateCouponDiscount(parsed.data.subtotal, coupon);

    return NextResponse.json({
      code: coupon.code,
      discount,
      description: coupon.description_en,
    });
  } catch {
    return NextResponse.json({ error: "Coupon validation failed" }, { status: 500 });
  }
}
