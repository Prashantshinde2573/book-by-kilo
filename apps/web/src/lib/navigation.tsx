"use client";
import NextLink from "next/link";
import { usePathname, useRouter, useSearchParams as useNextSearchParams, useParams as useNextParams } from "next/navigation";
import type { ComponentProps } from "react";
type SearchInput = URLSearchParams | Record<string, string> | string;
export function Link({ to, ...props }: Omit<ComponentProps<typeof NextLink>, "href"> & { to: string }) {
  return <NextLink href={to} {...props} />;
}
export function useNavigate() {
  const router = useRouter();
  return (to: string | number, options?: { replace?: boolean; state?: { newOrderId?: string } }) => {
    if (typeof to === "number") { if (to < 0) router.back(); else router.forward(); return; }
    if (options?.state?.newOrderId) to += `${to.includes("?") ? "&" : "?"}newOrderId=${encodeURIComponent(options.state.newOrderId)}`;
    if (options?.replace) router.replace(to); else router.push(to);
  };
}
export function useLocation() {
  const pathname = usePathname();
  const params = useNextSearchParams();
  return { pathname, search: params.toString() ? `?${params}` : "", state: { newOrderId: params.get("newOrderId") } };
}
export function useParams() { return useNextParams<{ id: string; slug: string }>(); }
export function useSearchParams(): [URLSearchParams, (input: SearchInput | ((previous: URLSearchParams) => SearchInput)) => void] {
  const params = useNextSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const set = (input: SearchInput | ((previous: URLSearchParams) => SearchInput)) => {
    const next = typeof input === "function" ? input(new URLSearchParams(params.toString())) : input;
    const query = new URLSearchParams(next).toString();
    router.push(pathname + (query ? `?${query}` : ""), { scroll: false });
  };
  return [new URLSearchParams(params.toString()), set];
}
