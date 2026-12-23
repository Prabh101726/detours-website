import { test, expect } from "@playwright/test";
import sitemap from "../app/sitemap";

for (const entry of sitemap()) {
  const { pathname } = new URL(entry.url);
  test(`page structure and mobile width on ${pathname}`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const response = await page.goto(pathname);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    await expect(page.locator("footer")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  });
}

test("switch between driver and owner examples", async ({ page }) => {
  await page.goto("/screens");
  await page.locator("summary", { hasText: "Delivery" }).click();
  await expect(page.getByText("Check the delivery", { exact: true })).toBeVisible();
});

test("pricing, agreement and footer offer the same trial", async ({ page }) => {
  await page.goto("/pricing");
  await expect(page.locator("h1")).toContainText("14 days");
  await expect(page.locator("footer")).toContainText("14-day trial");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /14-day free trial/);
  await page.goto("/account-agreement");
  await expect(page.locator("article")).toContainText("14-day free trial");
});
