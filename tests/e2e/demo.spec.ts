import { expect, test } from "@playwright/test";

test("demo mode default commute workflow", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".mode-banner")).toContainText("Demo Mode");
  await expect(page.getByRole("heading", { name: /Choose the best route/ })).toBeVisible();
  await expect(page.getByLabel("Origin")).toBeVisible();
  await expect(page.getByRole("button", { name: "Zero Toll", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Zero Toll", exact: true }).click();
  await expect(page.getByText(/Zero Toll/).first()).toBeVisible();
  await page.getByLabel(/Gym before work/).check();
  await expect(page.getByText(/Scenario recalculated/)).toBeVisible();
  await page.getByText("Directions").scrollIntoViewIfNeeded();
  await expect(page.getByText("External Navigation")).toBeVisible();
});

test("diagnostics page redacts provider status", async ({ page }) => {
  await page.goto("/test-bench");
  await expect(page.getByRole("heading", { name: "Diagnostics" })).toBeVisible();
  await expect(page.locator("pre").first()).toContainText("GOOGLE_MAPS_SERVER_KEY");
  await expect(page.getByText("Missing server-side Google Maps Platform key.")).toBeVisible();
});
