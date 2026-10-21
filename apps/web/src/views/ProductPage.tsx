"use client";
import { Button } from "@/components/ui/button";
import { useCatalogueBooks } from "@/features/catalogue/queries";
import type { Book } from "@bbk/shared";
import { useEffect, useMemo, useRef, useState } from "react";
import { useParams, useNavigate, Link } from "@/lib/navigation";
import { FiCheck, FiChevronLeft, FiChevronRight, FiHeart, FiShoppingCart } from "react-icons/fi";
import { getNormalizedBook, formatPrice } from "../data/books";
import { useAppContext } from "../context/AppContext";
import BookCard from "../components/BookCard";

export default function ProductPage({ allBooks: initialBooks }: { allBooks: Book[] }) {
  const allBooks = useCatalogueBooks(initialBooks);
  const { id } = useParams();
  const navigate = useNavigate();
  const { addCart, list, toggleList } = useAppContext();
  const [recFilter, setRecFilter] = useState("genre");
  const recRailRef = useRef<HTMLDivElement>(null);
  const [recScrollState, setRecScrollState] = useState({ left: false, right: true });

  const book = useMemo(() => {
    const found = allBooks.find((b) => String(b.id) === String(id));
    return found ? getNormalizedBook(found) : null;
  }, [allBooks, id]);

  useEffect(() => {
    if (book) document.title = `${book.title} | Books By Kilo`;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [book]);

  const recommendations = useMemo(() => {
    if (!book) return [];
    if (recFilter === "author") {
      const matchAuthor = allBooks.filter((b) => b.id !== book.id && b.author?.toLowerCase() === book.author?.toLowerCase());
      if (matchAuthor.length >= 2) return matchAuthor;
    }
    return allBooks.filter((b) => b.id !== book.id && (b.genre === book.genre || b.categories?.includes(book.categories?.[0] || "")));
  }, [book, recFilter, allBooks]);

  const updateRecScrollState = () => {
    const rail = recRailRef.current;
    if (!rail) return;
    setRecScrollState({
      left: rail.scrollLeft > 6,
      right: rail.scrollLeft + rail.clientWidth < rail.scrollWidth - 6,
    });
  };

  const scrollRec = (direction: number) => {
    const rail = recRailRef.current;
    if (!rail) return;
    const card = rail.querySelector(".book-card");
    const cardWidth = card ? card.getBoundingClientRect().width : 220;
    const gap = typeof window !== "undefined" && window.innerWidth <= 640 ? 12 : window.innerWidth <= 1080 ? 18 : 24;
    const scrollAmount = rail.clientWidth || 5 * (cardWidth + gap);
    rail.scrollBy({ left: direction * scrollAmount, behavior: "smooth" });
  };

  useEffect(() => {
    const rail = recRailRef.current;
    if (!rail) return undefined;
    rail.scrollLeft = 0;
    updateRecScrollState();

    rail.addEventListener("scroll", updateRecScrollState, { passive: true });
    window.addEventListener("resize", updateRecScrollState);
    return () => {
      rail.removeEventListener("scroll", updateRecScrollState);
      window.removeEventListener("resize", updateRecScrollState);
    };
  }, [recFilter, recommendations]);

  if (!book) {
    return (
      <div className="pdp-page" style={{ textAlign: "center", paddingTop: "120px" }}>
        <h2>Book Not Found</h2>
        <p>This book doesn't exist or may have been removed.</p>
        <Link to="/catalogue" className="cta" style={{ display: "inline-flex", marginTop: "20px" }}>Browse All Books</Link>
      </div>
    );
  }

  const saved = list.includes(book.id);

  return (
    <section className="pdp-page">
      <div className="pdp-top-bar">
        <Button className="pdp-back-btn" onClick={() => navigate(-1)}>
          <FiChevronLeft /> Back
        </Button>
      </div>

      <div className="pdp-main-card">
        <div className="pdp-visual">
          <img className="pdp-cover-full" src={book.image} alt={`${book.title} by ${book.author}`} />
        </div>

        <div className="pdp-details">
          <span className="eyebrow">{book.genre || "FEATURED BOOK"}</span>
          <h1 className="pdp-title">{book.title}</h1>
          <p className="byline">by {book.author}</p>

          <div className="pdp-price-box">
            <span className="pdp-price">{formatPrice(book.salePrice)}</span>
            {book.mrp > book.salePrice && (
              <span className="pdp-mrp-price">
                <span className="mrp-label">MRP</span> {formatPrice(book.mrp)}
              </span>
            )}
            {book.discount > 0 && (
              <span className="pdp-discount-pill">{book.discount}% OFF</span>
            )}
          </div>

          <p className="description">{book.description || `A quality-checked Books by Kilo edition of ${book.title}.`}</p>

          <div className="hero-actions pdp-actions">
            <Button className="cta" onClick={() => addCart(book)}>
              <FiShoppingCart /> Add to Cart • <b>{formatPrice(book.salePrice)}</b>
            </Button>
            <Button className={`secondary ${saved ? "saved" : ""}`} onClick={() => toggleList(book)}>
              {saved ? <FiCheck /> : <FiHeart />} {saved ? "In My List" : "Add to My List"}
            </Button>
          </div>

          <div className="pdp-guarantee-grid">
            <div><FiCheck /> 100% Authentic Quality-Checked</div>
            <div><FiCheck /> 7-Day Easy Replacement Guarantee</div>
            <div><FiCheck /> Fast Pan-India Delivery</div>
          </div>
        </div>
      </div>

      <div className="pdp-rec-section">
        <div className="pdp-rec-header">
          <div>
            <span className="pdp-rec-kicker">CURATED RECOMMENDATIONS</span>
            <h2>You Might Also Like</h2>
          </div>
          <div className="pdp-rec-tabs">
            <Button className={recFilter === "genre" ? "active" : ""} onClick={() => setRecFilter("genre")}>Same Genre</Button>
            <Button className={recFilter === "author" ? "active" : ""} onClick={() => setRecFilter("author")}>Same Author</Button>
          </div>
        </div>
        <div className="shelf-wrap">
          <Button
            className={`rail-arrow left ${recScrollState.left ? "available" : ""}`}
            disabled={!recScrollState.left}
            onClick={() => scrollRec(-1)}
            aria-label="Scroll recommendations left"
          >
            <FiChevronLeft />
          </Button>
          <div className="book-rail pdp-rec-rail" ref={recRailRef}>
            {recommendations.slice(0, 16).map((recBook) => (
              <BookCard key={`rec-${recBook.id}`} book={recBook} />
            ))}
            {!recommendations.length && <div className="empty">No other books found in this filter.</div>}
          </div>
          <Button
            className={`rail-arrow right ${recScrollState.right ? "available" : ""}`}
            disabled={!recScrollState.right}
            onClick={() => scrollRec(1)}
            aria-label="Scroll recommendations right"
          >
            <FiChevronRight />
          </Button>
        </div>
      </div>
    </section>
  );
}
