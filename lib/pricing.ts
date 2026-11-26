export interface CouponInput {
  discount_type: "percentage" | "fixed";
  discount_value: number;
  min_order_amount: number;
  max_discount_amount?: number | null;
}

export function calculateCouponDiscount(subtotal: number, coupon: CouponInput): number {
  if (subtotal < coupon.min_order_amount) return 0;

  let discount =
    coupon.discount_type === "percentage"
      ? (subtotal * coupon.discount_value) / 100
      : coupon.discount_value;

  if (coupon.max_discount_amount && discount > coupon.max_discount_amount) {
    discount = coupon.max_discount_amount;
  }

  return Math.min(Math.round(discount), subtotal);
}

export interface OrderTotalInput {
  subtotal: number;
  deliveryMethod: "home_delivery" | "store_pickup";
  isDhaka: boolean;
  dhakaFee?: number;
  outsideDhakaFee?: number;
  freeDeliveryThreshold?: number;
  couponDiscount?: number;
  loyaltyPointsToRedeem?: number;
  pointValueBdt?: number;
}

export function calculateOrderTotals(input: OrderTotalInput) {
  const dhakaFee = input.dhakaFee ?? 60;
  const outsideFee = input.outsideDhakaFee ?? 130;
  const freeThreshold = input.freeDeliveryThreshold ?? 50000;
  const pointValue = input.pointValueBdt ?? 1;

  let deliveryFee = 0;
  if (input.deliveryMethod === "home_delivery" && input.subtotal < freeThreshold) {
    deliveryFee = input.isDhaka ? dhakaFee : outsideFee;
  }

  const couponDiscount = Math.min(input.couponDiscount ?? 0, input.subtotal);
  const afterCoupon = Math.max(0, input.subtotal - couponDiscount);

  const requestedLoyaltyBdt = (input.loyaltyPointsToRedeem ?? 0) * pointValue;
  const loyaltyDiscount = Math.min(requestedLoyaltyBdt, afterCoupon);

  const total = Math.max(0, afterCoupon - loyaltyDiscount + deliveryFee);

  return {
    subtotal: input.subtotal,
    deliveryFee,
    couponDiscount,
    loyaltyDiscount,
    total,
  };
}

export function calculateEmiMonthly(amount: number, months: 3 | 6 | 9 | 12): number {
  if (amount <= 0) return 0;
  return Math.ceil(amount / months);
}
