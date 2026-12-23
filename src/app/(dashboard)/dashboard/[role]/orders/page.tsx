"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { ShoppingBag, Search } from "lucide-react";

type OrderItem = {
  productId: string;
  sellerId: string;
  name: string;
  price: number;
  quantity?: number;
  thumbnail: string;
};

type Order = {
  _id: string;
  buyerId: string;
  items: OrderItem[];
  totalAmount: number;
  paymentStatus: string;
  orderStatus: string;
  createdAt: string;
};

export default function OrdersPage() {
  const params = useParams();
  const role = params.role as string;

  const [orders, setOrders] = useState<Order[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      setError("");

      try {
        const endpoint =
          role === "admin"
            ? "http://localhost:5000/api/admin/orders"
            : "http://localhost:5000/api/orders/seller";

        const response = await fetch(endpoint, {
          credentials: "include",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch orders");
        }

        setOrders(data.orders || []);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [role]);

  const stats = {
    total: orders.length,
    pending: orders.filter((o) => o.orderStatus === "pending").length,
    completed: orders.filter((o) => o.orderStatus === "completed").length,
    revenue: orders
      .filter((o) => o.paymentStatus === "paid")
      .reduce((sum, o) => sum + o.totalAmount, 0),
  };

  const filteredOrders = orders.filter((order) => {
    const productNames = order.items.map((item) => item.name).join(" ");
    const keyword = search.toLowerCase().trim();

    const matchesSearch =
      order._id.toLowerCase().includes(keyword) ||
      order.buyerId.toLowerCase().includes(keyword) ||
      productNames.toLowerCase().includes(keyword);

    const matchesStatus =
      statusFilter === "all" || order.orderStatus === statusFilter;

    return matchesSearch && matchesStatus;
  });

  if (loading) {
    return <p className="p-6">Loading orders...</p>;
  }

  if (error) {
    return <p className="p-6 text-red-500">{error}</p>;
  }

  return (
    <div className="space-y-6 p-4 md:p-6">
      {/* Heading */}
      <div>
        <h1 className="text-2xl font-bold">
          {role === "admin" ? "Order Management" : "My Sales Orders"}
        </h1>

        <p className="text-sm text-muted-foreground">
          {role === "admin"
            ? "Manage all marketplace orders."
            : "View orders for your products."}
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Total Orders", value: stats.total },
          { label: "Pending Orders", value: stats.pending },
          { label: "Completed Orders", value: stats.completed },
          { label: "Paid Revenue", value: `$${stats.revenue.toFixed(2)}` },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border bg-card p-5"
          >
            <p className="text-sm text-muted-foreground">{stat.label}</p>
            <p className="mt-2 text-2xl font-bold">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Search and Status Filter */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />

          <input
            type="text"
            placeholder="Search orders..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border bg-background py-2 pl-10 pr-4 text-sm"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-lg border bg-background px-4 py-2 text-sm"
        >
          <option value="all">All Orders</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {/* Orders Table */}
      <div className="overflow-x-auto rounded-xl border">
        <table className="w-full text-left text-sm">
          <thead className="bg-muted">
            <tr>
              <th className="p-4">Order ID</th>
              <th className="p-4">Buyer ID</th>
              <th className="p-4">Products</th>
              <th className="p-4">Amount</th>
              <th className="p-4">Payment</th>
              <th className="p-4">Order Status</th>
              <th className="p-4">Date</th>
            </tr>
          </thead>

          <tbody>
            {filteredOrders.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-10 text-center">
                  <ShoppingBag className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
                  <p>No orders found.</p>
                </td>
              </tr>
            ) : (
              filteredOrders.map((order) => (
                <tr key={order._id} className="border-t">
                  <td className="p-4">{order._id}</td>
                  <td className="p-4">{order.buyerId}</td>

                  <td className="p-4">
                    {order.items.map((item) => item.name).join(", ")}
                  </td>

                  <td className="p-4">
                    ${order.totalAmount.toFixed(2)}
                  </td>

                  <td className="p-4 capitalize">
                    {order.paymentStatus}
                  </td>

                  <td className="p-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs capitalize ${
                        order.orderStatus === "completed"
                          ? "bg-green-100 text-green-700"
                          : order.orderStatus === "cancelled"
                            ? "bg-red-100 text-red-700"
                            : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {order.orderStatus}
                    </span>
                  </td>

                  <td className="p-4">
                    {new Date(order.createdAt).toLocaleDateString("en-GB")}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}