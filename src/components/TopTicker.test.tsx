import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import TopTicker from "./TopTicker";

describe("TopTicker component", () => {
  it("renders ticker with promo announcements", () => {
    render(
      <BrowserRouter>
        <TopTicker isScrolled={false} />
      </BrowserRouter>
    );

    expect(screen.getByRole("region", { name: /Promotions and Announcements/i })).toBeInTheDocument();
    expect(screen.getAllByText("4.8/5.0")[0]).toBeInTheDocument();
    expect(screen.getAllByText("90% OFF")[0]).toBeInTheDocument();
    expect(screen.getAllByText("Pan-India Delivery")[0]).toBeInTheDocument();
  });

  it("applies is-collapsed class when scrolled", () => {
    const { container } = render(
      <BrowserRouter>
        <TopTicker isScrolled={true} />
      </BrowserRouter>
    );

    const ticker = container.querySelector(".top-ticker-bar");
    expect(ticker).toHaveClass("is-collapsed");
  });
});
