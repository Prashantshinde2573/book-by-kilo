"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { checkoutSchema } from "@bbk/shared";
import { useSchemaForm } from "@/lib/use-schema-form";
import { payOnline } from "@/features/checkout/payment";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "@/lib/navigation";
import {
  FiCheck,
  FiChevronLeft,
  FiChevronRight,
  FiCreditCard,
  FiDollarSign,
  FiGlobe,
  FiLock,
  FiMinus,
  FiPackage,
  FiPlus,
  FiShield,
  FiShoppingCart,
  FiTrash2,
  FiTruck,
} from "react-icons/fi";
import { getNormalizedBook, formatPrice } from "../data/books";
import { useAppContext } from "../context/AppContext";
import { formatEnvironmentalSavings } from "../utils/environmental";

export default function CheckoutPage() {
  const { cart, cartTotals, updateCartQty, removeFromCart, placeOrder, user, notify } = useAppContext();
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState("cod");
  const { form: formData, setForm: setFormData, methods } = useSchemaForm(checkoutSchema, {
    fullName: user?.name || "Guest Reader",
    email: user?.email || "reader@booksbykilo.in",
    phone: "9876543210",
    address: "Flat 402, Green Meadows, MG Road",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "400001",
    notes: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Checkout | Books By Kilo";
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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handlePlaceOrder = async () => {
    if (!cart.length) {
      notify("Your cart is empty!");
      return;
    }

    setSubmitting(true);

    let demoPayment = false;
    if (paymentMethod === "online") {
      try { demoPayment = (await payOnline(cart, formData)).demo; }
      catch (error) { notify(error instanceof Error ? error.message : "Payment could not be completed."); setSubmitting(false); return; }
    }
    const orderItems = cart.map((item) => {
      const norm = getNormalizedBook(item.book || item);
      return {
        id: norm.id,
        title: norm.title,
        author: norm.author,
        image: norm.image,
        salePrice: norm.salePrice,
        mrp: norm.mrp,
        weight: norm.weight,
        binding: norm.binding || "Paperback",
        environmentalSavingKg: norm.environmentalSavingKg,
        quantity: item.quantity,
      };
    });

    const orderPayload = {
      items: orderItems,
      totalCount,
      subtotal: totalPrice,
      totalMrp,
      totalSavings,
      savingsPercent,
      totalWeight,
      totalEcoSavings,
      shippingFee: 0,
      totalAmount: totalPrice,
      paymentMethod: paymentMethod === "cod" ? "Cash on Delivery (COD)" : "Online Payment (UPI / Cards)",
      paymentStatus: paymentMethod === "cod" ? "Pending on Delivery (COD)" : demoPayment ? "Demo — no payment collected" : "Paid (Online)",
      orderStatus: "Confirmed",
      shippingAddress: { ...formData },
    };

    setTimeout(() => {
      const placed = placeOrder(orderPayload);
      setSubmitting(false);
      navigate("/orders", { state: { newOrderId: placed.id } });
    }, 600);
  };

  if (!cart.length) {
    return (
      <div className="static-page">
        <div className="page-header-banner">
          <h1 className="catalog-title">Checkout</h1>
        </div>
        <div className="category-not-found" style={{ padding: "60px var(--page-gutter)", textAlign: "center" }}>
          <div style={{ fontSize: "64px", marginBottom: "16px", opacity: 0.2 }}><FiPackage /></div>
          <h3>Your cart is empty</h3>
          <p>You need to add books to your cart before proceeding to checkout.</p>
          <Link to="/catalogue" className="cta" style={{ display: "inline-flex", marginTop: "16px" }}>
            Explore Catalogue
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      {/* Editorial Page Header — Full-width matching All Books / Catalogue page */}
      <div className="page-header-banner">
        <span className="catalog-kicker">CHECKOUT</span>
        <h1 className="catalog-title">Complete Your Order</h1>
        <p className="catalog-desc">
          Enter your delivery details and choose your preferred payment method to finalize your purchase.
        </p>
      </div>

      <div className="checkout-page-container">
        <div className="checkout-sub-nav">
          <Link to="/cart" className="checkout-back-link">
            <FiChevronLeft /> Back to Cart
          </Link>
        </div>

        <div className="checkout-main-grid">
        {/* Left Column: Delivery Details & Payment Method */}
        <div className="checkout-form-column">
          <form onSubmit={methods.handleSubmit(handlePlaceOrder, (invalid) => { setErrors(Object.fromEntries(Object.entries(invalid).map(([key, error]) => [key, error?.message || "Required"]))); notify("Please fill all required delivery details."); })} id="checkout-form">
            {/* Step 1: Delivery Address */}
            <div className="checkout-card">
              <div className="checkout-card-header">
                <span className="checkout-step-badge">1</span>
                <div>
                  <h2 className="checkout-card-title">Delivery Address</h2>
                  <p className="checkout-card-subtitle">Where should we deliver your books?</p>
                </div>
              </div>

              <div className="checkout-form-grid">
                <div className="checkout-field span-full">
                  <Label htmlFor="fullName">
                    Full Name <span className="req">*</span>
                  </Label>
                  <Input
                    type="text"
                    id="fullName"
                    name="fullName"
                    placeholder="Enter full name"
                    value={formData.fullName}
                    onChange={handleChange}
                    className={errors.fullName ? "input-error" : ""}
                  />
                  {errors.fullName && <span className="error-text">{errors.fullName}</span>}
                </div>

                <div className="checkout-field span-half">
                  <Label htmlFor="email">
                    Email Address <span className="req">*</span>
                  </Label>
                  <Input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className={errors.email ? "input-error" : ""}
                  />
                  {errors.email && <span className="error-text">{errors.email}</span>}
                </div>

                <div className="checkout-field span-half">
                  <Label htmlFor="phone">
                    Mobile Phone <span className="req">*</span>
                  </Label>
                  <Input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="10-digit mobile number"
                    value={formData.phone}
                    onChange={handleChange}
                    className={errors.phone ? "input-error" : ""}
                  />
                  {errors.phone && <span className="error-text">{errors.phone}</span>}
                </div>

                <div className="checkout-field span-full">
                  <Label htmlFor="address">
                    Street Address &amp; House / Flat No. <span className="req">*</span>
                  </Label>
                  <Input
                    type="text"
                    id="address"
                    name="address"
                    placeholder="House / Flat / Block No., Street Name, Area"
                    value={formData.address}
                    onChange={handleChange}
                    className={errors.address ? "input-error" : ""}
                  />
                  {errors.address && <span className="error-text">{errors.address}</span>}
                </div>

                <div className="checkout-field span-third">
                  <Label htmlFor="city">
                    City <span className="req">*</span>
                  </Label>
                  <Input
                    type="text"
                    id="city"
                    name="city"
                    placeholder="City"
                    value={formData.city}
                    onChange={handleChange}
                    className={errors.city ? "input-error" : ""}
                  />
                  {errors.city && <span className="error-text">{errors.city}</span>}
                </div>

                <div className="checkout-field span-third">
                  <Label htmlFor="state">
                    State <span className="req">*</span>
                  </Label>
                  <Input
                    type="text"
                    id="state"
                    name="state"
                    placeholder="State"
                    value={formData.state}
                    onChange={handleChange}
                    className={errors.state ? "input-error" : ""}
                  />
                  {errors.state && <span className="error-text">{errors.state}</span>}
                </div>

                <div className="checkout-field span-third">
                  <Label htmlFor="pincode">
                    PIN Code <span className="req">*</span>
                  </Label>
                  <Input
                    type="text"
                    id="pincode"
                    name="pincode"
                    maxLength={6}
                    placeholder="6-digit PIN"
                    value={formData.pincode}
                    onChange={handleChange}
                    className={errors.pincode ? "input-error" : ""}
                  />
                  {errors.pincode && <span className="error-text">{errors.pincode}</span>}
                </div>
              </div>
            </div>

            {/* Step 2: Payment Method (COD + Online) */}
            <div className="checkout-card" style={{ marginTop: "24px" }}>
              <div className="checkout-card-header">
                <span className="checkout-step-badge">2</span>
                <div>
                  <h2 className="checkout-card-title">Payment Method</h2>
                  <p className="checkout-card-subtitle">Choose your preferred payment mode</p>
                </div>
              </div>

              <div className="checkout-payment-options">
                {/* Cash on Delivery (COD) Option */}
                <Label
                  className={`payment-option-card ${paymentMethod === "cod" ? "selected" : ""}`}
                  onClick={() => setPaymentMethod("cod")}
                >
                  <div className="payment-radio-wrap">
                    <Input
                      type="radio"
                      name="payment-method"
                      value="cod"
                      checked={paymentMethod === "cod"}
                      onChange={() => setPaymentMethod("cod")}
                    />
                    <span className="payment-custom-radio" />
                  </div>
                  <div className="payment-option-info">
                    <div className="payment-title-row">
                      <FiDollarSign className="payment-method-icon" />
                      <strong className="payment-name">Cash on Delivery (COD)</strong>
                      <span className="payment-badge cod-badge">Popular</span>
                    </div>
                    <p className="payment-desc">
                      Pay easily via Cash or UPI at your doorstep upon package arrival. No convenience fee.
                    </p>
                  </div>
                </Label>

                {/* Online Payment (Prepaid) Option */}
                <Label
                  className={`payment-option-card ${paymentMethod === "online" ? "selected" : ""}`}
                  onClick={() => setPaymentMethod("online")}
                >
                  <div className="payment-radio-wrap">
                    <Input
                      type="radio"
                      name="payment-method"
                      value="online"
                      checked={paymentMethod === "online"}
                      onChange={() => setPaymentMethod("online")}
                    />
                    <span className="payment-custom-radio" />
                  </div>
                  <div className="payment-option-info">
                    <div className="payment-title-row">
                      <FiCreditCard className="payment-method-icon" />
                      <strong className="payment-name">Online Payment (UPI, Cards, NetBanking)</strong>
                      <span className="payment-badge online-badge">Instant</span>
                    </div>
                    <p className="payment-desc">
                      Secure checkout with Google Pay, PhonePe, Paytm, Debit/Credit Card or NetBanking.
                    </p>
                  </div>
                </Label>
              </div>

              {paymentMethod === "cod" && (
                <div className="cod-notice-box">
                  <FiCheck className="cod-check-icon" />
                  <span>
                    Cash on Delivery is <strong>enabled and free</strong> for this order. You will pay{" "}
                    <strong>{formatPrice(totalPrice)}</strong> upon delivery.
                  </span>
                </div>
              )}
            </div>

            {/* Desktop Place Order Button */}
            <div className="checkout-desktop-submit-wrap">
              <Button
                type="submit"
                disabled={submitting}
                className="cta checkout-submit-btn"
              >
                <FiShoppingCart /> {submitting ? "Placing Order..." : <>Place Order • <b>{formatPrice(totalPrice)}</b></>}
              </Button>
              <div className="checkout-trust-icons">
                <span><FiShield /> 100% Secure Checkout</span>
                <span><FiTruck /> Pan-India Express Delivery</span>
                <span><FiLock /> Encrypted Payment Data</span>
              </div>
            </div>
          </form>
        </div>

        {/* Right Column: Order Summary, Dynamic Savings & Environmental Impact */}
        <div className="checkout-sidebar-column">
          {/* Order Summary Card */}
          <div className="checkout-summary-card">
            <h3 className="checkout-summary-heading">Order Summary</h3>

            {/* Book Items List with dynamic qty picker */}
            <div className="checkout-items-list">
              {cart.map(({ id, book, quantity }) => {
                const normBook = getNormalizedBook(book);
                const itemSavings = Math.max(0, (normBook.mrp - normBook.salePrice) * quantity);
                const itemEcoSaving = (normBook.environmentalSavingKg || 0.3) * quantity;

                return (
                  <div className="checkout-item-row" key={id}>
                    <img
                      src={normBook.image}
                      alt={normBook.title}
                      className="checkout-item-thumb"
                      onError={(e) => {
                        e.currentTarget.src = "/brand/classic.webp";
                      }}
                    />
                    <div className="checkout-item-details">
                      <span className="checkout-item-title">{normBook.title}</span>
                      <span className="checkout-item-byline">
                        by {normBook.author} • <span className="checkout-binding-tag">{normBook.binding}</span>
                      </span>

                      {/* Pricing with MRP & Selling Price */}
                      <div className="checkout-item-pricing">
                        <span className="checkout-item-selling">{formatPrice(normBook.salePrice)}</span>
                        {normBook.mrp > normBook.salePrice && (
                          <span className="checkout-item-mrp">{formatPrice(normBook.mrp)}</span>
                        )}
                        {normBook.discount > 0 && (
                          <span className="checkout-item-discount-tag">{normBook.discount}% OFF</span>
                        )}
                      </div>

                      {/* Item-level eco saving */}
                      <div className="checkout-item-eco">
                        🌱 Eco saving: <strong>{formatEnvironmentalSavings(itemEcoSaving)}</strong>
                      </div>

                      {/* Quantity picker */}
                      <div className="checkout-item-ctrl-row">
                        <div className="checkout-qty-picker">
                          <Button
                            type="button"
                            onClick={() => updateCartQty(id, -1)}
                            aria-label="Decrease quantity"
                          >
                            <FiMinus />
                          </Button>
                          <span>{quantity}</span>
                          <Button
                            type="button"
                            onClick={() => updateCartQty(id, 1)}
                            aria-label="Increase quantity"
                          >
                            <FiPlus />
                          </Button>
                        </div>
                        <Button
                          type="button"
                          className="checkout-remove-btn"
                          onClick={() => removeFromCart(id)}
                          title="Remove item"
                        >
                          <FiTrash2 /> Remove
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Price Calculations Breakdown */}
            <div className="checkout-pricing-breakdown">
              {/* Original MRP */}
              <div className="checkout-calc-line">
                <span>Original MRP ({totalCount} items)</span>
                <span className="checkout-calc-mrp">{formatPrice(totalMrp)}</span>
              </div>

              {/* Current / Selling Price */}
              <div className="checkout-calc-line">
                <span>Selling Price</span>
                <strong>{formatPrice(totalPrice)}</strong>
              </div>

              {/* Dynamic Customer Savings Highlight */}
              {totalSavings > 0 && (
                <div className="checkout-calc-line savings-highlight">
                  <span>You Save</span>
                  <strong className="savings-amount-text">
                    - {formatPrice(totalSavings)} ({savingsPercent}% OFF)
                  </strong>
                </div>
              )}

              {/* Total Weight */}
              <div className="checkout-calc-line">
                <span>Total Book Weight</span>
                <span>{(totalWeight / 1000).toFixed(2)} kg</span>
              </div>

              {/* Shipping */}
              <div className="checkout-calc-line">
                <span>Shipping &amp; Handling</span>
                <span className="free-shipping-tag">FREE</span>
              </div>

              {/* Grand Total */}
              <div className="checkout-total-divider" />
              <div className="checkout-calc-line grand-total-line">
                <div>
                  <strong>Total Amount</strong>
                  <small className="tax-inclusive-tag">Inclusive of all taxes</small>
                </div>
                <strong className="grand-total-price">{formatPrice(totalPrice)}</strong>
              </div>
            </div>

            {/* Environmental Impact Card — Matching Reference Layout */}
            <div className="checkout-environmental-card">
              <img
                src="/brand/forest.jpg"
                alt="Environmental Impact Background"
                className="eco-card-bg-img"
                aria-hidden="true"
              />
              <div className="eco-card-gradient-overlay" aria-hidden="true" />
              
              <div className="eco-card-content">
                <div className="eco-top-tag">
                  <span>climate action</span>
                </div>

                <div className="eco-bottom-block">
                  <h3 className="eco-main-headline">Your Environmental Impact</h3>
                  
                  <p className="eco-main-description">
                    By purchasing these pre-loved books instead of newly printed editions, your order saves approximately{" "}
                    <strong className="eco-dynamic-weight">{formatEnvironmentalSavings(totalEcoSavings)}</strong> of virgin wood pulp and reduces landfill waste.
                  </p>

                  <div className="eco-program-link">
                    <span>ENVIRONMENTAL SAVING • {formatEnvironmentalSavings(totalEcoSavings).toUpperCase()}</span>
                    <FiChevronRight className="eco-link-chevron" />
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Submit Button (Sticky at bottom) */}
            <div className="checkout-mobile-submit-wrap">
              <Button
                type="submit"
                form="checkout-form"
                disabled={submitting}
                className="cta checkout-submit-btn"
              >
                <FiShoppingCart /> {submitting ? "Placing Order..." : <>Place Order • <b>{formatPrice(totalPrice)}</b></>}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);
}
