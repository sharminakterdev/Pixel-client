"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Package } from "lucide-react";

interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity?: number;
  thumbnail: string;
}

interface Order {
  _id: string;
  items: OrderItem[];
  totalAmount: number;
  paymentStatus: string;
  orderStatus: string;
  paymentGateway?: string;
  paidAt?: string;
  createdAt: string;
}

export default function PurchaseDetailsPage() {
  const { role, id } = useParams<{ role: string; id: string }>();
  const router = useRouter();

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (role !== "buyer") {
      setLoading(false);
      return;
    }

    const fetchOrder = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/orders/buyer",
          { credentials: "include" }
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Failed to fetch order");
        }

        const foundOrder = result.orders?.find(
          (item: Order) => item._id === id
        );

        if (!foundOrder) throw new Error("Order not found");

        setOrder(foundOrder);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [role, id]);

  const formatAmount = (amount: number) =>
    `৳${amount.toLocaleString("en-BD", { minimumFractionDigits: 2 })}`;

  if (role !== "buyer") return <p>Access denied.</p>;
  if (loading) return <p>Loading purchase details...</p>;
  if (error) return <p className="rounded-lg bg-red-50 p-4 text-red-600">{error}</p>;
  if (!order) return <p>Order not found.</p>;

  return (
    <div className="space-y-6">
      <button
        onClick={() => router.push("/dashboard/buyer/purchases")}
        className="flex items-center gap-2 text-sm text-gray-600 hover:text-orange-600"
      >
        <ArrowLeft size={18} /> Back to Purchases
      </button>

      <div>
        <h1 className="text-2xl font-bold">Purchase Details</h1>
        <p className="mt-1 text-sm text-gray-500">Order #{order._id}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border bg-white p-5">
          <p className="text-sm text-gray-500">Total Amount</p>
          <h2 className="mt-2 text-xl font-bold">{formatAmount(order.totalAmount)}</h2>
        </div>

        <div className="rounded-xl border bg-white p-5">
          <p className="text-sm text-gray-500">Payment Status</p>
          <p className="mt-2 font-semibold capitalize">{order.paymentStatus}</p>
        </div>

        <div className="rounded-xl border bg-white p-5">
          <p className="text-sm text-gray-500">Order Status</p>
          <p className="mt-2 font-semibold capitalize">{order.orderStatus}</p>
        </div>
      </div>

      <div className="rounded-xl border bg-white p-5">
        <h2 className="mb-4 font-semibold">Purchased Products</h2>

        <div className="space-y-4">
          {order.items.map((item, index) => (
            <div key={`${item.productId}-${index}`} className="flex items-center gap-4 border-b pb-4 last:border-0">
              {item.thumbnail ? (
                <img src={item.thumbnail} alt={item.name} className="h-16 w-16 rounded-lg object-cover" />
              ) : (
                <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-gray-100">
                  <Package className="text-gray-400" />
                </div>
              )}

              <div className="flex-1">
                <h3 className="font-medium">{item.name}</h3>
                <p className="text-sm text-gray-500">Quantity: {item.quantity || 1}</p>
              </div>

              <p className="font-semibold">{formatAmount(item.price * (item.quantity || 1))}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl border bg-white p-5">
        <h2 className="mb-3 font-semibold">Order Information</h2>
        <p className="text-sm text-gray-600">
          Purchase Date: {new Date(order.createdAt).toLocaleString("en-GB")}
        </p>
        <p className="mt-2 text-sm text-gray-600">
          Payment Date: {order.paidAt ? new Date(order.paidAt).toLocaleString("en-GB") : "Not available"}
        </p>
        <p className="mt-2 text-sm text-gray-600">
          Payment Gateway: {order.paymentGateway || "Not available"}
        </p>
      </div>
    </div>
  );
}