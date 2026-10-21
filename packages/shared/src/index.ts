import { z } from "zod";
export const bookIdSchema = z.union([z.string(), z.number()]);
export type BookId = z.infer<typeof bookIdSchema>;
export const rawBookSchema = z.object({
  id: bookIdSchema, title: z.string().optional(), author: z.string().optional(), image: z.string().optional(),
  categories: z.array(z.string()).optional(), genre: z.string().optional(), tier: z.string().optional(),
  price: z.number().optional(), salePrice: z.number().optional(), mrp: z.number().optional(), originalPrice: z.number().optional(),
  discount: z.number().optional(), weight: z.number().optional(), weightUnit: z.string().optional(), width: z.number().optional(), height: z.number().optional(),
  binding: z.string().optional(), language: z.string().optional(), languages: z.array(z.string()).optional(), ratePerKg: z.number().optional(),
  isBestseller: z.boolean().optional(), match: z.number().optional(), description: z.string().optional(), slug: z.string().optional(), stock: z.number().optional(), sku: z.string().optional(), isbn: z.string().optional(),
  environmentalSavingKg: z.number().optional(), ecoSavingKg: z.number().optional(),
});
export type RawBook = z.infer<typeof rawBookSchema>;
export type Book = RawBook & { title: string; author: string; image: string; weight: number; weightUnit: string; ratePerKg: number; salePrice: number; mrp: number; discount: number; binding: string; environmentalSavingKg: number; tier: string; language: string; languages: string[]; match: number };
export const userSchema = z.object({ name: z.string(), email: z.string() });
export type User = z.infer<typeof userSchema>;
export const loginSchema = z.object({ email: z.email(), password: z.string().min(1) });
export const registerSchema = loginSchema.extend({ name: z.string().trim().min(1) });
export const contactSchema = z.object({ name: z.string().trim().min(1), email: z.email(), phone: z.string(), subject: z.string().min(1), message: z.string().trim().min(1) });
export const checkoutSchema = z.object({
  fullName: z.string().trim().min(1, "Full name is required"), email: z.email("Valid email is required"),
  phone: z.string().min(10, "Valid 10-digit phone number is required"), address: z.string().trim().min(1, "Delivery address is required"),
  city: z.string().trim().min(1, "City is required"), state: z.string().trim().min(1, "State is required"),
  pincode: z.string().min(6, "Valid 6-digit PIN code is required"), notes: z.string(),
});
export type CheckoutData = z.infer<typeof checkoutSchema>;
export const cartItemSchema = z.object({ id: bookIdSchema, book: rawBookSchema, quantity: z.number().int().positive() });
export type CartItem = z.infer<typeof cartItemSchema>;
export type OrderItem = Pick<Book, "id" | "title" | "author" | "image" | "salePrice" | "mrp" | "weight" | "binding" | "environmentalSavingKg"> & { quantity: number };
export interface Order {
  id: string; date: string; items: OrderItem[]; totalCount: number; subtotal: number; totalMrp: number; totalSavings: number;
  savingsPercent: number; totalWeight: number; totalEcoSavings: number; shippingFee: number; totalAmount: number;
  paymentMethod: string; paymentStatus: string; orderStatus: string; shippingAddress: CheckoutData;
}
export type OrderInput = Omit<Order, "id" | "date" | "orderStatus" | "paymentStatus"> & Partial<Pick<Order, "id" | "date" | "orderStatus" | "paymentStatus">>;
export const paymentCartSchema = z.array(z.object({ id: bookIdSchema, quantity: z.number().int().min(1).max(100) })).min(1).max(200);
export const paymentProofSchema = z.object({ razorpay_order_id: z.string().min(1), razorpay_payment_id: z.string().min(1), razorpay_signature: z.string().regex(/^[a-f0-9]{64}$/), token: z.string().min(1) });
export const orderSchema: z.ZodType<Order> = z.object({
  id: z.string(), date: z.string(),
  items: z.array(rawBookSchema.pick({ id: true }).extend({ title: z.string(), author: z.string(), image: z.string(), salePrice: z.number(), mrp: z.number(), weight: z.number(), binding: z.string(), environmentalSavingKg: z.number(), quantity: z.number().int().positive() })),
  totalCount: z.number(), subtotal: z.number(), totalMrp: z.number(), totalSavings: z.number(), savingsPercent: z.number(), totalWeight: z.number(), totalEcoSavings: z.number(), shippingFee: z.number(), totalAmount: z.number(),
  paymentMethod: z.string(), paymentStatus: z.string(), orderStatus: z.string(), shippingAddress: checkoutSchema,
});
