"use client";
import { useState, Suspense } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AppProvider } from "@/context/AppContext";
import { StorefrontShell } from "@/components/StorefrontShell";
export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient({ defaultOptions: { queries: { staleTime: 60_000 } } }));
  return <QueryClientProvider client={queryClient}><AppProvider><Suspense><StorefrontShell>{children}</StorefrontShell></Suspense></AppProvider></QueryClientProvider>;
}
