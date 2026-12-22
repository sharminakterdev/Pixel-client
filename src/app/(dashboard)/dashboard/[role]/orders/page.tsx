
"use client";

import { useEffect, useMemo, useState } from "react";
import { ShoppingBag, Search } from "lucide-react";

type OrderItem = {
  productId: string;
  sellerId: string;
  name: string;
  price: number;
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

export default function SellerOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/orders/seller",
          { credentials: "include" }
        );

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
  }, []);

  const stats = useMemo(() => ({
    total: orders.length,
    pending: orders.filter((o) => o.orderStatus === "pending").length,
    completed: orders.filter((o) => o.orderStatus === "completed").length,
    revenue: orders
      .filter((o) => o.paymentStatus === "paid")
      .reduce((sum, o) => sum + o.totalAmount, 0),
  }), [orders]);

  const filteredOrders = orders.filter((order) => {
    const productNames = order.items
      .map((item) => item.name)
      .join(" ");

    return (
      order._id.toLowerCase().includes(search.toLowerCase()) ||
      order.buyerId.toLowerCase().includes(search.toLowerCase()) ||
      productNames.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-bold">Orders</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage and track your product orders.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { title: "Total Orders", value: stats.total },
          { title: "Pending Orders", value: stats.pending },
          { title: "Completed Orders", value: stats.completed },
          { title: "Total Revenue", value: `৳${stats.revenue}` },
        ].map((item) => (
          <div key={item.title} className="rounded-xl border bg-card p-5">
            <p className="text-sm text-muted-foreground">{item.title}</p>
            <h2 className="mt-2 text-2xl font-bold">{item.value}</h2>
          </div>
        ))}
      </div>

      <div className="rounded-xl border bg-card p-5">
        <div className="mb-5">
          <h2 className="text-lg font-semibold">All Orders</h2>
          <p className="text-sm text-muted-foreground">
            Your customer orders from the database.
          </p>
        </div>

        <div className="relative mb-5 max-w-sm">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search orders..."
            className="w-full rounded-lg border bg-background py-2 pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {loading ? (
          <p className="py-12 text-center text-muted-foreground">
            Loading orders...
          </p>
        ) : error ? (
          <p className="py-12 text-center text-red-500">{error}</p>
        ) : filteredOrders.length === 0 ? (
          <div className="flex min-h-[280px] flex-col items-center justify-center text-center">
            <div className="mb-4 rounded-full bg-muted p-5">
              <ShoppingBag className="h-10 w-10 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold">No Orders Yet</h3>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              When a buyer purchases your product, the order will appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left text-sm">
              <thead>
                <tr className="border-b text-muted-foreground">
                  <th className="p-3">Order ID</th>
                  <th className="p-3">Products</th>
                  <th className="p-3">Buyer ID</th>
                  <th className="p-3">Amount</th>
                  <th className="p-3">Payment</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Date</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order._id} className="border-b last:border-0">
                    <td className="p-3 font-medium">
                      {order._id.slice(-8)}
                    </td>
                    <td className="p-3">
                      {order.items.map((item) => item.name).join(", ")}
                    </td>
                    <td className="p-3">{order.buyerId}</td>
                    <td className="p-3">৳{order.totalAmount}</td>
                    <td className="p-3 capitalize">
                      {order.paymentStatus}
                    </td>
                    <td className="p-3 capitalize">
                      {order.orderStatus}
                    </td>
                    <td className="p-3">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
