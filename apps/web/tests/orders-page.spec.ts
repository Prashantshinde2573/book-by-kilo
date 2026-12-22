import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
import type { RawBook } from "@bbk/shared";
const books = JSON.parse(readFileSync(new URL("../src/data/books.json", import.meta.url), "utf8")) as RawBook[];
test.beforeEach(async ({ page }) => { await page.route("https://fonts.googleapis.com/**", route => route.abort()); });
test("order list preserves items, sorting and order details modal", async ({ page }) => {
  const items = books.slice(0, 3).map(book => ({ id: book.id, title: book.title, author: book.author, image: "/brand/classic.webp", salePrice: book.salePrice, mrp: book.mrp, weight: book.weight, binding: book.binding, environmentalSavingKg: .3, quantity: 1 }));
  const data = { items, totalCount: 3, subtotal: 325, totalMrp: 997, totalSavings: 672, savingsPercent: 67, totalWeight: 900, totalEcoSavings: .9, shippingFee: 0, totalAmount: 325, paymentMethod: "Cash on Delivery (COD)", paymentStatus: "Pending on Delivery (COD)", shippingAddress: { fullName: "Guest Reader", email: "reader@example.com", phone: "9876543210", address: "Flat 402, Green Meadows, MG Road", city: "Mumbai", state: "Maharashtra", pincode: "400001", notes: "Leave with reception" } };
  await page.addInitScript(orders => localStorage.setItem("bbk_orders", JSON.stringify(orders)), [{ ...data, id: "BBK-RECENT-566", date: "2026-12-21T07:49:00Z", orderStatus: "Confirmed" }, { ...data, id: "BBK-OLDER-204", date: "2026-12-18T06:12:00Z", orderStatus: "Delivered" }]);
  await page.goto("/orders", { waitUntil: "domcontentloaded" });
  const cards = page.locator("article");
  await expect(cards).toHaveCount(2);
  await expect(page.getByRole("button", { name: "Track Order", exact: true })).toHaveCount(0);
  await expect(cards.first().getByRole("button").first()).toHaveAttribute("aria-expanded", "false");
  await expect(cards.last().getByRole("button").first()).toHaveAttribute("aria-expanded", "false");
  await cards.first().getByRole("button").first().click();
  await expect(cards.first().getByRole("button").first()).toHaveAttribute("aria-expanded", "true");
  await expect(cards.first().getByRole("link", { name: items[0].title, exact: true }).last()).toHaveAttribute("href", `/product/${items[0].id}`);
  await page.getByRole("combobox", { name: "Sort orders" }).selectOption("oldest");
  await expect(cards.first()).toContainText("BBK-OLDER-204");
  await expect(cards.first().getByRole("button").first()).toHaveAttribute("aria-expanded", "false");
  await cards.first().getByRole("button").first().click();
  await expect(cards.first().getByRole("button").first()).toHaveAttribute("aria-expanded", "true");
  await cards.first().getByRole("link", { name: "Order Details", exact: true }).click();
  await expect(page).toHaveURL(/\/orders$/);
  await expect(page.getByRole("dialog", { name: "Order Details" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Order Details", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Your order has been delivered" })).toBeVisible();
  await expect(page.getByText("Delivery notes: Leave with reception")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Order Summary", exact: true })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await expect(page.getByRole("heading", { name: "Order progress" })).toBeVisible();
  await expect(page.locator('[aria-current="step"]')).toContainText("Delivered");
  await page.getByRole("button", { name: "Close order details", exact: true }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await cards.first().getByRole("link", { name: "Order Details", exact: true }).click();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page).toHaveURL(/\/orders$/);
  await cards.first().getByRole("button").first().click();
  await expect(cards.first().getByRole("button").first()).toHaveAttribute("aria-expanded", "false");
  await expect(cards.last().getByRole("button").first()).toHaveAttribute("aria-expanded", "true");
});
test("empty order history retains navigation", async ({ page }) => {
  await page.goto("/orders", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: "No Orders Placed Yet" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Browse All Books", exact: true })).toHaveAttribute("href", "/catalogue");
  await expect(page.getByRole("link", { name: /Explore Surprise Stacks/ })).toHaveAttribute("href", "/surprise-stack");
});


test("unknown saved order has a recovery link", async ({ page }) => {
  await page.goto("/orders/missing-order", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: "Order not found" })).toBeVisible();
  await expect(page.getByRole("link", { name: /Return to My Orders/ })).toHaveAttribute("href", "/orders");
});
