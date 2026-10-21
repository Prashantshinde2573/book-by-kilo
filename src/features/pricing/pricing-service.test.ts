import { describe, it, expect } from "vitest";
import {
  formatPrice,
  getRatePerKg,
  calculateBookPricing,
  calculateCartTotals,
  validateCartItems,
} from "./pricing-service";
import { Book } from "../../types/book";
import { CartItem } from "../../types/cart";

describe("pricing-service", () => {
  describe("formatPrice", () => {
    it("formats numbers to Indian Rupee currency format", () => {
      expect(formatPrice(299)).toBe("₹299");
      expect(formatPrice(1499)).toBe("₹1,499");
      expect(formatPrice(0)).toBe("₹0");
      expect(formatPrice(null)).toBe("₹0");
      expect(formatPrice(undefined)).toBe("₹0");
    });
  });

  describe("getRatePerKg", () => {
    it("returns 499 for Premium tier or new-books category", () => {
      expect(getRatePerKg({ tier: "Premium" })).toBe(499);
      expect(getRatePerKg({ categories: ["new-books"] })).toBe(499);
    });

    it("returns 399 for Classic tier or classic category", () => {
      expect(getRatePerKg({ tier: "Classic" })).toBe(399);
      expect(getRatePerKg({ categories: ["classic"] })).toBe(399);
    });

    it("returns book.price if > 150", () => {
      expect(getRatePerKg({ price: 349 })).toBe(349);
    });

    it("defaults to 299 for Standard tier", () => {
      expect(getRatePerKg({ tier: "Standard" })).toBe(299);
      expect(getRatePerKg({})).toBe(299);
    });
  });

  describe("calculateBookPricing", () => {
    it("calculates salePrice from weight and rate per kg if not provided", () => {
      const pricing = calculateBookPricing({ weight: 500, tier: "Standard" });
      expect(pricing.weight).toBe(500);
      expect(pricing.ratePerKg).toBe(299);
      expect(pricing.salePrice).toBe(150); // 0.5 * 299 rounded
      expect(pricing.mrp).toBeGreaterThan(pricing.salePrice);
      expect(pricing.discount).toBeGreaterThan(0);
    });

    it("respects explicitly defined salePrice and mrp", () => {
      const pricing = calculateBookPricing({ salePrice: 199, mrp: 499 });
      expect(pricing.salePrice).toBe(199);
      expect(pricing.mrp).toBe(499);
      expect(pricing.discount).toBe(60);
    });
  });

  describe("calculateCartTotals", () => {
    it("calculates accurate count, subtotal, MRP, and savings", () => {
      const mockBook1: Book = {
        id: "1",
        slug: "book-1",
        title: "Book 1",
        author: "Author A",
        image: "img.jpg",
        weight: 400,
        weightUnit: "gm",
        ratePerKg: 299,
        salePrice: 120,
        mrp: 300,
        discount: 60,
        binding: "Paperback",
        environmentalSavingKg: { trees: 0.01, co2Kg: 0.6, waterLiters: 8 },
        tier: "Standard",
        language: "English",
        languages: ["English"],
        match: 90,
        categories: ["fiction"],
      };

      const mockBook2: Book = {
        ...mockBook1,
        id: "2",
        slug: "book-2",
        salePrice: 200,
        mrp: 500,
        weight: 600,
      };

      const cart: CartItem[] = [
        { id: "1", book: mockBook1, quantity: 2 },
        { id: "2", book: mockBook2, quantity: 1 },
      ];

      const totals = calculateCartTotals(cart);
      expect(totals.totalCount).toBe(3);
      expect(totals.totalPrice).toBe(120 * 2 + 200 * 1); // 440
      expect(totals.totalMrp).toBe(300 * 2 + 500 * 1); // 1100
      expect(totals.totalSavings).toBe(1100 - 440); // 660
      expect(totals.savingsPercent).toBe(60);
      expect(totals.totalWeight).toBe(400 * 2 + 600 * 1); // 1400 gm
    });
  });

  describe("validateCartItems", () => {
    it("detects price changes and out-of-stock items against authoritative catalog", () => {
      const book1: Book = {
        id: "1",
        slug: "book-1",
        title: "Book 1",
        author: "Author A",
        image: "img.jpg",
        weight: 400,
        weightUnit: "gm",
        ratePerKg: 299,
        salePrice: 100,
        mrp: 250,
        discount: 60,
        binding: "Paperback",
        environmentalSavingKg: { trees: 0.01, co2Kg: 0.6, waterLiters: 8 },
        tier: "Standard",
        language: "English",
        languages: ["English"],
        match: 90,
        categories: [],
        stock: 5,
      };

      const book2OutOfStock: Book = {
        ...book1,
        id: "2",
        stock: 0,
      };

      const authoritativeCatalog: Book[] = [
        { ...book1, salePrice: 120 }, // Price updated to 120
        book2OutOfStock,
      ];

      const cart: CartItem[] = [
        { id: "1", book: book1, quantity: 1 },
        { id: "2", book: book2OutOfStock, quantity: 1 },
      ];

      const result = validateCartItems(cart, authoritativeCatalog);
      expect(result.priceChangedCount).toBe(1);
      expect(result.outOfStockCount).toBe(1);
      expect(result.revalidatedCart).toHaveLength(1);
      expect(result.revalidatedCart[0].book.salePrice).toBe(120);
    });
  });
});
