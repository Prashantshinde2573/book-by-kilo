"use client";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";
import { Link, useNavigate } from "@/lib/navigation";
import { FiCheck, FiMinus, FiPlus, FiShoppingCart, FiTrash2 } from "react-icons/fi";
import { getNormalizedBook, formatPrice } from "../data/books";
import { useAppContext } from "../context/AppContext";
import { formatEnvironmentalSavings } from "../utils/environmental";

export default function CartPage() {
  const { cart, cartTotals, updateCartQty, removeFromCart, clearCart } = useAppContext();
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Shopping Cart | Books By Kilo";
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const {
    totalCount,
    totalPrice,
    totalMrp,
    totalSavings,
    savingsPercent,
    totalWeight,
    totalEcoSavings,
  } = cartTotals;

  return (
    <div className="static-page">
      <div className="page-header-banner">
        <span className="catalog-kicker">YOUR SHOPPING CART</span>
        <h1 className="catalog-title">Cart</h1>
      </div>

      {!cart.length ? (
        <div className="category-not-found" style={{ padding: "60px var(--page-gutter)", textAlign: "center" }}>
          <div style={{ fontSize: "64px", marginBottom: "16px", opacity: 0.2 }}><FiShoppingCart /></div>
          <h3>Your cart is empty</h3>
          <p>Discover great books by weight and fill your stack!</p>
          <Link to="/catalogue" className="cta" style={{ display: "inline-flex", marginTop: "16px" }}>Explore Books</Link>
        </div>
      ) : (
        <div className="cart-page-layout">
          <div className="cart-page-items">
            {cart.map(({ id, book, quantity }) => {
              const normBook = getNormalizedBook(book);
              return (
                <div className="cart-item-row cart-page-row" key={id}>
                  <img
                    src={normBook.image}
                    alt={normBook.title}
                    className="cart-item-thumb cart-page-thumb"
                    onClick={() => navigate(`/product/${normBook.id}`)}
                    style={{ cursor: "pointer" }}
                    onError={(e) => {
                      e.currentTarget.src = "/brand/classic.webp";
                    }}
                  />
                  <div className="cart-item-info">
                    <strong
                      className="cart-item-title"
                      style={{ cursor: "pointer" }}
                      onClick={() => navigate(`/product/${normBook.id}`)}
                    >
                      {normBook.title}
                    </strong>
                    <span className="cart-item-author">
                      by {normBook.author} • <span className="checkout-binding-tag">{normBook.binding || "Paperback"}</span>
                    </span>
                    <div className="cart-item-price-row">
                      <span className="cart-item-sale-price">{formatPrice(normBook.salePrice)}</span>
                      {normBook.mrp > normBook.salePrice && (
                        <span className="cart-item-mrp">{formatPrice(normBook.mrp)}</span>
                      )}
                      {normBook.discount > 0 && (
                        <span className="cart-item-discount-badge">{normBook.discount}% OFF</span>
                      )}
                    </div>
                  </div>
                  <div className="cart-item-ctrl">
                    <div className="qty-picker">
                      <Button onClick={() => updateCartQty(id, -1)} aria-label="Decrease quantity"><FiMinus /></Button>
                      <span>{quantity}</span>
                      <Button onClick={() => updateCartQty(id, 1)} aria-label="Increase quantity"><FiPlus /></Button>
                    </div>
                    <span style={{ fontSize: "16px", fontWeight: 700, color: "var(--soft-red)" }}>
                      {formatPrice(normBook.salePrice * quantity)}
                    </span>
                    <Button className="trash-btn" onClick={() => removeFromCart(id)} title="Remove item"><FiTrash2 /></Button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="cart-page-summary">
            <h3>Order Summary</h3>
            <div className="cart-summary-line">
              <span>Original MRP</span>
              <span style={{ textDecoration: "line-through", color: "var(--color-tone-9ca3af)" }}>{formatPrice(totalMrp)}</span>
            </div>
            <div className="cart-summary-line">
              <span>Selling Price ({totalCount} items)</span>
              <strong>{formatPrice(totalPrice)}</strong>
            </div>

            {totalSavings > 0 && (
              <div className="cart-summary-line" style={{ color: "var(--color-tone-16a34a)", fontWeight: 700 }}>
                <span>You Save</span>
                <span>- {formatPrice(totalSavings)} ({savingsPercent}% OFF)</span>
              </div>
            )}

            <div className="cart-summary-line">
              <span>Total Book Weight</span>
              <span>{(totalWeight / 1000).toFixed(2)} kg</span>
            </div>

            {/* Environmental Saving */}
            <div className="cart-summary-line" style={{ background: "rgba(34, 197, 94, 0.08)", padding: "6px 10px", borderRadius: "6px", color: "var(--color-tone-15803d)", fontWeight: 600 }}>
              <span>🌱 Eco Saving</span>
              <span>{formatEnvironmentalSavings(totalEcoSavings)}</span>
            </div>

            <div className="cart-summary-line">
              <span>Shipping</span>
              <span style={{ color: "var(--color-tone-16a34a)", fontWeight: 700 }}>FREE</span>
            </div>

            <div className="cart-summary-line total" style={{ borderTop: "2px solid #e5e7eb", paddingTop: "12px", marginTop: "8px" }}>
              <span>Total Amount</span>
              <strong style={{ color: "var(--soft-red)", fontSize: "22px" }}>{formatPrice(totalPrice)}</strong>
            </div>

            <Button
              className="cta checkout-btn"
              style={{ width: "100%", marginTop: "16px" }}
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout
            </Button>
            <Button className="clear-cart-btn" style={{ width: "100%", marginTop: "8px" }} onClick={clearCart}>
              Clear Cart
            </Button>

            <div className="pdp-guarantee-grid" style={{ marginTop: "20px" }}>
              <div><FiCheck /> 100% Authentic</div>
              <div><FiCheck /> Cash on Delivery Available</div>
              <div><FiCheck /> Free Pan-India Delivery</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
