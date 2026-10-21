import { describe, it, expect } from "vitest";
import {
  normalizeBindingName,
  generateBookSlug,
  normalizeBook,
  setCachedBooks,
  fetchBookByIdOrSlug,
} from "./api";

describe("catalogue/api", () => {
  describe("normalizeBindingName", () => {
    it("normalizes diverse binding formats to standard names", () => {
      expect(normalizeBindingName("Paperback")).toBe("Paperback");
      expect(normalizeBindingName('"Paperback"')).toBe("Paperback");
      expect(normalizeBindingName("Hardcover edition")).toBe("Hardcover");
      expect(normalizeBindingName("Board book")).toBe("Boardbook");
      expect(normalizeBindingName("Coffee Table Book")).toBe("Coffee Table");
      expect(normalizeBindingName(undefined)).toBe("Paperback");
    });
  });

  describe("generateBookSlug", () => {
    it("creates URL-safe kebab-case slugs from book title and ID", () => {
      expect(generateBookSlug("The Great Gatsby!", "978123456")).toBe("the-great-gatsby-978123456");
      expect(generateBookSlug("Harry Potter & The Goblet", "101")).toBe("harry-potter-the-goblet-101");
    });
  });

  describe("normalizeBook", () => {
    it("populates all required book properties with defaults", () => {
      const book = normalizeBook({
        id: "test-123",
        title: "Test Book",
        author: "Test Author",
      });

      expect(book.id).toBe("test-123");
      expect(book.title).toBe("Test Book");
      expect(book.author).toBe("Test Author");
      expect(book.slug).toBe("test-book-test-123");
      expect(book.weight).toBe(300);
      expect(book.salePrice).toBeGreaterThan(0);
      expect(book.mrp).toBeGreaterThan(book.salePrice);
      expect(book.binding).toBe("Paperback");
      expect(book.language).toBe("English");
      expect(book.environmentalSavingKg).toBeDefined();
    });
  });

  describe("fetchBookByIdOrSlug", () => {
    it("resolves books by ID, full slug, or slug ending with ID", async () => {
      const mock = normalizeBook({
        id: "bk-999",
        title: "Mystery of the Blue Train",
        author: "Agatha Christie",
      });

      setCachedBooks([mock]);

      const foundById = await fetchBookByIdOrSlug("bk-999");
      expect(foundById?.title).toBe("Mystery of the Blue Train");

      const foundBySlug = await fetchBookByIdOrSlug(mock.slug);
      expect(foundBySlug?.id).toBe("bk-999");

      const notFound = await fetchBookByIdOrSlug("non-existent-book");
      expect(notFound).toBeNull();
    });
  });
});
