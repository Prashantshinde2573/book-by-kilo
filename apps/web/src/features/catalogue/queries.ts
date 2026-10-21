"use client";
import { queryOptions, useQuery } from "@tanstack/react-query";
import type { Book } from "@bbk/shared";
export const catalogueQueryKey = ["storefront", "catalogue"] as const;
export function catalogueQueryOptions() {
  return queryOptions({ queryKey: catalogueQueryKey, queryFn: async (): Promise<Book[]> => {
    const response = await fetch("/api/catalogue");
    if (!response.ok) throw new Error("Unable to refresh the book catalogue.");
    return response.json() as Promise<Book[]>;
  }, staleTime: 60_000 });
}
/** Keep the RSC-rendered catalogue visible while Query caches and refreshes it. */
export function useCatalogueBooks(initialData: Book[]) {
  return useQuery({ ...catalogueQueryOptions(), initialData }).data;
}
