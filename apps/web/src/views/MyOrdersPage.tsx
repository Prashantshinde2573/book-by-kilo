"use client";
import { useEffect } from "react";
import { Link, useLocation } from "@/lib/navigation";
import {
  FiCheckCircle,
  FiClock,
  FiGlobe,
  FiMapPin,
  FiPackage,
  FiShoppingBag,
  FiTruck,
  FiArrowRight,
} from "react-icons/fi";
import { formatPrice } from "../data/books";
import { useAppContext } from "../context/AppContext";
import { formatEnvironmentalSavings } from "../utils/environmental";

export default function MyOrdersPage() {
  const { orders, user } = useAppContext();
  const location = useLocation();
  const newOrderId = location.state?.newOrderId;

  useEffect(() => {
    document.title = "My Orders | Books By Kilo";
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const formatDate = (isoString: string) => {
    if (!isoString) return "Recently Placed";
    try {
      const d = new Date(isoString);
      return d.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return isoString;
    }
  };

  return (
    <div className="my-orders-page">
      {/* Editorial Page Header — Full-width matching All Books / Catalogue page */}
      <div className="page-header-banner">
        <span className="catalog-kicker">ACCOUNT OVERVIEW</span>
        <h1 className="catalog-title">My Orders</h1>
        <p className="catalog-desc">
          Track, review, and view details of all your previous Books by Kilo orders.
        </p>
      </div>

      <div className="orders-container">
        {/* Success Alert Banner when redirected from newly placed order */}
        {newOrderId && (
          <div className="order-success-banner">
            <FiCheckCircle className="order-success-icon" />
            <div>
              <h3>Thank you! Your order has been placed successfully.</h3>
              <p>
                Order ID <strong>#{newOrderId}</strong> has been received and is being prepared for dispatch.
              </p>
            </div>
          </div>
        )}

        {/* Empty State when no orders exist */}
        {!orders || orders.length === 0 ? (
          <div className="orders-empty-state">
            <div className="orders-empty-icon">
              <FiPackage />
            </div>
            <h2>No Orders Placed Yet</h2>
            <p>
              You haven't placed any book orders yet. Explore our curated stacks and get pre-loved books by weight delivered straight to your door!
            </p>
            <div className="orders-empty-actions">
              <Link to="/catalogue" className="cta orders-browse-btn">
                <FiShoppingBag /> Browse All Books
              </Link>
              <Link to="/surprise-stack" className="secondary orders-surprise-btn">
                Explore Surprise Stacks <FiArrowRight />
              </Link>
            </div>
          </div>
        ) : (
          <div className="orders-list">
            <div className="orders-count-header">
              <span>
                Showing <strong>{orders.length}</strong> {orders.length === 1 ? "order" : "orders"}
              </span>
            </div>

            {orders.map((order) => {
              const isCod =
                order.paymentMethod?.toLowerCase().includes("cash") ||
                order.paymentMethod?.toLowerCase().includes("cod");

              return (
                <div className="order-card" key={order.id}>
                  {/* Order Top Bar: ID, Date, Status Badges */}
                  <div className="order-card-topbar">
                    <div className="order-id-date-block">
                      <div className="order-id-row">
                        <span className="order-id-label">ORDER ID:</span>
                        <strong className="order-id-value">#{order.id}</strong>
                      </div>
                      <span className="order-date-text">
                        <FiClock style={{ verticalAlign: "-1px", marginRight: "4px" }} />
                        {formatDate(order.date)}
                      </span>
                    </div>

                    <div className="order-badges-group">
                      <span
                        className={`order-status-pill status-${(order.orderStatus || "Confirmed")
                          .toLowerCase()
                          .replace(/\s+/g, "-")}`}
                      >
                        <FiCheckCircle /> {order.orderStatus || "Confirmed"}
                      </span>

                      <span
                        className={`payment-status-pill ${
                          isCod ? "payment-pending-cod" : "payment-paid"
                        }`}
                      >
                        {order.paymentStatus || (isCod ? "Pending (COD)" : "Paid (Online)")}
                      </span>
                    </div>
                  </div>

                  {/* Order Items List */}
                  <div className="order-items-grid">
                    {order.items?.map((item, idx) => (
                      <div className="order-item-card" key={item.id || idx}>
                        <img
                          src={item.image}
                          alt={item.title}
                          className="order-item-image"
                          onError={(e) => {
                            e.currentTarget.src = "/brand/classic.webp";
                          }}
                        />
                        <div className="order-item-content">
                          <Link to={`/product/${item.id}`} className="order-item-title-link">
                            {item.title}
                          </Link>
                          <span className="order-item-author">
                            by {item.author} • <span className="checkout-binding-tag">{item.binding || "Paperback"}</span>
                          </span>

                          <div className="order-item-meta-row">
                            <span className="order-item-qty">Qty: <strong>{item.quantity}</strong></span>
                            <span className="order-item-price">
                              {formatPrice(item.salePrice * item.quantity)}
                            </span>
                            {item.mrp > item.salePrice && (
                              <span className="order-item-mrp-strike">
                                {formatPrice(item.mrp * item.quantity)}
                              </span>
                            )}
                          </div>

                          {item.environmentalSavingKg && (
                            <span className="order-item-eco-pill">
                              🌱 {formatEnvironmentalSavings(item.environmentalSavingKg * item.quantity)} saved
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Order Summary & Delivery Details Footer */}
                  <div className="order-card-footer">
                    {/* Shipping Address */}
                    {order.shippingAddress && (
                      <div className="order-shipping-summary">
                        <span className="order-footer-title">
                          <FiMapPin /> Delivery Address
                        </span>
                        <p className="order-address-text">
                          <strong>{order.shippingAddress.fullName}</strong> ({order.shippingAddress.phone})<br />
                          {order.shippingAddress.address}, {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}
                        </p>
                      </div>
                    )}

                    {/* Financial & Environmental Breakdown */}
                    <div className="order-financial-summary">
                      <div className="order-summary-row">
                        <span>Original MRP:</span>
                        <span style={{ textDecoration: "line-through", color: "var(--color-tone-9ca3af)" }}>
                          {formatPrice(order.totalMrp || order.subtotal)}
                        </span>
                      </div>

                      {order.totalSavings > 0 && (
                        <div className="order-summary-row savings-row">
                          <span>Total Savings:</span>
                          <strong>- {formatPrice(order.totalSavings)} ({order.savingsPercent}% OFF)</strong>
                        </div>
                      )}

                      {order.totalEcoSavings > 0 && (
                        <div className="order-summary-row eco-row">
                          <span>🌱 Environmental Saving:</span>
                          <strong>{formatEnvironmentalSavings(order.totalEcoSavings)}</strong>
                        </div>
                      )}

                      <div className="order-summary-row">
                        <span>Payment Method:</span>
                        <span>{order.paymentMethod || "Cash on Delivery (COD)"}</span>
                      </div>

                      <div className="order-summary-row order-total-row">
                        <span>Grand Total:</span>
                        <strong className="order-grand-total">{formatPrice(order.totalAmount)}</strong>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
