"use client";
import { createPaymentOrder, verifyPayment } from "./actions";
import type { CartItem, CheckoutData } from "@bbk/shared";
type PaymentResponse = { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string };
type CheckoutOptions = { key: string; order_id: string; amount: number; currency: string; name: string; prefill: { name: string; email: string; contact: string }; handler: (response: PaymentResponse) => void; modal: { ondismiss: () => void } };
declare global { interface Window { Razorpay?: new (options: CheckoutOptions) => { open(): void; on(event: string, callback: () => void): void }; } }
let scriptPromise: Promise<void> | undefined;
function loadCheckout() {
  if (window.Razorpay) return Promise.resolve();
  if (!scriptPromise) scriptPromise = new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve();
    script.onerror = () => { scriptPromise = undefined; script.remove(); reject(new Error("Unable to load payment checkout.")); };
    document.head.appendChild(script);
  });
  return scriptPromise;
}
export async function payOnline(cart: CartItem[], customer: CheckoutData) {
  const order = await createPaymentOrder(cart.map(({ id, quantity }) => ({ id, quantity })));
  if (order.demo) return { demo: true };
  await loadCheckout();
  if (!window.Razorpay) throw new Error("Payment checkout is unavailable.");
  const Razorpay = window.Razorpay;
  await new Promise<void>((resolve, reject) => {
    const checkout = new Razorpay({ key: order.key, order_id: order.orderId, amount: order.amount, currency: "INR", name: "Books By Kilo", prefill: { name: customer.fullName, email: customer.email, contact: customer.phone }, handler: response => { verifyPayment({ ...response, token: order.token }).then(() => resolve(), reject); }, modal: { ondismiss: () => reject(new Error("Payment cancelled. Your cart has been kept.")) } });
    checkout.on("payment.failed", () => reject(new Error("Payment failed. Please try again.")));
    checkout.open();
  });
  return { demo: false };
}
