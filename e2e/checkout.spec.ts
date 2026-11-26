import { test, expect } from "@playwright/test";

test("customer can browse product, add to cart, and place COD order", async ({ page }) => {
  await page.goto("/products/nexora-aerobook-14-r5-16-512");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Nexora AeroBook 14");

  await page.getByRole("button", { name: /Buy Now/i }).click();
  await page.waitForURL("**/checkout");

  await page.getByPlaceholder("e.g. Tanvir Ahmed").fill("Tanvir Ahmed");
  await page.getByPlaceholder("017XXXXXXXX").fill("01711000111");
  await page.getByPlaceholder("House, Road, Flat/Floor, Area").fill("House 14, Road 6, Dhanmondi");

  await page.getByRole("button", { name: /Confirm Order/i }).click();
  await page.waitForURL("**/checkout/success**");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Order Confirmed");
});
