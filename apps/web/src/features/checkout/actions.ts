"use server";
import { paymentCartSchema, paymentProofSchema } from "@bbk/shared";
import { books, getNormalizedBook } from "@/data/books";
import { makeOrderToken, matchesSignature, readOrderToken } from "@/lib/server/payment-proof";
function credentials() {
  const key = process.env.RAZORPAY_KEY_ID;
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!key || !secret) throw new Error("Online payments are not configured. Please use Cash on Delivery.");
  return { key, secret };
}
async function razorpay(path: string, init: RequestInit = {}) {
  const { key, secret } = credentials();
  const response = await fetch(`https://api.razorpay.com/v1/${path}`, { ...init, cache: "no-store", headers: { "Content-Type": "application/json", Authorization: `Basic ${Buffer.from(`${key}:${secret}`).toString("base64")}` } });
  if (!response.ok) throw new Error("The payment provider could not complete this request. Please try again.");
  return response.json() as Promise<Record<string, unknown>>;
}
export async function createPaymentOrder(input: unknown) {
  const cart = paymentCartSchema.parse(input);
  // Demo mode retains the prototype's local checkout. Production never silently simulates payment.
  if (process.env.CHECKOUT_MODE === "demo" || (!process.env.CHECKOUT_MODE && process.env.NODE_ENV !== "production")) return { demo: true as const };
  const { key, secret } = credentials();
  const amount = cart.reduce((total, item) => {
    const raw = books.find(book => String(book.id) === String(item.id));
    if (!raw) throw new Error("This item requires a custom quote. Please use Cash on Delivery.");
    return total + Math.round(getNormalizedBook(raw).salePrice * 100) * item.quantity;
  }, 0);
  const order = await razorpay("orders", { method: "POST", body: JSON.stringify({ amount, currency: "INR", receipt: `BBK-${Date.now()}` }) });
  if (typeof order.id !== "string") throw new Error("Invalid response from payment provider.");
  return { demo: false as const, key, orderId: order.id, amount, token: makeOrderToken(order.id, amount, secret) };
}
export async function verifyPayment(input: unknown) {
  const proof = paymentProofSchema.parse(input);
  const { secret } = credentials();
  const expected = readOrderToken(proof.token, secret);
  if (proof.razorpay_order_id !== expected.orderId || !matchesSignature(`${expected.orderId}|${proof.razorpay_payment_id}`, proof.razorpay_signature, secret)) throw new Error("Payment verification failed.");
  const payment = await razorpay(`payments/${encodeURIComponent(proof.razorpay_payment_id)}`);
  if (payment.order_id !== expected.orderId || payment.amount !== expected.amount || payment.currency !== "INR" || payment.status !== "captured") throw new Error("Payment is not confirmed yet. Please contact support with your payment ID.");
  return { verified: true, paymentId: proof.razorpay_payment_id };
}
