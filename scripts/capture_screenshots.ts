import { mkdirSync } from "node:fs";
import { spawn } from "node:child_process";
import { chromium } from "@playwright/test";

const port = 3000;
const baseUrl = `http://127.0.0.1:${port}`;
mkdirSync("docs/screenshots", { recursive: true });
mkdirSync("artifacts/verification", { recursive: true });

async function waitForServer() {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const response = await fetch(baseUrl);
      if (response.ok) return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 500));
    }
  }
  throw new Error("Server did not become ready.");
}

const server = spawn("pnpm", ["start", "--hostname", "127.0.0.1"], {
  stdio: "ignore",
  env: { ...process.env, PORT: String(port) }
});

async function main() {
  await waitForServer();
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1366, height: 768 } });
  await page.goto(baseUrl);
  await page.screenshot({ path: "docs/screenshots/desktop-default.png", fullPage: true });
  await page.getByRole("button", { name: "Zero Toll", exact: true }).click();
  await page.screenshot({ path: "docs/screenshots/desktop-route-comparison.png", fullPage: true });
  await page.getByLabel(/Gym before work/).check();
  await page.screenshot({ path: "docs/screenshots/gym-before-work.png", fullPage: true });
  await page.goto(`${baseUrl}/test-bench`);
  await page.screenshot({ path: "docs/screenshots/diagnostics.png", fullPage: true });

  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true });
  await mobile.goto(baseUrl);
  await mobile.screenshot({ path: "docs/screenshots/mobile-default.png", fullPage: true });
  await browser.close();
}

main()
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => {
    server.kill("SIGTERM");
  });
