import "server-only";
import { books, getNormalizedBook } from "@/data/books";
export async function getStorefrontBooks() { return books.map(book => getNormalizedBook(book)); }
