// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
import { sign, matchesSignature, makeOrderToken, readOrderToken } from "./payment-proof";
describe("payment verification", () => {
  it("rejects tampered signatures and binds payment to the server-created order", () => {
    const signature = sign("order_1|pay_1", "test-secret");
    expect(matchesSignature("order_1|pay_1", signature, "test-secret")).toBe(true);
    expect(matchesSignature("order_2|pay_1", signature, "test-secret")).toBe(false);
    expect(matchesSignature("order_1|pay_1", "bad", "test-secret")).toBe(false);
    const token = makeOrderToken("order_1", 12500, "test-secret");
    expect(readOrderToken(token, "test-secret")).toEqual({ orderId: "order_1", amount: 12500 });
    expect(() => readOrderToken(token, "different-secret")).toThrow();
  });
  it("rejects expired order tokens", () => {
    vi.useFakeTimers();
    const token = makeOrderToken("order_1", 12500, "test-secret");
    vi.advanceTimersByTime(31 * 60_000);
    expect(() => readOrderToken(token, "test-secret")).toThrow();
    vi.useRealTimers();
  });
});
