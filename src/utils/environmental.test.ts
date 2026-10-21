import { describe, it, expect } from "vitest";
import {
  getBookEnvironmentalSavingKg,
  calculateTotalEnvironmentalSavings,
  formatEnvironmentalSavings,
} from "./environmental";

describe("environmental utility", () => {
  it("calculates saving for book based on weight", () => {
    expect(getBookEnvironmentalSavingKg({ weight: 500 })).toBe(0.5);
    expect(getBookEnvironmentalSavingKg({ weight: 1000 })).toBe(1.0);
  });

  it("calculates total savings across cart items", () => {
    const items = [
      { book: { weight: 400 }, quantity: 2 },
      { book: { weight: 200 }, quantity: 1 },
    ];
    // 0.4 * 2 + 0.2 * 1 = 1.0 kg
    expect(calculateTotalEnvironmentalSavings(items)).toBe(1.0);
  });

  it("formats savings in gm when < 1kg and kg when >= 1kg", () => {
    expect(formatEnvironmentalSavings(0.45)).toBe("450 gm");
    expect(formatEnvironmentalSavings(1.5)).toBe("1.50 kg");
    expect(formatEnvironmentalSavings(0)).toBe("0 kg");
  });
});
