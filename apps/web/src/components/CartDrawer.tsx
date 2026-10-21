"use client";
import { Button } from "@/components/ui/button";
import { FiMinus, FiPlus, FiShoppingCart, FiTrash2, FiX } from "react-icons/fi";
import { useNavigate } from "@/lib/navigation";
import { getNormalizedBook, formatPrice } from "../data/books";
import { useAppContext } from "../context/AppContext";

export default function CartDrawer() {
  const { cart, cartTotals, cartOpen, setCartOpen, updateCartQty, removeFromCart, clearCart } = useAppContext();
  const navigate = useNavigate();

  const { totalCount, totalPrice, totalMrp, totalSavings, savingsPercent } = cartTotals;

  if (!cartOpen) return null;

  return (
    <div className="cart-drawer-overlay" onClick={() => setCartOpen(false)}>
      <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="cart-drawer-header">
          <div className="cart-drawer-title">
            <FiShoppingCart />
            <h3>Your Cart</h3>
            <span className="cart-badge-count">{totalCount} {totalCount === 1 ? "item" : "items"}</span>
          </div>
          <Button className="cart-close-btn" onClick={() => setCartOpen(false)} aria-label="Close cart"><FiX /></Button>
        </div>

        <div className="cart-drawer-body">
          {!cart.length ? (
            <div className="cart-empty">
              <div className="cart-empty-icon"><FiShoppingCart /></div>
              <h4>Your cart is empty</h4>
              <p>Discover great books by weight and fill your stack!</p>
              <Button className="cta" onClick={() => { setCartOpen(false); navigate("/catalogue"); }}>Explore Books</Button>
            </div>
          ) : (
            <div className="cart-items-list">
              {cart.map(({ id, book, quantity }) => {
                const normBook = getNormalizedBook(book);
                return (
                  <div className="cart-item-row" key={id}>
                    <img
                      src={normBook.image}
                      alt={normBook.title}
                      className="cart-item-thumb"
                      onError={(e) => {
                        e.currentTarget.src = "/brand/classic.webp";
                      }}
                    />
                    <div className="cart-item-info">
                      <strong className="cart-item-title">{normBook.title}</strong>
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
                      <Button className="trash-btn" onClick={() => removeFromCart(id)} title="Remove item" aria-label="Remove item"><FiTrash2 /></Button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-drawer-footer">
            {totalSavings > 0 && (
              <div className="cart-summary-line" style={{ color: "var(--color-tone-16a34a)", fontSize: "13px", fontWeight: 600 }}>
                <span>Total Savings:</span>
                <span>{formatPrice(totalSavings)} ({savingsPercent}% OFF)</span>
              </div>
            )}
            <div className="cart-summary-line total">
              <span>Total Payable</span>
              <strong>{formatPrice(totalPrice)}</strong>
            </div>
            <Button
              className="cta checkout-btn"
              onClick={() => {
                setCartOpen(false);
                navigate("/checkout");
              }}
            >
              Proceed to Checkout • {formatPrice(totalPrice)}
            </Button>
            <Button
              className="clear-cart-btn"
              style={{ marginTop: "6px" }}
              onClick={() => {
                setCartOpen(false);
                navigate("/cart");
              }}
            >
              View Full Cart Details
            </Button>
          </div>
        )}
      </aside>
    </div>
  );
}
