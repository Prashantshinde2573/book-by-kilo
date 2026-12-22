"use client";
import { useEffect, useState } from "react";
import { Link, useLocation } from "@/lib/navigation";
import { FiCheckCircle, FiClock, FiMapPin, FiPackage, FiShoppingBag, FiArrowRight, FiChevronDown, FiFileText } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { NativeSelect } from "@/components/ui/native-select";
import { formatPrice } from "../data/books";
import { useAppContext } from "../context/AppContext";
import { formatEnvironmentalSavings } from "../utils/environmental";
import OrderDetailsModal from "./OrderDetailsModal";
import styles from "./MyOrdersPage.module.css";

export default function MyOrdersPage() {
  const { orders } = useAppContext();
  const location = useLocation();
  const newOrderId = location.state?.newOrderId;
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);
  const openOrder = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setSelectedOrder(id);
  };
  const [sort, setSort] = useState("latest");
  const [tracking, setTracking] = useState<string | null>(null);
  useEffect(() => {
    document.title = "My Orders | Books By Kilo";
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);
  const sortedOrders = [...orders].sort((a, b) => {
    const difference = (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0);
    return sort === "latest" ? difference : -difference;
  });
  const formatDate = (value: string) => {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? "Recently Placed" : date.toLocaleDateString("en-IN", {
      day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit",
    });
  };
  return (
    <div className={styles.page}>
      {selectedOrder && <OrderDetailsModal orderId={selectedOrder} onClose={() => setSelectedOrder(null)} />}
      <div className="page-header-banner">
        <span className="catalog-kicker">ACCOUNT OVERVIEW</span>
        <h1 className="catalog-title">My Orders</h1>
        <p className="catalog-desc">Track, review, and view details of all your previous Books by Kilo orders.</p>
      </div>
      <div className={styles.container}>
        {newOrderId && <div className={styles.success} role="status"><FiCheckCircle /><div><h3>Thank you! Your order has been placed successfully.</h3><p>Order ID <strong>#{newOrderId}</strong> has been received and is being prepared for dispatch.</p></div></div>}
        {!orders.length ? (
          <div className={styles.empty}><FiPackage size={44} /><h2>No Orders Placed Yet</h2><p>You haven't placed any book orders yet. Explore our curated stacks and get pre-loved books by weight delivered straight to your door!</p><div className={styles.emptyActions}><Link to="/catalogue" className={styles.primary}><FiShoppingBag /> Browse All Books</Link><Link to="/surprise-stack" className={styles.secondary}>Explore Surprise Stacks <FiArrowRight /></Link></div></div>
        ) : <>
          <div className={styles.toolbar}><span>Showing <strong>{orders.length}</strong> {orders.length === 1 ? "order" : "orders"}</span><label className={styles.sort}><span className={styles.srOnly}>Sort orders</span><NativeSelect aria-label="Sort orders" value={sort} onChange={event => setSort(event.target.value)}><option value="latest">Latest Orders</option><option value="oldest">Oldest Orders</option></NativeSelect><FiChevronDown aria-hidden="true" /></label></div>
          <div className={styles.list}>{sortedOrders.map((order, index) => {
            const isOpen = order.id === newOrderId || index === 0;
            const isCod = /cash|cod/i.test(order.paymentMethod || "");
            const status = order.orderStatus || "Confirmed";
            const paymentStatus = order.paymentStatus || (isCod ? "Pending (COD)" : "Paid (Online)");
            const paid = /^paid\b/i.test(paymentStatus);
            const cancelled = /cancel|fail/i.test(status);
            const panelId = `order-panel-${encodeURIComponent(order.id)}`;
            return <article className={styles.card} key={order.id}>
              <Link to={`/orders/${encodeURIComponent(order.id)}`} onClick={event => openOrder(event, order.id)} aria-haspopup="dialog" className={`${styles.header} ${isOpen ? styles.headerOpen : ""}`}>
                <span className={styles.package}><FiPackage aria-hidden="true" /></span>
                <span className={styles.identity}><strong>Order ID: #{order.id}</strong><span><FiClock aria-hidden="true" />{formatDate(order.date)}</span></span>
                <span className={styles.badges}><span className={`${styles.status} ${cancelled ? styles.neutral : styles.confirmed}`}><FiCheckCircle aria-hidden="true" />{status}</span>{isOpen && <span className={`${styles.status} ${paid ? styles.confirmed : styles.pending}`}>{paymentStatus}</span>}</span>
                <span className={styles.expand}>{!isOpen && <span>View Details</span>}<FiArrowRight aria-hidden="true" /></span>
              </Link>
              <div id={panelId} hidden={!isOpen}>
                <div className={styles.items}>{order.items.map((item, itemIndex) => <div className={styles.item} key={`${item.id}-${itemIndex}`}>
                  <Link to={`/product/${item.id}`} className={styles.cover}><img src={item.image} alt={item.title} onError={event => { if (!event.currentTarget.src.endsWith("/brand/classic.webp")) event.currentTarget.src = "/brand/classic.webp"; }} /></Link>
                  <div className={styles.book}><Link to={`/product/${item.id}`}>{item.title}</Link><span>by {item.author} <span aria-hidden="true">·</span> {item.binding || "Paperback"}</span>{!!item.environmentalSavingKg && <small>{formatEnvironmentalSavings(item.environmentalSavingKg * item.quantity)} saved</small>}</div>
                  <span className={styles.quantity}>Qty: {item.quantity}</span><span className={styles.price}>{formatPrice(item.salePrice * item.quantity)}</span><span className={styles.mrp}>{item.mrp > item.salePrice ? formatPrice(item.mrp * item.quantity) : ""}</span>
                </div>)}</div>
                <div className={styles.footer}>
                  <div className={styles.address}><FiMapPin aria-hidden="true" /><div><h3>Delivery Address</h3>{order.shippingAddress && <p><strong>{order.shippingAddress.fullName}</strong> ({order.shippingAddress.phone})<br />{order.shippingAddress.address}<br />{order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}</p>}</div></div>
                  <dl className={styles.summary}><div><dt>Original MRP:</dt><dd className={styles.mrp}>{formatPrice(order.totalMrp || order.subtotal)}</dd></div>{order.totalSavings > 0 && <div className={styles.savings}><dt>Total Savings:</dt><dd>- {formatPrice(order.totalSavings)} ({order.savingsPercent}% OFF)</dd></div>}<div><dt>Payment Method:</dt><dd>{order.paymentMethod || "Cash on Delivery (COD)"}</dd></div><div className={styles.total}><dt>Grand Total:</dt><dd>{formatPrice(order.totalAmount)}</dd></div>{order.totalEcoSavings > 0 && <div className={styles.eco}><dt>Environmental Saving:</dt><dd>{formatEnvironmentalSavings(order.totalEcoSavings)}</dd></div>}</dl>
                  <div className={styles.actions}><Button className={styles.primary} aria-expanded={tracking === order.id} onClick={() => setTracking(tracking === order.id ? null : order.id)}><FiMapPin />Track Order</Button><Link className={styles.secondary} to={`/orders/${encodeURIComponent(order.id)}`} onClick={event => openOrder(event, order.id)} aria-haspopup="dialog"><FiFileText />Order Details</Link></div>
                </div>
                {tracking === order.id && <div className={styles.info} role="status"><strong>Order status: {status}</strong><p>No live courier tracking is available for this order. Your current recorded order status is shown above.</p></div>}
              </div>
            </article>;
          })}</div>
        </>}
      </div>
    </div>
  );
}
