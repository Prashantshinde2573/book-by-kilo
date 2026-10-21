import { createHmac, timingSafeEqual } from "node:crypto";
export function sign(value: string, secret: string) { return createHmac("sha256", secret).update(value).digest("hex"); }
export function matchesSignature(value: string, signature: string, secret: string) {
  if (!/^[a-f0-9]{64}$/.test(signature)) return false;
  return timingSafeEqual(Buffer.from(sign(value, secret), "hex"), Buffer.from(signature, "hex"));
}
export function makeOrderToken(orderId: string, amount: number, secret: string) {
  const payload = Buffer.from(JSON.stringify({ orderId, amount, expires: Date.now() + 30 * 60_000 })).toString("base64url");
  return `${payload}.${sign(payload, secret)}`;
}
export function readOrderToken(token: string, secret: string): { orderId: string; amount: number } {
  const [payload, signature] = token.split(".");
  if (!payload || !signature || !matchesSignature(payload, signature, secret)) throw new Error("Invalid payment order.");
  const data: unknown = JSON.parse(Buffer.from(payload, "base64url").toString());
  if (!data || typeof data !== "object" || !("expires" in data) || typeof data.expires !== "number" || data.expires < Date.now() || !("orderId" in data) || typeof data.orderId !== "string" || !("amount" in data) || typeof data.amount !== "number") throw new Error("Payment order expired or invalid.");
  return { orderId: data.orderId, amount: data.amount };
}
