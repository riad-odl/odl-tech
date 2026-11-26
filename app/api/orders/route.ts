import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { calculateCouponDiscount, calculateOrderTotals } from "@/lib/pricing";
import { sendOrderConfirmationEmail } from "@/lib/email";

const orderItemSchema = z.object({
  productId: z.string().min(1),
  variantId: z.string().optional(),
  variantTitle: z.string().optional(),
  name: z.string().min(1),
  sku: z.string().min(1),
  price: z.number().nonnegative(),
  quantity: z.number().int().positive(),
});

const orderSchema = z.object({
  customerName: z.string().min(2, "Full name is required"),
  customerPhone: z.string().min(10, "Valid Bangladeshi phone number is required"),
  customerEmail: z.string().email().optional().or(z.literal("")),
  deliveryMethod: z.enum(["home_delivery", "store_pickup"]),
  pickupStoreId: z.string().optional(),
  division: z.string().optional(),
  district: z.string().optional(),
  upazila: z.string().optional(),
  shippingAddress: z.string().min(5, "Shipping address is required"),
  orderNotes: z.string().optional(),
  paymentMethod: z.enum(["cod", "sslcommerz", "bkash"]),
  couponCode: z.string().optional(),
  loyaltyPointsToRedeem: z.number().int().nonnegative().optional(),
  items: z.array(orderItemSchema).min(1, "Cart cannot be empty"),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = orderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid checkout data" },
        { status: 400 }
      );
    }

    const input = parsed.data;
    const subtotal = input.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const isDhaka = (input.district ?? "").toLowerCase() === "dhaka";

    let couponDiscount = 0;
    let couponId: string | null = null;
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    const hasDb = Boolean(url && serviceKey && !url.includes("your-project"));

    if (input.couponCode) {
      const code = input.couponCode.trim().toUpperCase();
      if (hasDb) {
        const admin = createAdminClient();
        const { data: c } = await admin
          .from("coupons")
          .select("*")
          .eq("code", code)
          .eq("is_active", true)
          .maybeSingle();
        if (c) {
          couponId = c.id;
          couponDiscount = calculateCouponDiscount(subtotal, {
            discount_type: c.discount_type,
            discount_value: Number(c.discount_value),
            min_order_amount: Number(c.min_order_amount),
            max_discount_amount: c.max_discount_amount ? Number(c.max_discount_amount) : null,
          });
        }
      } else if (code === "ODL500" && subtotal >= 10000) {
        couponDiscount = 500;
      } else if (code === "TECH10" && subtotal >= 15000) {
        couponDiscount = Math.min(Math.round(subtotal * 0.1), 2000);
      } else if (code === "PCBUILD1000" && subtotal >= 50000) {
        couponDiscount = 1000;
      }
    }

    const totals = calculateOrderTotals({
      subtotal,
      deliveryMethod: input.deliveryMethod,
      isDhaka,
      couponDiscount,
      loyaltyPointsToRedeem: input.loyaltyPointsToRedeem ?? 0,
    });

    const orderNumber = `ODL-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`;

    if (hasDb) {
      const supabaseServer = await createClient();
      const {
        data: { user },
      } = await supabaseServer.auth.getUser();
      const admin = createAdminClient();

      const { data: orderRow, error: orderErr } = await admin
        .from("orders")
        .insert({
          order_number: orderNumber,
          user_id: user?.id ?? null,
          customer_name: input.customerName,
          customer_phone: input.customerPhone,
          customer_email: input.customerEmail || null,
          delivery_method: input.deliveryMethod,
          pickup_store_id:
            input.deliveryMethod === "store_pickup" &&
            input.pickupStoreId &&
            !input.pickupStoreId.startsWith("store-")
              ? input.pickupStoreId
              : null,
          division_name: input.division ?? null,
          district_name: input.district ?? null,
          upazila_name: input.upazila ?? null,
          shipping_address: input.shippingAddress,
          order_notes: input.orderNotes ?? null,
          payment_method: input.paymentMethod,
          payment_status: "unpaid",
          status: "pending",
          subtotal: totals.subtotal,
          delivery_fee: totals.deliveryFee,
          discount_amount: totals.couponDiscount,
          loyalty_points_used: input.loyaltyPointsToRedeem ?? 0,
          loyalty_discount: totals.loyaltyDiscount,
          coupon_id: couponId,
          coupon_code: input.couponCode?.toUpperCase() || null,
          total: totals.total,
        })
        .select("id, order_number")
        .single();

      if (orderErr || !orderRow) {
        throw orderErr;
      }

      const itemRows = input.items.map((item) => ({
        order_id: orderRow.id,
        product_id: item.productId.startsWith("seed-") ? null : item.productId,
        variant_id: item.variantId && !item.variantId.startsWith("var-") ? item.variantId : null,
        product_name: item.name,
        variant_title: item.variantTitle ?? null,
        sku: item.sku,
        unit_price: item.price,
        quantity: item.quantity,
        line_total: item.price * item.quantity,
      }));

      await admin.from("order_items").insert(itemRows);
      await admin.from("order_status_history").insert({
        order_id: orderRow.id,
        status: "pending",
        note: `Order placed via ${input.paymentMethod.toUpperCase()}`,
      });
    }

    if (input.customerEmail) {
      await sendOrderConfirmationEmail({
        to: input.customerEmail,
        orderNumber,
        customerName: input.customerName,
        total: totals.total,
        paymentMethod: input.paymentMethod,
        items: input.items.map((i) => ({ name: i.name, quantity: i.quantity, price: i.price })),
      }).catch(() => {});
    }

    return NextResponse.json({
      ok: true,
      orderNumber,
      paymentMethod: input.paymentMethod,
      total: totals.total,
    });
  } catch (err) {
    console.error("Order creation error:", err);
    return NextResponse.json(
      { error: "Could not place order. Please try again." },
      { status: 500 }
    );
  }
}
