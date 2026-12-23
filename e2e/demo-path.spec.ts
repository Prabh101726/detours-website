import { expect, test } from "@playwright/test";

for (const width of [390, 768, 1440]) {
  test(`sample load and demo form at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const intro = page.locator(".fleet-hero");
    await expect(intro.getByRole("link", { name: "See the app" })).toHaveAttribute("href", "/screens");
    await intro.getByRole("button", { name: "Next sample step" }).click();
    await expect(intro.getByText("Scale ticket received")).toBeVisible();
    await intro.getByRole("button", { name: /Review/ }).click();
    await expect(intro.getByText("Ready for rate review")).toBeVisible();
    await intro.getByRole("button", { name: "Restart sample load" }).click();
    await expect(intro.getByText("Pickup assigned")).toBeVisible();
    if (width < 1024) {
      await page.getByRole("button", { name: "Toggle menu" }).click();
      await page.locator("#mobile-menu").getByRole("link", { name: "Book a demo" }).click();
    } else {
      await intro.getByRole("link", { name: "Book a demo" }).click();
    }
    await expect(page).toHaveURL(/#demo$/);
    await expect(page.locator("#contact-name")).toBeInViewport();
  });
}

test("sample load reaches the invoice and resets", async ({ page }) => {
  await page.goto("/");
  const demo = page.locator(".haul-demo");
  await demo.getByText("Assign truck 1408").click();
  await demo.getByText("Arrive at site").click();
  await demo.getByText("Submit sample ticket").click();
  await expect(demo.locator("output")).toContainText("$473.04");
  await demo.getByRole("slider").press("ArrowRight");
  await expect(demo.locator("output")).toContainText("$492.75");
  await demo.getByText("Start again").click();
  await expect(demo.getByText("Assign a pickup")).toBeVisible();
});

test("fleet examples are interactive", async ({ page }) => {
  await page.goto("/");
  await page.locator(".agent-desk").getByRole("button", { name: "Billing" }).click();
  await expect(page.locator(".agent-desk")).toContainText("39.42 t received");
  await page.locator(".owner-desk").getByText(/Mon/).click();
  await expect(page.locator(".owner-desk")).toContainText("$2,700 invoiced");
  await page.goto("/pricing");
  await expect(page.locator(".fleet-calc output")).toHaveText("12 hours");
  await page.getByRole("slider").last().press("Home");
  await expect(page.locator(".fleet-calc output")).toHaveText("0 hours");
});

test("Escape returns focus to the mobile navigation toggle", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Toggle menu" });
  await toggle.click();
  await page.locator("#mobile-menu a").first().focus();
  await page.keyboard.press("Escape");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(toggle).toBeFocused();
});
