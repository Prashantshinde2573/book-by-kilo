import { expect, test } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
test("preserve the original product and catalogue appearance", async ({ page, context }, testInfo) => {
  test.setTimeout(90_000);
  const original = process.env.LEGACY_BASE_URL ? await context.newPage() : null;
  for (const [name, route] of [["product", "/product/9781474858861-New"], ["catalogue", "/catalogue?category=fiction"]]) {
    if (original) {
      await original.goto(`${process.env.LEGACY_BASE_URL}${route}`);
      await expect(original.locator("main h1").first()).toBeVisible();
      await original.evaluate(async () => { await document.fonts.ready; await Promise.all(Array.from(document.images).filter(img => img.getBoundingClientRect().top < innerHeight).map(img => img.decode().catch(() => {}))); });
      const snapshot = testInfo.snapshotPath(`${name}.png`);
      await mkdir(dirname(snapshot), { recursive: true });
      await writeFile(snapshot, await original.screenshot({ animations: "disabled", scale: "css" }));
    }
    await page.goto(route);
    await expect(page.locator("main h1").first()).toBeVisible();
    await page.evaluate(async () => { await document.fonts.ready; await Promise.all(Array.from(document.images).filter(img => img.getBoundingClientRect().top < innerHeight).map(img => img.decode().catch(() => {}))); });
    await expect(page).toHaveScreenshot(`${name}.png`, { animations: "disabled", maxDiffPixelRatio: 0.005 });
    await mkdir("../../artifacts/migration", { recursive: true });
    await page.screenshot({ path: `../../artifacts/migration/${name}-${testInfo.project.name}.png`, animations: "disabled", scale: "css" });
  }
  await original?.close();
});
