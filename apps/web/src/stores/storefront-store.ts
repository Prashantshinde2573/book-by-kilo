import { createStore } from "zustand/vanilla";
import { bookIdSchema, cartItemSchema, userSchema, orderSchema, type BookId, type RawBook, type CartItem, type User, type Order, type OrderInput } from "@bbk/shared";
import { getNormalizedBook, formatPrice } from "@/data/books";
import { calculateTotalEnvironmentalSavings } from "@/utils/environmental";

export const STORAGE_KEYS = { cart: "bbk_cart", list: "bbk_wishlist", user: "bbk_user", orders: "bbk_orders" } as const;
export interface StorefrontState {
  hydrated: boolean; cart: CartItem[]; list: BookId[]; user: User | null; orders: Order[]; toast: string; cartOpen: boolean;
  hydrate: () => void; notify: (message: string) => void; cancelToast: () => void;
  setCartOpen: (open: boolean | ((previous: boolean) => boolean)) => void;
  addCart: (book: RawBook) => void; updateCartQty: (id: BookId, delta: number) => void; removeFromCart: (id: BookId) => void;
  clearCart: () => void; toggleList: (book: RawBook) => void; login: (user: User) => void; logout: () => void;
  placeOrder: (order: OrderInput) => Order; getOrderById: (id: string) => Order | undefined;
}
/** One store per mounted app/provider, never a singleton shared between SSR requests. */
export function createStorefrontStore() {
  let toastTimer: ReturnType<typeof setTimeout> | undefined;
  return createStore<StorefrontState>()((set, get) => ({
    hydrated: false, cart: [], list: [2, 10, 15], user: { name: "Guest Reader", email: "reader@booksbykilo.in" }, orders: [], toast: "", cartOpen: false,
    hydrate: () => {
      if (get().hydrated) return;
      const restored: Partial<StorefrontState> = {};
      // Read each legacy key separately so one corrupt entry cannot erase the others.
      for (const name of ["cart", "list", "user", "orders"] as const) {
        try {
          const saved = localStorage.getItem(STORAGE_KEYS[name]);
          if (!saved) continue;
          const value: unknown = JSON.parse(saved);
          if (name === "cart") { const result = cartItemSchema.array().safeParse(value); if (result.success) restored.cart = result.data; }
          if (name === "list") { const result = bookIdSchema.array().safeParse(value); if (result.success) restored.list = result.data; }
          if (name === "user") { const result = userSchema.safeParse(value); if (result.success) restored.user = result.data; }
          if (name === "orders") { const result = orderSchema.array().safeParse(value); if (result.success) restored.orders = result.data; }
        } catch { /* Invalid or unavailable storage must not block browsing. */ }
      }
      set({ ...restored, hydrated: true });
    },
    cancelToast: () => { if (toastTimer) clearTimeout(toastTimer); },
    notify: message => {
      if (toastTimer) clearTimeout(toastTimer);
      set({ toast: message });
      toastTimer = setTimeout(() => set({ toast: "" }), 2200);
    },
    setCartOpen: open => set(state => ({ cartOpen: typeof open === "function" ? open(state.cartOpen) : open })),
    addCart: rawBook => {
      const book = getNormalizedBook(rawBook);
      set(state => ({ cart: state.cart.some(item => String(item.id) === String(book.id))
        ? state.cart.map(item => String(item.id) === String(book.id) ? { ...item, quantity: item.quantity + 1 } : item)
        : [...state.cart, { id: book.id, book, quantity: 1 }] }));
      get().notify(`Added "${book.title}" (${formatPrice(book.salePrice)}) to cart`);
    },
    updateCartQty: (id, delta) => set(state => ({ cart: state.cart.flatMap(item => {
      if (String(item.id) !== String(id)) return [item];
      const quantity = item.quantity + delta;
      return quantity > 0 ? [{ ...item, quantity }] : [];
    }) })),
    removeFromCart: id => { set(state => ({ cart: state.cart.filter(item => String(item.id) !== String(id)) })); get().notify("Item removed from cart"); },
    clearCart: () => set({ cart: [] }),
    toggleList: rawBook => { const book = getNormalizedBook(rawBook); set(state => ({ list: state.list.includes(book.id) ? state.list.filter(id => id !== book.id) : [...state.list, book.id] })); },
    login: user => { set({ user }); get().notify(`Welcome back, ${user.name || "Reader"}!`); },
    logout: () => { set({ user: null }); get().notify("You have been signed out."); },
    placeOrder: input => {
      const order: Order = { ...input,
        id: input.id || `BBK-${Date.now().toString(36).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`,
        date: input.date || new Date().toISOString(), orderStatus: input.orderStatus || "Confirmed",
        paymentStatus: input.paymentStatus || (input.paymentMethod?.toLowerCase().includes("cash") || input.paymentMethod === "COD" ? "Pending on Delivery (COD)" : "Paid (Online)"),
      };
      set(state => ({ orders: [order, ...state.orders], cart: [] }));
      get().notify("Order placed successfully! 🎉");
      return order;
    },
    getOrderById: id => get().orders.find(order => String(order.id) === String(id)),
  }));
}
export type StorefrontStore = ReturnType<typeof createStorefrontStore>;
export function persistStorefrontState(state: StorefrontState, previous: StorefrontState) {
  if (!state.hydrated) return;
  for (const name of ["cart", "list", "user", "orders"] as const) {
    if (previous.hydrated && state[name] === previous[name]) continue;
    try {
      if (name === "user" && !state.user) localStorage.removeItem(STORAGE_KEYS.user);
      else localStorage.setItem(STORAGE_KEYS[name], JSON.stringify(state[name]));
    } catch { /* Private browsing or storage quota must not interrupt shopping. */ }
  }
}
export function getCartTotals(cart: CartItem[]) {
  const totals = cart.reduce((total, item) => {
    const book = getNormalizedBook(item.book);
    total.totalCount += item.quantity;
    total.totalPrice += book.salePrice * item.quantity;
    total.totalMrp += book.mrp * item.quantity;
    total.totalWeight += book.weight * item.quantity;
    return total;
  }, { totalCount: 0, totalPrice: 0, totalMrp: 0, totalWeight: 0 });
  const totalSavings = Math.max(0, totals.totalMrp - totals.totalPrice);
  return { ...totals, totalSavings, savingsPercent: totals.totalMrp > 0 ? Math.round(totalSavings / totals.totalMrp * 100) : 0, totalEcoSavings: calculateTotalEnvironmentalSavings(cart) };
}
