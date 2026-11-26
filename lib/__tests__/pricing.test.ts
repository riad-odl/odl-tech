import { describe, it, expect } from "vitest";
import { calculateCouponDiscount, calculateOrderTotals, calculateEmiMonthly } from "../pricing";
import { formatBDT, calculateDiscountPercent } from "../utils";

describe("BDT formatting and discount helpers", () => {
  it("formats BDT in English and Bangla digits", () => {
    expect(formatBDT(72900, "en")).toBe("৳72,900");
    expect(formatBDT(72900, "bn")).toBe("৳৭২,৯০০");
  });

  it("calculates discount percentage safely", () => {
    expect(calculateDiscountPercent(78500, 72900)).toBe(7);
    expect(calculateDiscountPercent(50000, 50000)).toBe(0);
  });
});

describe("Coupon & Order Total calculations", () => {
  it("applies fixed and percentage coupons with caps", () => {
    expect(
      calculateCouponDiscount(20000, {
        discount_type: "fixed",
        discount_value: 500,
        min_order_amount: 10000,
      })
    ).toBe(500);

    expect(
      calculateCouponDiscount(30000, {
        discount_type: "percentage",
        discount_value: 10,
        min_order_amount: 15000,
        max_discount_amount: 2000,
      })
    ).toBe(2000);

    expect(
      calculateCouponDiscount(5000, {
        discount_type: "fixed",
        discount_value: 500,
        min_order_amount: 10000,
      })
    ).toBe(0);
  });

  it("computes Dhaka vs outside Dhaka delivery, free threshold, and loyalty redemption", () => {
    const dhaka = calculateOrderTotals({
      subtotal: 12000,
      deliveryMethod: "home_delivery",
      isDhaka: true,
      couponDiscount: 500,
      loyaltyPointsToRedeem: 200,
    });
    expect(dhaka.deliveryFee).toBe(60);
    expect(dhaka.total).toBe(12000 - 500 - 200 + 60);

    const freeShipping = calculateOrderTotals({
      subtotal: 72900,
      deliveryMethod: "home_delivery",
      isDhaka: false,
    });
    expect(freeShipping.deliveryFee).toBe(0);
    expect(freeShipping.total).toBe(72900);

    const pickup = calculateOrderTotals({
      subtotal: 5000,
      deliveryMethod: "store_pickup",
      isDhaka: false,
    });
    expect(pickup.deliveryFee).toBe(0);
  });

  it("calculates EMI monthly installment", () => {
    expect(calculateEmiMonthly(72900, 12)).toBe(6075);
  });
});
