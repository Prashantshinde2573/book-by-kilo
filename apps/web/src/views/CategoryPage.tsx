"use client";
import type { Book } from "@bbk/shared";
import CategoryLandingPage from "./CategoryLandingPage";

export default function CategoryPage({ allBooks, type = "category" }: { allBooks: Book[]; type?: string }) {
  return <CategoryLandingPage allBooks={allBooks} type={type} />;
}
