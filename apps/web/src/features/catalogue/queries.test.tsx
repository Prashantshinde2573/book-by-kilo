import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { catalogueQueryKey, useCatalogueBooks } from "./queries";
import { books, getNormalizedBook } from "@/data/books";
afterEach(() => vi.unstubAllGlobals());
it("shows server data immediately, shares its cache, and refreshes through the catalogue endpoint", async () => {
  const initial = [getNormalizedBook(books[0])];
  const refreshed = [{ ...initial[0], title: "Refreshed catalogue title" }];
  const fetcher = vi.fn().mockResolvedValue({ ok: true, json: async () => refreshed });
  vi.stubGlobal("fetch", fetcher);
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  function Probe() { const data = useCatalogueBooks(initial); return <div>{data[0].title}</div>; }
  render(<QueryClientProvider client={client}><Probe /><Probe /></QueryClientProvider>);
  expect(screen.getAllByText(initial[0].title)).toHaveLength(2);
  expect(fetcher).not.toHaveBeenCalled();
  await act(() => client.invalidateQueries({ queryKey: catalogueQueryKey }));
  await waitFor(() => expect(screen.getAllByText("Refreshed catalogue title")).toHaveLength(2));
  expect(fetcher).toHaveBeenCalledTimes(1);
  expect(fetcher).toHaveBeenCalledWith("/api/catalogue");
  client.clear();
});
it("keeps the rendered server catalogue when a background refresh fails", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
  const initial = [getNormalizedBook(books[0])];
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  function Probe() { const data = useCatalogueBooks(initial); return <span>{data[0].title}</span>; }
  render(<QueryClientProvider client={client}><Probe /></QueryClientProvider>);
  await act(() => client.invalidateQueries({ queryKey: catalogueQueryKey }));
  expect(screen.getByText(initial[0].title)).toBeVisible();
  client.clear();
});
