"use client";
import { API_BASE_URL } from "@/lib/api";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { ShoppingBag, Search, Eye, Package } from "lucide-react";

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
  paidAt?: string | null;
  createdAt: string;
}

export default function BuyerPurchasesPage() {
  const router = useRouter();
  const { role } = useParams<{ role: string }>();

  const [orders, setOrders] = useState<Order[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (role !== "buyer") return;

    const fetchOrders = async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/api/orders/buyer`,
          { credentials: "include" }
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Failed to fetch purchases");
        }

        setOrders(result.orders || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    queueMicrotask(fetchOrders);
  }, [role]);

  const filteredOrders = orders.filter((order) => {
    const keyword = search.toLowerCase().trim();
    const names = order.items.map((item) => item.name).join(" ").toLowerCase();

    return (
      (order._id.toLowerCase().includes(keyword) || names.includes(keyword)) &&
      (statusFilter === "all" || order.orderStatus === statusFilter)
    );
  });

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  const formatAmount = (amount: number) =>
    `৳${amount.toLocaleString("en-BD", { minimumFractionDigits: 2 })}`;

  if (role !== "buyer") {
    return <div className="rounded-xl border bg-white p-8 text-center">This page is only available to buyers.</div>;
  }

  if (loading) {
    return <div className="space-y-4"><div className="h-8 w-48 animate-pulse rounded bg-gray-200" /><div className="h-64 animate-pulse rounded-xl bg-gray-200" /></div>;
  }

  if (error) {
    return <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-red-600">{error}</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">My Purchases</h1>
        <p className="mt-1 text-sm text-gray-500">View and manage your purchased products and orders.</p>
      </div>

      <div className="rounded-xl border bg-white p-5">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-orange-50 p-3 text-orange-600">
            <ShoppingBag size={22} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Orders</p>
            <h2 className="text-2xl font-bold">{orders.length}</h2>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by order ID or product..."
            className="w-full rounded-lg border bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-orange-500"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-lg border bg-white px-4 py-2.5 text-sm outline-none focus:border-orange-500"
        >
          <option value="all">All Orders</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      <div className="overflow-hidden rounded-xl border bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="p-4">Order ID</th>
                <th className="p-4">Purchase Date</th>
                <th className="p-4">Products</th>
                <th className="p-4">Total Amount</th>
                <th className="p-4">Payment Status</th>
                <th className="p-4">Order Status</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-12 text-center">
                    <Package className="mx-auto mb-3 h-10 w-10 text-gray-300" />
                    <h3 className="font-semibold text-gray-700">
                      {orders.length === 0 ? "No purchases yet" : "No matching orders found"}
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                      {orders.length === 0
                        ? "Your purchased products will appear here."
                        : "Try changing your search or filter."}
                    </p>
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr key={order._id} className="border-t transition hover:bg-gray-50">
                    <td className="p-4 font-medium">#{order._id.slice(-8)}</td>
                    <td className="p-4 whitespace-nowrap">{formatDate(order.paidAt || order.createdAt)}</td>
                    <td className="p-4">
                      <p className="max-w-[220px] font-medium">{order.items[0]?.name || "Product"}</p>
                      {order.items.length > 1 && (
                        <p className="mt-1 text-xs text-gray-500">+{order.items.length - 1} more products</p>
                      )}
                    </td>
                    <td className="p-4 whitespace-nowrap font-semibold">{formatAmount(order.totalAmount)}</td>
                    <td className="p-4">
                      <span className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${
                        order.paymentStatus === "paid"
                          ? "bg-green-100 text-green-700"
                          : order.paymentStatus === "failed"
                            ? "bg-red-100 text-red-700"
                            : "bg-yellow-100 text-yellow-700"
                      }`}>
                        {order.paymentStatus}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium capitalize">
                        {order.orderStatus}
                      </span>
                    </td>
                    <td className="p-4">
                      <button
                        type="button"
                        onClick={() => router.push(`/dashboard/buyer/purchases/${order._id}`)}
                        className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition hover:border-orange-500 hover:text-orange-600"
                      >
                        <Eye size={15} /> View
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
