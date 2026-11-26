import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const BANGLA_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

export function toBanglaDigits(input: string | number): string {
  return String(input).replace(/\d/g, (d) => BANGLA_DIGITS[Number(d)]);
}

/**
 * Format BDT currency (৳) in English or Bangla numerals with Indian/BD grouping.
 */
export function formatBDT(amount: number, locale: "en" | "bn" = "en"): string {
  const rounded = Math.round(amount);
  const formatted = new Intl.NumberFormat("en-IN").format(rounded);
  return locale === "bn" ? `৳${toBanglaDigits(formatted)}` : `৳${formatted}`;
}

export function calculateDiscountPercent(regularPrice: number, price: number): number {
  if (!regularPrice || regularPrice <= price) return 0;
  return Math.round(((regularPrice - price) / regularPrice) * 100);
}
