import { BookBinding } from "./book";

export interface ShippingAddress {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  notes?: string;
}

export interface OrderItem {
  id: string;
  title: string;
  author: string;
  image: string;
  salePrice: number;
  mrp: number;
  weight: number;
  binding: BookBinding;
  environmentalSavingKg?: {
    trees: number;
    co2Kg: number;
    waterLiters: number;
  };
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  items: OrderItem[];
  totalCount: number;
  subtotal: number;
  totalMrp: number;
  totalSavings: number;
  savingsPercent: number;
  totalWeight: number;
  totalEcoSavings?:
    | number
    | {
        trees: number;
        co2Kg: number;
        waterLiters: number;
      };
  shippingFee: number;
  totalAmount: number;
  paymentMethod: string;
  paymentStatus: "Pending on Delivery (COD)" | "Paid (Online)" | "Failed" | "Processing" | string;
  orderStatus: "Confirmed" | "Processing" | "Dispatched" | "Delivered" | "Cancelled" | string;
  shippingAddress: ShippingAddress;
}
