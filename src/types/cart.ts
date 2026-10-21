import { Book } from "./book";

export interface CartItem {
  id: string;
  book: Book;
  quantity: number;
}

export interface CartTotals {
  totalCount: number;
  totalPrice: number;
  totalMrp: number;
  totalSavings: number;
  savingsPercent: number;
  totalWeight: number;
  totalEcoSavings: {
    trees: number;
    co2Kg: number;
    waterLiters: number;
  };
}
