import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import BookCard from "./BookCard";
import { AppProvider } from "../context/AppContext";

describe("BookCard component", () => {
  const sampleBook = {
    id: "sample-1",
    title: "The Alchemist",
    author: "Paulo Coelho",
    image: "/quotes/alchemist.jpg",
    salePrice: 199,
    mrp: 399,
    discount: 50,
    weight: 300,
    binding: "Paperback",
  };

  it("renders book title, author, and prices properly", () => {
    render(
      <BrowserRouter>
        <AppProvider>
          <BookCard book={sampleBook} />
        </AppProvider>
      </BrowserRouter>
    );

    expect(screen.getByText("The Alchemist")).toBeInTheDocument();
    expect(screen.getByText("₹199")).toBeInTheDocument();
    expect(screen.getByText("₹399")).toBeInTheDocument();
    expect(screen.getByText("(50% OFF)")).toBeInTheDocument();
  });

  it("allows adding book to cart", () => {
    render(
      <BrowserRouter>
        <AppProvider>
          <BookCard book={sampleBook} />
        </AppProvider>
      </BrowserRouter>
    );

    const cartBtn = screen.getByLabelText("Add The Alchemist to cart");
    expect(cartBtn).toBeInTheDocument();
    fireEvent.click(cartBtn);

    // After click, button state updates
    expect(cartBtn).toHaveClass("card-cart-btn added");
  });
});
