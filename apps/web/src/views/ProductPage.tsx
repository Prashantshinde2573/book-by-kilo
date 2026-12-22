"use client";
import { Button } from "@/components/ui/button";
import { useCatalogueBooks } from "@/features/catalogue/queries";
import type { Book } from "@bbk/shared";
import { useEffect, useMemo, useRef, useState } from "react";
import { useParams, useNavigate, Link } from "@/lib/navigation";
import { FiCheck, FiChevronLeft, FiChevronRight, FiHeart, FiShoppingCart, FiMinus, FiPlus, FiShield, FiRefreshCw, FiTruck, FiBookOpen, FiPackage } from "react-icons/fi";
import { getNormalizedBook, formatPrice } from "../data/books";
import { useAppContext } from "../context/AppContext";
import BookCard from "../components/BookCard";
import styles from "./ProductPage.module.css";

export default function ProductPage({ allBooks: initialBooks }: { allBooks: Book[] }) {
  const allBooks = useCatalogueBooks(initialBooks);
  const { id } = useParams();
  const navigate = useNavigate();
  const { addCart, updateCartQty, list, toggleList } = useAppContext();
  const [quantity, setQuantity] = useState(1);
  useEffect(() => { setQuantity(1); }, [id]);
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
    <section className={`pdp-page ${styles.page}`}>
      <div className={styles.topbar}>
        <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
          <Link to="/">Home</Link><span aria-hidden="true">/</span>
          <Link to={book.categories?.[0] ? `/category/${book.categories[0]}` : "/catalogue"}>{book.genre || "All Books"}</Link>
          <span aria-hidden="true">/</span><span aria-current="page">{book.title}</span>
        </nav>
        <Button className={styles.back} onClick={() => navigate(-1)}><FiChevronLeft /> Back</Button>
      </div>

      <div className={styles.layout}>
        <div className={styles.visual}>
          <img className={styles.cover} src={book.image} alt={`${book.title} by ${book.author}`} onError={event => { if (!event.currentTarget.src.endsWith("/brand/classic.webp")) event.currentTarget.src = "/brand/classic.webp"; }} />
        </div>
        <div className={styles.details}>
          <Link className={styles.category} to={book.categories?.[0] ? `/category/${book.categories[0]}` : "/catalogue"}>{book.genre || "FEATURED BOOK"}</Link>
          <h1 className={styles.title}>{book.title}</h1>
          <p className={styles.author}>by {book.author}</p>
          <div className={styles.metadata}>
            <span><FiBookOpen aria-hidden="true" />{book.binding}</span>
            <span><FiPackage aria-hidden="true" />{book.weight} {book.weightUnit}</span>
            {book.isBestseller && <span>Bestseller</span>}
          </div>
          <div className={styles.pricing}>
            <span className={styles.price}>{formatPrice(book.salePrice)}</span>
            {book.mrp > book.salePrice && <span className={styles.mrp}>MRP <s>{formatPrice(book.mrp)}</s></span>}
            {book.discount > 0 && <span className={styles.discount}>{book.discount}% OFF</span>}
          </div>
          <p className={styles.description}>{book.description || `A quality-checked Books by Kilo edition of ${book.title}.`}</p>
          <div className={styles.actions}>
            <div className={styles.quantity} role="group" aria-label="Book quantity">
              <Button aria-label="Decrease quantity" disabled={quantity === 1} onClick={() => setQuantity(value => Math.max(1, value - 1))}><FiMinus /></Button>
              <span aria-live="polite" aria-atomic="true">{quantity}</span>
              <Button aria-label="Increase quantity" disabled={quantity === 99} onClick={() => setQuantity(value => Math.min(99, value + 1))}><FiPlus /></Button>
            </div>
            <Button className={styles.add} onClick={() => { addCart(book); if (quantity > 1) updateCartQty(book.id, quantity - 1); }}><FiShoppingCart /> Add to Cart <span aria-hidden="true">·</span> {formatPrice(book.salePrice * quantity)}</Button>
            <Button className={styles.wishlist} aria-label={saved ? "In My List" : "Add to My List"} aria-pressed={saved} onClick={() => toggleList(book)}>{saved ? <FiCheck /> : <FiHeart />} {saved ? "In My List" : "Add to My List"}</Button>
          </div>
          <div className={styles.guarantees}>
            <div><FiShield aria-hidden="true" /><span><strong>100% Authentic</strong><small>Quality-Checked</small></span></div>
            <div><FiRefreshCw aria-hidden="true" /><span><strong>7-Day Easy</strong><small>Replacement Guarantee</small></span></div>
            <div><FiTruck aria-hidden="true" /><span><strong>Fast Pan-India</strong><small>Delivery</small></span></div>
          </div>
        </div>
      </div>

      <div className={styles.recommendations}>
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
