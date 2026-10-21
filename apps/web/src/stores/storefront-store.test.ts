import { afterEach, describe, expect, it, vi } from "vitest";
import { createStorefrontStore, getCartTotals, persistStorefrontState } from "./storefront-store";
import { books, getNormalizedBook } from "@/data/books";
afterEach(() => vi.useRealTimers());
describe("Zustand storefront store", () => {
  it("isolates shopper state between provider instances", () => {
    vi.useFakeTimers();
    const first = createStorefrontStore();
    const second = createStorefrontStore();
    first.getState().addCart(books[0]);
    first.getState().toggleList(books[0]);
    first.getState().setCartOpen(true);
    first.getState().login({ name: "Reader", email: "reader@example.com" });
    expect(first.getState().cart).toHaveLength(1);
    expect(second.getState().cart).toEqual([]);
    expect(second.getState().cartOpen).toBe(false);
    expect(second.getState().user?.name).toBe("Guest Reader");
    expect(second.getState().list).not.toContain(books[0].id);
  });
  it("restores independent legacy keys even if one entry is corrupt", () => {
    localStorage.setItem("bbk_cart", "corrupt JSON");
    localStorage.setItem("bbk_wishlist", JSON.stringify([books[0].id]));
    localStorage.setItem("bbk_user", JSON.stringify({ name: "Saved Reader", email: "saved@example.com" }));
    const store = createStorefrontStore();
    store.getState().hydrate();
    expect(store.getState().list).toEqual([books[0].id]);
    expect(store.getState().user?.name).toBe("Saved Reader");
    expect(store.getState().cart).toEqual([]);
  });
  it("keeps cart totals, quantities, wishlist toggles and saved logout behavior", () => {
    vi.useFakeTimers();
    const store = createStorefrontStore();
    const unsubscribe = store.subscribe(persistStorefrontState);
    store.getState().hydrate();
    store.getState().addCart(books[0]);
    store.getState().updateCartQty(books[0].id, 1);
    expect(getCartTotals(store.getState().cart).totalPrice).toBe(getNormalizedBook(books[0]).salePrice * 2);
    store.getState().updateCartQty(books[0].id, -2);
    expect(JSON.parse(localStorage.getItem("bbk_cart") || "null")).toEqual([]);
    store.getState().toggleList(books[0]);
    store.getState().toggleList(books[0]);
    expect(store.getState().list).not.toContain(books[0].id);
    store.getState().logout();
    expect(localStorage.getItem("bbk_user")).toBeNull();
    unsubscribe();
  });
});
