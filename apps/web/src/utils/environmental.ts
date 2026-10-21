import type { RawBook } from "@bbk/shared";
/**
 * Environmental Calculation Utility for Books by Kilo
 * 
 * Provides a dynamic, configurable calculation of the environmental impact / savings
 * achieved by purchasing pre-loved books instead of newly manufactured virgin prints.
 */

// Configurable environmental saving factor (kg of raw resources/landfill/carbon saved per kg of book weight)
export const DEFAULT_ECO_SAVING_FACTOR = 1.0;

/**
 * Calculates the environmental saving for a single book in kg.
 * Checks for a book-specific `environmentalSavingKg` or `ecoSavingKg` override,
 * otherwise dynamically calculates based on book weight.
 *
 * @param {Object} book - The book object
 * @returns {number} Environmental saving in kg
 */
export function getBookEnvironmentalSavingKg(book: Partial<RawBook> | null | undefined) {
  if (!book) return 0;
  
  if (typeof book.environmentalSavingKg === "number" && !isNaN(book.environmentalSavingKg)) {
    return Number(book.environmentalSavingKg.toFixed(2));
  }
  if (typeof book.ecoSavingKg === "number" && !isNaN(book.ecoSavingKg)) {
    return Number(book.ecoSavingKg.toFixed(2));
  }

  // Weight is in grams (default 300g if not specified)
  const weightInGrams = Number(book.weight) || 300;
  const savingKg = (weightInGrams / 1000) * DEFAULT_ECO_SAVING_FACTOR;
  
  // Return rounded to 2 decimal places (minimum 0.05 kg)
  return Number(Math.max(0.05, savingKg).toFixed(2));
}

/**
 * Calculates the total environmental savings for an array of cart or order items.
 *
 * @param {Array<{ book: Object, quantity: number } | Object>} items - Cart/order items
 * @returns {number} Total environmental saving in kg
 */
export function calculateTotalEnvironmentalSavings(items: Array<{ book?: Partial<RawBook>; quantity?: number } & Partial<RawBook>> = []) {
  if (!items || !Array.isArray(items) || items.length === 0) return 0;

  const total = items.reduce((sum, item) => {
    const qty = Number(item.quantity) || 1;
    const itemBook = item.book || item;
    const savingPerBook = getBookEnvironmentalSavingKg(itemBook);
    return sum + savingPerBook * qty;
  }, 0);

  return Number(total.toFixed(2));
}

/**
 * Formats the environmental saving for user-friendly UI display.
 * e.g., "1.45 kg" or "500 gm"
 *
 * @param {number} kg - Value in kilograms
 * @returns {string} Formatted string
 */
export function formatEnvironmentalSavings(kg: number | string | null | undefined) {
  const num = Number(kg) || 0;
  if (num === 0) return "0 kg";
  if (num < 1 && num > 0) {
    const gm = Math.round(num * 1000);
    return `${gm} gm`;
  }
  return `${num.toFixed(2)} kg`;
}
