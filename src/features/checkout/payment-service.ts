import { z } from "zod";
import { Order } from "../../types/order";
import { apiClient } from "../../lib/api-client";

export const checkoutFormSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required"),
  email: z.string().trim().email("Valid email is required"),
  phone: z.string().trim().regex(/^[0-9]{10}$/, "Valid 10-digit phone number is required"),
  address: z.string().trim().min(5, "Delivery address is required"),
  city: z.string().trim().min(2, "City is required"),
  state: z.string().trim().min(2, "State is required"),
  pincode: z.string().trim().regex(/^[0-9]{6}$/, "Valid 6-digit PIN code is required"),
  notes: z.string().optional(),
});

export type CheckoutFormData = z.infer<typeof checkoutFormSchema>;

export interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  prefill?: {
    name?: string;
    email?: string;
    contact?: string;
  };
  notes?: Record<string, string>;
  theme?: {
    color?: string;
  };
  handler: (response: {
    razorpay_payment_id: string;
    razorpay_order_id: string;
    razorpay_signature: string;
  }) => void;
  modal?: {
    ondismiss?: () => void;
  };
}

declare global {
  interface Window {
    Razorpay?: new (options: RazorpayOptions) => {
      open: () => void;
    };
  }
}

/**
 * Initializes and triggers Razorpay Checkout with backend order creation and verification
 */
export async function initiateRazorpayPayment({
  order,
  onSuccess,
  onFailure,
  onDismiss,
}: {
  order: Partial<Order>;
  onSuccess: (paymentResult: { paymentId: string; orderId: string; signature: string }) => void;
  onFailure: (error: Error) => void;
  onDismiss?: () => void;
}) {
  const keyId = import.meta.env.VITE_RAZORPAY_KEY_ID;

  // 1. If Razorpay key is configured and backend exists, create server order
  if (keyId) {
    try {
      // Create order on backend
      const serverOrder = await apiClient.post<{ id: string; amount: number; currency: string }>(
        "/api/payment/create-order",
        {
          amount: Math.round((order.totalAmount || 0) * 100), // amount in paise
          currency: "INR",
          receipt: order.id,
        }
      );

      if (!window.Razorpay) {
        throw new Error("Razorpay SDK not loaded. Please ensure checkout script is included.");
      }

      const rzp = new window.Razorpay({
        key: keyId,
        amount: serverOrder.amount,
        currency: serverOrder.currency,
        name: "Books by Kilo",
        description: `Order #${order.id}`,
        order_id: serverOrder.id,
        prefill: {
          name: order.shippingAddress?.fullName,
          email: order.shippingAddress?.email,
          contact: order.shippingAddress?.phone,
        },
        theme: {
          color: "#700f1c", // Brand maroon
        },
        handler: async (response) => {
          try {
            // Verify signature on backend
            await apiClient.post("/api/payment/verify-signature", response);
            onSuccess({
              paymentId: response.razorpay_payment_id,
              orderId: response.razorpay_order_id,
              signature: response.razorpay_signature,
            });
          } catch (err) {
            onFailure(err as Error);
          }
        },
        modal: {
          ondismiss: onDismiss,
        },
      });

      rzp.open();
    } catch (err) {
      onFailure(err as Error);
    }
  } else {
    // Backend/key is not configured in environment
    // Fallback gracefully for local development / testing without live keys
    console.info(
      "Razorpay credentials (VITE_RAZORPAY_KEY_ID) not detected in environment. Operating in sandbox mock mode."
    );
    setTimeout(() => {
      onSuccess({
        paymentId: `pay_mock_${Date.now()}`,
        orderId: `order_mock_${Date.now()}`,
        signature: "mock_signature_verified",
      });
    }, 600);
  }
}
