// @vitest-environment node
import { afterEach, describe, expect, it, vi } from "vitest";
import { createPaymentOrder, verifyPayment } from "./actions";
import { books, getNormalizedBook } from "@/data/books";
import { makeOrderToken, sign } from "@/lib/server/payment-proof";
afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); });
function configure() {
  vi.stubEnv("CHECKOUT_MODE", "live");
  vi.stubEnv("RAZORPAY_KEY_ID", "rzp_test_example");
  vi.stubEnv("RAZORPAY_KEY_SECRET", "test-secret");
}
describe("payment server actions", () => {
  it("prices the cart from the server catalogue and ignores client price overrides", async () => {
    configure();
    const request = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ id: "order_1" }) });
    vi.stubGlobal("fetch", request);
    const result = await createPaymentOrder([{ id: books[0].id, quantity: 2, salePrice: 1, amount: 1 }]);
    expect(result).toMatchObject({ demo: false, amount: Math.round(getNormalizedBook(books[0]).salePrice * 200) });
    expect(JSON.parse(request.mock.calls[0][1].body).amount).toBe(Math.round(getNormalizedBook(books[0]).salePrice * 200));
    await expect(createPaymentOrder([{ id: books[0].id, quantity: -1 }])).rejects.toThrow();
  });
  it("requires a signed order and a captured payment for the expected amount", async () => {
    configure();
    const request = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ order_id: "order_1", amount: 12500, currency: "INR", status: "captured" }) });
    vi.stubGlobal("fetch", request);
    const proof = { razorpay_order_id: "order_1", razorpay_payment_id: "pay_1", razorpay_signature: sign("order_1|pay_1", "test-secret"), token: makeOrderToken("order_1", 12500, "test-secret") };
    await expect(verifyPayment(proof)).resolves.toMatchObject({ verified: true });
    await expect(verifyPayment({ ...proof, razorpay_order_id: "order_2" })).rejects.toThrow();
    request.mockResolvedValue({ ok: true, json: async () => ({ order_id: "order_1", amount: 1, currency: "INR", status: "captured" }) });
    await expect(verifyPayment(proof)).rejects.toThrow();
  });
});
