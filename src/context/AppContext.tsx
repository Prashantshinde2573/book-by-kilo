import React, { createContext, useContext, useState, useMemo, useCallback, useEffect, ReactNode } from "react";
import { books, getNormalizedBook, formatPrice } from "../data/books";
import { calculateTotalEnvironmentalSavings } from "../utils/environmental";
import { Book } from "../types/book";
import { CartItem, CartTotals } from "../types/cart";
import { Order } from "../types/order";
import { User } from "../types/user";

export interface AppContextType {
  cart: CartItem[];
  list: (string | number)[];
  user: User | null;
  orders: Order[];
  toast: string;
  cartOpen: boolean;
  cartCount: number;
  cartTotals: {
    totalCount: number;
    totalPrice: number;
    totalMrp: number;
    totalSavings: number;
    savingsPercent: number;
    totalWeight: number;
    totalEcoSavings: number;
  };
  setCartOpen: (open: boolean) => void;
  notify: (message: string) => void;
  addCart: (rawBook: any) => void;
  updateCartQty: (bookId: string | number, delta: number) => void;
  removeFromCart: (bookId: string | number) => void;
  clearCart: () => void;
  toggleList: (book: any) => void;
  login: (userData: any) => void;
  logout: () => void;
  placeOrder: (orderData: any) => Order;
  getOrderById: (orderId: string | number) => Order | undefined;
}

const AppContext = createContext<AppContextType | null>(null);

const STORAGE_KEYS = {
  CART: "bbk_cart",
  LIST: "bbk_wishlist",
  USER: "bbk_user",
  ORDERS: "bbk_orders",
};

export function AppProvider({ children }: { children: ReactNode }) {
  // ── Cart State ──
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CART);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
      // Default demo cart items so Checkout & Cart pages are immediately populated and viewable
      if (books && books.length >= 2) {
        return [
          { id: String(books[0].id), book: books[0] as any, quantity: 2 },
          { id: String(books[1].id), book: books[1] as any, quantity: 1 },
        ];
      }
      return [];
    } catch {
      return [];
    }
  });

  // ── Wishlist State ──
  const [list, setList] = useState<(string | number)[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.LIST);
      return saved ? JSON.parse(saved) : [2, 10, 15];
    } catch {
      return [2, 10, 15];
    }
  });

  // ── User Authentication State ──
  const [user, setUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.USER);
      return saved ? JSON.parse(saved) : { name: "Guest Reader", email: "reader@booksbykilo.in" };
    } catch {
      return { name: "Guest Reader", email: "reader@booksbykilo.in" };
    }
  });

  // ── Orders State ──
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ORDERS);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [toast, setToast] = useState("");
  const [cartOpen, setCartOpen] = useState(false);

  // Sync state changes with localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch (e) {
      console.error("Failed to save cart to localStorage", e);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.LIST, JSON.stringify(list));
    } catch (e) {
      console.error("Failed to save wishlist to localStorage", e);
    }
  }, [list]);

  useEffect(() => {
    try {
      if (user) localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
      else localStorage.removeItem(STORAGE_KEYS.USER);
    } catch (e) {
      console.error("Failed to save user to localStorage", e);
    }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    } catch (e) {
      console.error("Failed to save orders to localStorage", e);
    }
  }, [orders]);

  const notify = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2200);
  }, []);

  // ── Cart Operations ──
  const addCart = useCallback((rawBook: any) => {
    const normBook = getNormalizedBook(rawBook);
    if (!normBook) return;
    setCart((items) => {
      const existing = items.find((item) => String(item.id) === String(normBook.id));
      if (existing) {
        return items.map((item) =>
          String(item.id) === String(normBook.id)
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...items, { id: String(normBook.id), book: normBook, quantity: 1 }];
    });
    notify(`Added "${normBook.title}" (${formatPrice(normBook.salePrice)}) to cart`);
  }, [notify]);

  const updateCartQty = useCallback((bookId: string | number, delta: number) => {
    setCart((items) =>
      items
        .map((item) => {
          if (String(item.id) === String(bookId)) {
            const nextQty = item.quantity + delta;
            return nextQty > 0 ? { ...item, quantity: nextQty } : null;
          }
          return item;
        })
        .filter((item): item is CartItem => item !== null)
    );
  }, []);

  const removeFromCart = useCallback((bookId: string | number) => {
    setCart((items) => items.filter((item) => String(item.id) !== String(bookId)));
    notify("Item removed from cart");
  }, [notify]);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleList = useCallback((book: any) => {
    const normBook = getNormalizedBook(book);
    if (!normBook) return;
    setList((items) =>
      items.includes(normBook.id)
        ? items.filter((id) => id !== normBook.id)
        : [...items, normBook.id]
    );
  }, []);

  // ── Auth Operations ──
  const login = useCallback((userData: any) => {
    setUser(userData);
    notify(`Welcome back, ${userData.name || "Reader"}!`);
  }, [notify]);

  const logout = useCallback(() => {
    setUser(null);
    notify("You have been signed out.");
  }, [notify]);

  // ── Order Operations ──
  const placeOrder = useCallback((orderData: any): Order => {
    const newOrder: Order = {
      ...orderData,
      id: orderData.id || `BBK-${Date.now().toString(36).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`,
      date: orderData.date || new Date().toISOString(),
      orderStatus: orderData.orderStatus || "Confirmed",
      paymentStatus:
        orderData.paymentStatus ||
        (orderData.paymentMethod?.toLowerCase().includes("cash") || orderData.paymentMethod === "COD"
          ? "Pending on Delivery (COD)"
          : "Paid (Online)"),
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    notify("Order placed successfully! 🎉");
    return newOrder;
  }, [clearCart, notify]);

  const getOrderById = useCallback((orderId: string | number) => {
    return orders.find((o) => String(o.id) === String(orderId));
  }, [orders]);

  // ── Derived Cart Totals ──
  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);

  const cartTotals = useMemo(() => {
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => {
      const norm = getNormalizedBook(item.book || item);
      return sum + (norm ? norm.salePrice * item.quantity : 0);
    }, 0);
    const totalMrp = cart.reduce((sum, item) => {
      const norm = getNormalizedBook(item.book || item);
      return sum + (norm ? norm.mrp * item.quantity : 0);
    }, 0);
    const totalWeight = cart.reduce((sum, item) => {
      const norm = getNormalizedBook(item.book || item);
      return sum + (norm ? norm.weight * item.quantity : 0);
    }, 0);
    const totalSavings = Math.max(0, totalMrp - totalPrice);
    const savingsPercent = totalMrp > 0 ? Math.round((totalSavings / totalMrp) * 100) : 0;
    const totalEcoSavings = calculateTotalEnvironmentalSavings(cart);

    return {
      totalCount,
      totalPrice,
      totalMrp,
      totalSavings,
      savingsPercent,
      totalWeight,
      totalEcoSavings,
    };
  }, [cart]);

  const value = {
    cart,
    list,
    user,
    orders,
    toast,
    cartOpen,
    cartCount,
    cartTotals,
    setCartOpen,
    notify,
    addCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    toggleList,
    login,
    logout,
    placeOrder,
    getOrderById,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext(): AppContextType {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppContext must be used inside <AppProvider>");
  return ctx;
}
