"use client";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useStore } from "zustand";
import { createStorefrontStore, getCartTotals, persistStorefrontState, type StorefrontState, type StorefrontStore } from "@/stores/storefront-store";

// Context scopes the Zustand instance; Zustand owns all shopper state and actions.
const StoreContext = createContext<StorefrontStore | null>(null);
export function AppProvider({ children }: { children: React.ReactNode }) {
  const [store] = useState(createStorefrontStore);
  useEffect(() => {
    const unsubscribe = store.subscribe(persistStorefrontState);
    store.getState().hydrate();
    return () => { unsubscribe(); store.getState().cancelToast(); };
  }, [store]);
  return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;
}
export function useStorefrontStore<T>(selector: (state: StorefrontState) => T) {
  const store = useContext(StoreContext);
  if (!store) throw new Error("useStorefrontStore must be used inside AppProvider");
  return useStore(store, selector);
}
/** Retains the existing component contract while subscribing to the real Zustand store. */
export function useAppContext() {
  const state = useStorefrontStore(state => state);
  const cartTotals = useMemo(() => getCartTotals(state.cart), [state.cart]);
  return { ...state, cartTotals, cartCount: cartTotals.totalCount };
}
