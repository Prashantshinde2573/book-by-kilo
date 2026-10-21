import { Book, RawBook, BookFilterParams, PaginatedBooksResult } from "../../types/book";
import { getBookEnvironmentalSavingKg } from "../../utils/environmental";
import { calculateBookPricing } from "../pricing/pricing-service";
import { apiClient } from "../../lib/api-client";

export function normalizeBindingName(rawBinding?: string): string {
  if (!rawBinding) return "Paperback";
  const clean = String(rawBinding)
    .replace(/&quot;/g, "")
    .replace(/["']/g, "")
    .trim();
  const lower = clean.toLowerCase();
  if (lower.includes("paperback")) return "Paperback";
  if (lower.includes("hardcover")) return "Hardcover";
  if (lower.includes("board")) return "Boardbook";
  if (lower.includes("coffee")) return "Coffee Table";
  if (lower.includes("sound")) return "Soundbook";
  if (lower.includes("flap")) return "Flap Book";
  return clean || "Paperback";
}

export function generateBookSlug(title: string, id: string | number): string {
  const safeTitle = (title || "book")
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
  return `${safeTitle}-${id}`;
}

export function normalizeBook(book: RawBook | Partial<Book>): Book {
  const id = String(book.id || Math.random());
  const title = book.title || "Untitled Book";
  const author = book.author || "Unknown Author";
  const image = book.image || "https://www.booksbykilo.in/media/staticimages/logo_t_5k.png";

  const { weight, ratePerKg, salePrice, mrp, discount } = calculateBookPricing(book as any);

  const text = (
    String(title) +
    " " +
    String(author) +
    " " +
    String(book.genre || "") +
    " " +
    (book.categories || []).join(" ")
  ).toLowerCase();

  let langs = ["English"];
  if (text.includes("gandhi")) {
    langs = ["Hindi", "Gujarati", "English"];
  } else if (text.includes("narayan") || text.includes("ramayana")) {
    langs = ["Tamil", "Hindi", "English"];
  } else if (text.includes("murti") || text.includes("murty") || text.includes("mahabharata")) {
    langs = ["Marathi", "Kannada", "Hindi", "English"];
  } else if (text.includes("ruskin") || text.includes("bond") || text.includes("tagore")) {
    langs = ["Hindi", "Bengali", "English"];
  } else if (text.includes("narayana murthy")) {
    langs = ["Marathi", "Kannada", "English"];
  } else if (text.includes("alpen") || text.includes("karfeld")) {
    langs = ["German", "English"];
  }

  const primaryLang = book.language || langs[0];
  const binding = normalizeBindingName(book.binding);
  const ecoKg = getBookEnvironmentalSavingKg({ ...book, weight });

  const environmentalSavingKg = {
    trees: Number((ecoKg * 0.02).toFixed(2)),
    co2Kg: Number((ecoKg * 1.5).toFixed(2)),
    waterLiters: Math.round(ecoKg * 20),
  };

  const slug = book.slug || generateBookSlug(title, id);

  return {
    ...book,
    id,
    slug,
    title,
    author,
    image,
    weight,
    weightUnit: book.weightUnit || "gm",
    ratePerKg,
    salePrice,
    mrp,
    discount,
    binding,
    environmentalSavingKg,
    tier: book.tier || (ratePerKg >= 499 ? "Premium" : ratePerKg >= 399 ? "Classic" : "Standard"),
    language: primaryLang,
    languages: book.languages || langs,
    match: book.match || 90,
    categories: Array.isArray(book.categories) ? book.categories : [],
    genre: book.genre,
    description: book.description,
    stock: book.stock !== undefined ? book.stock : 10,
    isbn: book.isbn,
  };
}

// In-memory cache for book catalogue
let cachedBooks: Book[] | null = null;
let fetchPromise: Promise<Book[]> | null = null;

/**
 * Fetches all books from API endpoint if available, otherwise from public catalog data
 */
export async function fetchBooks(): Promise<Book[]> {
  if (cachedBooks) return cachedBooks;
  if (fetchPromise) return fetchPromise;

  fetchPromise = (async (): Promise<Book[]> => {
    try {
      // 1. Try configured remote API if available
      const apiUrl = import.meta.env.VITE_API_URL;
      if (apiUrl) {
        try {
          const remoteData = await apiClient.get<RawBook[]>("/api/books");
          if (Array.isArray(remoteData) && remoteData.length > 0) {
            cachedBooks = remoteData.map(normalizeBook);
            return cachedBooks;
          }
        } catch (e) {
          console.warn("Remote API fetch failed, falling back to local static catalog", e);
        }
      }

      // 2. Fetch from static public JSON data
      const res = await fetch("/data/books.json");
      if (!res.ok) {
        // Fallback to smaller catalog.json if books.json not yet loaded
        const fallbackRes = await fetch("/catalog.json");
        if (!fallbackRes.ok) throw new Error("Failed to load catalog data");
        const fallbackData = await fallbackRes.json();
        cachedBooks = fallbackData.map(normalizeBook);
        return cachedBooks || [];
      }

      const rawData = await res.json();
      cachedBooks = (Array.isArray(rawData) ? rawData : []).map(normalizeBook);
      return cachedBooks || [];
    } catch (err) {
      console.error("Error loading books:", err);
      return [];
    } finally {
      fetchPromise = null;
    }
  })();

  return fetchPromise;
}

/**
 * Direct synchronous getter for when books are already in memory
 */
export function getLoadedBooks(): Book[] {
  return cachedBooks || [];
}

/**
 * Sets initial cached books (e.g. for testing or SSR hydration)
 */
export function setCachedBooks(books: RawBook[] | Book[]): void {
  cachedBooks = books.map(normalizeBook);
}

/**
 * Resolves a book by its id or slug
 */
export async function fetchBookByIdOrSlug(idOrSlug: string): Promise<Book | null> {
  const books = await fetchBooks();
  const searchKey = String(idOrSlug).toLowerCase().trim();

  // Exact ID match
  const byId = books.find((b) => String(b.id).toLowerCase() === searchKey);
  if (byId) return byId;

  // Exact Slug match
  const bySlug = books.find((b) => b.slug.toLowerCase() === searchKey);
  if (bySlug) return bySlug;

  // Partial slug match (e.g. slug ending with id)
  const bySlugId = books.find((b) => b.slug.endsWith(`-${searchKey}`) || searchKey.endsWith(`-${b.id}`));
  if (bySlugId) return bySlugId;

  return null;
}

/**
 * Resolves book recommendations based on genre or author
 */
export async function fetchRecommendations(
  book: Book,
  filter: "genre" | "author" = "genre",
  limit = 16
): Promise<Book[]> {
  const allBooks = await fetchBooks();
  if (!book) return [];

  if (filter === "author") {
    const matchAuthor = allBooks.filter(
      (b) => b.id !== book.id && b.author?.toLowerCase() === book.author?.toLowerCase()
    );
    if (matchAuthor.length >= 2) return matchAuthor.slice(0, limit);
  }

  const recs = allBooks.filter(
    (b) =>
      b.id !== book.id &&
      (b.genre === book.genre ||
        (book.categories?.[0] && b.categories?.includes(book.categories[0])))
  );
  return recs.slice(0, limit);
}
