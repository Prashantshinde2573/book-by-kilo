import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AppProvider, useAppContext } from "./AppContext";
import { books } from "@/data/books";
function Probe() {
  const { cartCount, addCart, removeFromCart } = useAppContext();
  return <><span data-testid="count">{cartCount}</span><button onClick={() => addCart(books[0])}>Add</button><button onClick={() => removeFromCart(books[0].id)}>Remove</button></>;
}
describe("storefront persistence", () => {
  it("restores existing basket keys, updates quantities, and preserves an empty cart on reload", async () => {
    localStorage.setItem("bbk_cart", JSON.stringify([{ id: books[0].id, book: books[0], quantity: 2 }]));
    const view = render(<AppProvider><Probe /></AppProvider>);
    await waitFor(() => expect(screen.getByTestId("count")).toHaveTextContent("2"));
    fireEvent.click(screen.getByText("Add"));
    expect(screen.getByTestId("count")).toHaveTextContent("3");
    fireEvent.click(screen.getByText("Remove"));
    expect(JSON.parse(localStorage.getItem("bbk_cart") || "null")).toEqual([]);
    view.unmount();
    render(<AppProvider><Probe /></AppProvider>);
    expect(screen.getByTestId("count")).toHaveTextContent("0");
  });
});
