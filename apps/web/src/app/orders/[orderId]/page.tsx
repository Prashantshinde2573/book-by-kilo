import type { Metadata } from "next";
import OrderDetailsPage from "@/views/OrderDetailsPage";
export const metadata: Metadata = { title: "Order Details | Books By Kilo" };
export default async function Page({ params }: { params: Promise<{ orderId: string }> }) {
  const { orderId } = await params;
  return <OrderDetailsPage orderId={orderId} />;
}
