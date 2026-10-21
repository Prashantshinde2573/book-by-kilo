export type BookTier = "Standard" | "Classic" | "Premium" | "New";

export type BookBinding = "Paperback" | "Hardcover" | "Boardbook" | "Coffee Table" | "Soundbook" | "Flap Book" | string;

export interface RawBook {
  id: string | number;
  title?: string;
  author?: string;
  image?: string;
  categories?: string[];
  genre?: string;
  tier?: BookTier | string;
  price?: number;
  salePrice?: number;
  mrp?: number;
  originalPrice?: number;
  discount?: number;
  weight?: number;
  weightUnit?: string;
  width?: number;
  height?: number;
  binding?: BookBinding;
  language?: string;
  languages?: string[];
  ratePerKg?: number;
  match?: number;
  description?: string;
  slug?: string;
  stock?: number;
  sku?: string;
  isbn?: string;
}

export interface Book {
  id: string;
  slug: string;
  title: string;
  author: string;
  image: string;
  weight: number;
  weightUnit: string;
  ratePerKg: number;
  salePrice: number;
  mrp: number;
  discount: number;
  binding: BookBinding;
  environmentalSavingKg: {
    trees: number;
    co2Kg: number;
    waterLiters: number;
  };
  tier: BookTier | string;
  language: string;
  languages: string[];
  match: number;
  genre?: string;
  categories: string[];
  description?: string;
  stock?: number;
  isbn?: string;
}

export interface BookFilterParams {
  category?: string;
  genre?: string;
  binding?: string;
  language?: string;
  tier?: string;
  collection?: string;
  author?: string;
  price?: number | string;
  sort?: "match" | "price-low" | "price-high" | "discount" | "title" | string;
  search?: string;
  page?: number;
  pageSize?: number;
}

export interface PaginatedBooksResult {
  books: Book[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasMore: boolean;
}
