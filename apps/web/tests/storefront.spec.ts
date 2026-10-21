import { expect, test } from "@playwright/test";
test("browse, add to cart, checkout and retain order after reload", async ({ page }) => {
  await page.goto("/product/9781474858861-New");
  await expect(page.getByRole("heading", { name: "Disney Frozen Northern Lights a Brave Beginning", exact: true })).toBeVisible();
  await page.getByRole("button", { name: /add to cart/i }).first().click();
  await page.goto("/cart");
  await expect(page.getByText("Disney Frozen Northern Lights a Brave Beginning").first()).toBeVisible();
  await page.reload();
  await expect(page.getByText("Disney Frozen Northern Lights a Brave Beginning").first()).toBeVisible();
  await page.goto("/checkout");
  await page.locator('button[type="submit"]:visible').click();
  await expect(page).toHaveURL(/\/orders\?newOrderId=/);
  await expect(page.getByText("Thank you! Your order has been placed successfully.")).toBeVisible();
  await page.reload();
  await expect(page.getByText("Disney Frozen Northern Lights a Brave Beginning").first()).toBeVisible();
});
test("catalogue filters and search survive direct navigation", async ({ page }) => {
  await page.goto("/catalogue?category=fiction&sort=price-low");
  await expect(page.locator(".book-card").first()).toBeVisible();
  await page.goto("/search?q=Frozen");
  await expect(page.locator(".book-card").first()).toContainText(/Frozen/i);
  await page.goto("/category/children-books");
  await expect(page.getByRole("heading", { name: "Children's Books", exact: true }).first()).toBeVisible();
});
test("existing pages render without client errors", async ({ page }) => {
  test.setTimeout(90_000);
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  for (const route of ["/", "/about", "/contact", "/faq", "/bulk-purchase", "/surprise-stack", "/wishlist", "/login", "/register", "/language/hindi", "/collection/bestsellers", "/does-not-exist"]) {
    await page.goto(route);
    await expect(page.locator("main")).toBeVisible();
    await expect(page.locator("main h1").first()).toBeVisible();
  }
  expect(errors).toEqual([]);
});
test("registration keeps the existing local account flow", async ({ page }) => {
  await page.goto("/register");
  await page.getByLabel("Full Name", { exact: true }).fill("Test Reader");
  await page.getByLabel("Email", { exact: true }).fill("test@example.com");
  await page.getByLabel("Password", { exact: true }).fill("example-password");
  await page.getByRole("button", { name: "Create Account", exact: true }).click();
  await expect(page).toHaveURL("/");
  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem("bbk_user") || "null")?.name)).toBe("Test Reader");
});
test("shared controls keep wishlist, cart drawer and quantity changes connected", async ({ page }) => {
  await page.goto("/product/9781474858861-New");
  await page.getByRole("button", { name: "Add to My List", exact: true }).click();
  await page.goto("/wishlist");
  await expect(page.locator(".book-card")).toHaveCount(1);
  await page.getByRole("button", { name: /Add .* to cart/ }).click();
  await page.getByRole("button", { name: "Open shopping cart", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Your Cart", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Increase quantity", exact: true }).click();
  await expect(page.locator(".cart-badge-count")).toHaveText("2 items");
  await page.getByRole("button", { name: "Decrease quantity", exact: true }).click();
  await expect(page.locator(".cart-badge-count")).toHaveText("1 item");
  await page.getByRole("button", { name: "Remove item", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Your cart is empty", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Close cart", exact: true }).click();
  await page.reload();
  await expect(page.locator(".book-card")).toHaveCount(1);
});
test("catalogue API and shared form primitives are live", async ({ page, request }) => {
  const response = await request.get("/api/catalogue");
  expect(response.ok()).toBe(true);
  expect((await response.json()).length).toBeGreaterThan(100);
  for (const route of ["/catalogue", "/login", "/contact", "/checkout", "/surprise-stack"]) {
    await page.goto(route);
    await expect(page.locator("main h1").first()).toBeVisible();
    await expect(page.locator('button:not([data-slot="button"])')).toHaveCount(0);
    await expect(page.locator('input:not([data-slot="input"]), textarea:not([data-slot="textarea"]), select:not([data-slot="native-select"])')).toHaveCount(0);
  }
});
