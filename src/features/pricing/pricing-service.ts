import { Book } from "../../types/book";
import { CartItem, CartTotals } from "../../types/cart";
import { calculateTotalEnvironmentalSavings } from "../../utils/environmental";

/**
 * Format price in INR (e.g. ₹299)
 */
export function formatPrice(price: number | undefined | null): string {
  if (price === undefined || price === null || isNaN(Number(price))) return "₹0";
  return `₹${Number(price).toLocaleString("en-IN")}`;
}

/**
 * Calculate rate per kg based on tier or category
 */
export function getRatePerKg(book: Partial<Book> & { price?: number; originalPrice?: number }): number {
  if (book.ratePerKg && !isNaN(Number(book.ratePerKg))) {
    return Number(book.ratePerKg);
  }
  const tier = String(book.tier || "").toLowerCase();
  const categories = (book.categories || []).map((c) => String(c).toLowerCase());

  if (tier === "premium" || tier === "new" || categories.includes("new-books")) {
    return 499;
  }
  if (tier === "classic" || categories.includes("classic")) {
    return 399;
  }
  if (book.price && Number(book.price) > 150) {
    return Number(book.price);
  }
  return 299;
}

/**
 * Normalizes pricing for a single book ensuring consistent calculations
 */
export function calculateBookPricing(book: Partial<Book> & { price?: number; originalPrice?: number; weight?: number; ratePerKg?: number; salePrice?: number; mrp?: number }) {
  const weight = Number(book.weight) || 300;
  const ratePerKg = getRatePerKg(book);

  let salePrice = book.salePrice !== undefined && book.salePrice !== null && !isNaN(Number(book.salePrice))
    ? Number(book.salePrice)
    : Math.max(29, Math.round((weight / 1000) * ratePerKg));

  let mrp = book.mrp !== undefined && book.mrp !== null && !isNaN(Number(book.mrp))
    ? Number(book.mrp)
    : (book.originalPrice && !isNaN(Number(book.originalPrice))
        ? Number(book.originalPrice)
        : Math.max(Math.round((salePrice * 2.5) / 10) * 10, salePrice + 150));

  if (mrp <= salePrice) mrp = Math.round(salePrice * 2.2);
  const discount = mrp > salePrice ? Math.round(((mrp - salePrice) / mrp) * 100) : 0;

  return { weight, ratePerKg, salePrice, mrp, discount };
}

/**
 * Calculates cart totals including items, weight, discounts, and environmental savings
 */
export function calculateCartTotals(cart: CartItem[]): CartTotals {
  if (!cart || !Array.isArray(cart) || cart.length === 0) {
    return {
      totalCount: 0,
      totalPrice: 0,
      totalMrp: 0,
      totalSavings: 0,
      savingsPercent: 0,
      totalWeight: 0,
      totalEcoSavings: {
        trees: 0,
        co2Kg: 0,
        waterLiters: 0,
      },
    };
  }

  const totalCount = cart.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
  const totalPrice = cart.reduce((sum, item) => {
    const sale = item.book?.salePrice ?? 0;
    return sum + sale * (Number(item.quantity) || 0);
  }, 0);

  const totalMrp = cart.reduce((sum, item) => {
    const mrp = item.book?.mrp ?? 0;
    return sum + mrp * (Number(item.quantity) || 0);
  }, 0);

  const totalWeight = cart.reduce((sum, item) => {
    const w = item.book?.weight ?? 0;
    return sum + w * (Number(item.quantity) || 0);
  }, 0);

  const totalSavings = Math.max(0, totalMrp - totalPrice);
  const savingsPercent = totalMrp > 0 ? Math.round((totalSavings / totalMrp) * 100) : 0;
  const ecoKg = calculateTotalEnvironmentalSavings(cart);

  return {
    totalCount,
    totalPrice,
    totalMrp,
    totalSavings,
    savingsPercent,
    totalWeight,
    totalEcoSavings: {
      trees: Number((ecoKg * 0.02).toFixed(2)),
      co2Kg: Number((ecoKg * 1.5).toFixed(2)),
      waterLiters: Math.round(ecoKg * 20),
    },
  };
}

/**
 * Revalidates basket items against authoritative catalog
 */
export function validateCartItems(
  cart: CartItem[],
  authoritativeCatalog: Book[]
): {
  revalidatedCart: CartItem[];
  priceChangedCount: number;
  outOfStockCount: number;
} {
  let priceChangedCount = 0;
  let outOfStockCount = 0;

  const catalogMap = new Map(authoritativeCatalog.map((b) => [String(b.id), b]));

  const revalidatedCart: CartItem[] = [];

  for (const item of cart) {
    const authBook = catalogMap.get(String(item.id));
    if (!authBook) {
      // Keep existing item if catalog is partially loaded
      revalidatedCart.push(item);
      continue;
    }

    if (authBook.stock !== undefined && authBook.stock <= 0) {
      outOfStockCount++;
      continue;
    }

    if (authBook.salePrice !== item.book.salePrice) {
      priceChangedCount++;
    }

    revalidatedCart.push({
      ...item,
      book: authBook,
      quantity: authBook.stock ? Math.min(item.quantity, authBook.stock) : item.quantity,
    });
  }

  return {
    revalidatedCart,
    priceChangedCount,
    outOfStockCount,
  };
}
