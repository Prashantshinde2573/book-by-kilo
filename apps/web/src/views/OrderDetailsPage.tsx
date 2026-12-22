"use client";
import { FiClock, FiCheckCircle, FiPackage, FiCalendar, FiCreditCard, FiTruck, FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Link } from "@/lib/navigation";
import { useAppContext } from "@/context/AppContext";
import { formatPrice } from "@/data/books";
import { formatEnvironmentalSavings } from "@/utils/environmental";
import styles from "./OrderDetailsPage.module.css";

export default function OrderDetailsPage({ orderId, onClose }: { orderId: string; onClose?: () => void }) {
  const { orders, hydrated } = useAppContext();
  const order = orders.find(item => item.id === orderId);
  if (!hydrated) return <section className={styles.page} aria-busy="true"><p role="status">Loading order details…</p></section>;
  if (!order) return <section className={styles.page}><Link className={styles.back} to="/orders"><FiArrowLeft /> My Orders</Link><div className={styles.card}><h1 className={styles.title}>Order not found</h1><p>This order is not available in this browser’s saved order history.</p><Link className={styles.secondary} to="/orders">Return to My Orders <FiArrowRight /></Link></div></section>;
  const isCod = /cash|cod/i.test(order.paymentMethod);
  const paid = /^paid\b/i.test(order.paymentStatus);
  const cancelled = /cancel|fail|refund|return/i.test(order.orderStatus);
  const delivered = /delivered/i.test(order.orderStatus);
  const waiting = !isCod && !paid && !cancelled && !/demo/i.test(order.paymentStatus);
  const headline = cancelled ? `Order ${order.orderStatus.toLowerCase()}` : delivered ? "Your order has been delivered" : waiting ? "Order is waiting for payment" : paid ? "Payment received" : "Order confirmed";
  const date = new Date(order.date);
  const formattedDate = Number.isNaN(date.getTime()) ? "Date unavailable" : date.toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
  const address = order.shippingAddress;
  const status = order.orderStatus.toLowerCase().trim();
  const terminal = /cancel|fail|refund|return/.test(status);
  const stages = ["Order placed", "Confirmed", "Processing", "Shipped", "Out for delivery", "Delivered"];
  const current = terminal ? -1 : /delivered/.test(status) ? 5 : /out.?for.?delivery/.test(status) ? 4 : /shipped|dispatch|transit/.test(status) ? 3 : /processing|packing|packed|preparing/.test(status) ? 2 : /confirmed|accepted/.test(status) ? 1 : 0;
  return <section className={onClose ? styles.modalContent : styles.page}>
    {!onClose && <nav className={styles.breadcrumbs} aria-label="Breadcrumb"><Link to="/">Home</Link><span aria-hidden="true">/</span><Link to="/orders">My Orders</Link><span aria-hidden="true">/</span><span aria-current="page">Order #{order.id}</span></nav>}
    <div className={styles.heading}>{!onClose && <h1 className={styles.title}>Order Details</h1>}<span className={styles.orderId}>Order ID: <strong>#{order.id}</strong></span></div>
    <section className={styles.progress} aria-labelledby="order-progress-title">
      <div className={styles.progressHeading}><h2 id="order-progress-title">Order progress</h2><span className={styles.badge}>{order.orderStatus}</span></div>
      <ol className={styles.timeline}>{stages.map((stage, index) => {
        const active = index === current;
        const complete = (terminal && index === 0) || index < current || (index === 5 && current === 5);
        return <li key={stage} className={complete ? styles.stepComplete : active ? styles.stepCurrent : styles.stepPending} aria-current={active ? "step" : undefined}>
          <span className={styles.stepIcon} aria-hidden="true">{complete ? <FiCheckCircle /> : index === 0 ? <FiCalendar /> : index > 2 ? <FiTruck /> : <FiPackage />}</span>
          <div><strong>{stage}</strong><small>{index === 0 ? formattedDate : active ? "Current stage" : complete ? "Completed stage" : terminal ? "Not confirmed" : "Not yet recorded"}</small></div>
        </li>;
      })}</ol>
      <p className={styles.progressNote}>{terminal ? `Journey stopped: ${order.orderStatus}.` : "Progress is based on your saved order status; individual shipment timestamps are not available."}</p>
    </section>
    <div className={styles.layout}>
      <div className={styles.main}>
        <section className={`${styles.card} ${styles.statusCard}`} aria-labelledby="order-status-heading">
          <div className={styles.statusContent}><span className={`${styles.statusIcon} ${waiting ? styles.waiting : ""}`}>{waiting ? <FiClock /> : cancelled ? <FiPackage /> : <FiCheckCircle />}</span><div><h2 id="order-status-heading">{headline}</h2><p>{isCod && !cancelled && !delivered ? "Payment is due on delivery. Your order details are saved below." : order.paymentStatus}</p></div><FiPackage className={styles.package} aria-hidden="true" /></div>
          <div className={styles.statusActions}><Link className={styles.primary} to="/contact"><FiCreditCard />Get Order Help</Link>{onClose ? <Button className={styles.secondary} onClick={onClose}><FiArrowLeft />Back to My Orders</Button> : <Link className={styles.secondary} to="/orders"><FiArrowLeft />Back to My Orders</Link>}</div>
          {waiting && <p className={styles.note}>For payment or cancellation assistance, contact support with your order ID.</p>}
        </section>
        <section className={styles.card} aria-labelledby="order-items-heading"><h2 id="order-items-heading">Order Items ({order.totalCount})</h2><div className={styles.items}>{order.items.map((item, index) => <article className={styles.item} key={`${item.id}-${index}`}>
          <Link to={`/product/${item.id}`} className={styles.cover}><img src={item.image} alt={item.title} onError={event => { if (!event.currentTarget.src.endsWith("/brand/classic.webp")) event.currentTarget.src = "/brand/classic.webp"; }} /></Link>
          <div className={styles.book}><Link to={`/product/${item.id}`}>{item.title}</Link><p>by {item.author} · {item.binding || "Paperback"}</p><p>Qty: {item.quantity}</p>{item.environmentalSavingKg > 0 && <small>{formatEnvironmentalSavings(item.environmentalSavingKg * item.quantity)} saved</small>}</div>
          <div className={styles.itemPrice}><strong>{formatPrice(item.salePrice * item.quantity)}</strong>{item.mrp > item.salePrice && <s>{formatPrice(item.mrp * item.quantity)}</s>}</div>
        </article>)}</div></section>
      </div>
      <aside className={styles.sidebar} aria-label="Order summary and information">
        <section className={styles.card}><h2>Order Summary</h2><dl className={styles.summary}><div><dt>Subtotal</dt><dd>{formatPrice(order.subtotal)}</dd></div><div><dt>Shipping ({Number((order.totalWeight / 1000).toFixed(2))} kg)</dt><dd>{formatPrice(order.shippingFee)}</dd></div>{order.totalSavings > 0 && <div className={styles.savings}><dt>Total Savings</dt><dd>{formatPrice(order.totalSavings)} ({order.savingsPercent}% OFF)</dd></div>}<div className={styles.total}><dt>Total</dt><dd>{formatPrice(order.totalAmount)}</dd></div></dl></section>
        <section className={styles.card}><h2>Order Information</h2><dl className={styles.information}>
          <div><FiCalendar aria-hidden="true" /><dt>Order Date</dt><dd>{formattedDate}</dd></div>
          <div><FiCreditCard aria-hidden="true" /><dt>Payment Status</dt><dd><span className={`${styles.badge} ${paid ? styles.paid : ""}`}>{order.paymentStatus}</span></dd></div>
          <div><FiPackage aria-hidden="true" /><dt>Order Status</dt><dd>{order.orderStatus}</dd></div>
          <div><FiCreditCard aria-hidden="true" /><dt>Payment Method</dt><dd>{order.paymentMethod}</dd></div>
          <div className={styles.address}><FiTruck aria-hidden="true" /><dt>Delivery Address</dt><dd><strong>{address.fullName}</strong>, {address.phone}<br />{address.address}<br />{address.city}, {address.state} - {address.pincode}{address.notes && <p>Delivery notes: {address.notes}</p>}</dd></div>
        </dl></section>
      </aside>
    </div>
  </section>;
}
