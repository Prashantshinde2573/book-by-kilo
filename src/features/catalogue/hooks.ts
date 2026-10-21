import { useQuery } from "@tanstack/react-query";
import { fetchBooks, fetchBookByIdOrSlug, fetchRecommendations } from "./api";
import { Book } from "../../types/book";

export const catalogueKeys = {
  all: ["books"] as const,
  lists: () => [...catalogueKeys.all, "list"] as const,
  detail: (idOrSlug: string) => [...catalogueKeys.all, "detail", idOrSlug] as const,
  recommendations: (id: string, filter: string) =>
    [...catalogueKeys.all, "recommendations", id, filter] as const,
};

export function useBooks() {
  return useQuery({
    queryKey: catalogueKeys.lists(),
    queryFn: () => fetchBooks(),
    staleTime: 1000 * 60 * 10, // 10 minutes cache
    gcTime: 1000 * 60 * 60, // 1 hour garbage collection
  });
}

export function useBook(idOrSlug: string | undefined) {
  return useQuery({
    queryKey: catalogueKeys.detail(idOrSlug || ""),
    queryFn: () => (idOrSlug ? fetchBookByIdOrSlug(idOrSlug) : Promise.resolve(null)),
    enabled: Boolean(idOrSlug),
    staleTime: 1000 * 60 * 10,
  });
}

export function useRecommendations(book: Book | null | undefined, filter: "genre" | "author" = "genre") {
  return useQuery({
    queryKey: catalogueKeys.recommendations(book?.id || "", filter),
    queryFn: () => (book ? fetchRecommendations(book, filter) : Promise.resolve([])),
    enabled: Boolean(book),
    staleTime: 1000 * 60 * 10,
  });
}
