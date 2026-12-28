"use client";
import { API_BASE_URL } from "@/lib/api";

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
  buyerProfile?: { name?: string; email?: string } | null;
  items: OrderItem[];
  totalAmount: number;
  paymentStatus: string;
  orderStatus: string;
  paymentGateway?: string;
  stripePaymentIntentId?: string | null;
  paidAt?: string | null;
  createdAt: string;
};

export default function OrdersPage() {
  const params = useParams();
  const role = params.role as string;

  const [orders, setOrders] = useState<Order[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [paymentFilter, setPaymentFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [viewingOrder, setViewingOrder] = useState<Order | null>(null);
  const pageSize = 10;
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      setError("");

      try {
        const endpoint =
          role === "admin"
            ? `${API_BASE_URL}/api/admin/orders`
            : `${API_BASE_URL}/api/orders/seller`;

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
  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-BD", {
      style: "currency",
      currency: "BDT",
      maximumFractionDigits: 2,
    }).format(amount);

  const filteredOrders = orders.filter((order) => {
    const productNames = order.items.map((item) => item.name).join(" ");
    const keyword = search.toLowerCase().trim();

    const matchesSearch =
      order._id.toLowerCase().includes(keyword) ||
      order.buyerId.toLowerCase().includes(keyword) ||
      (order.buyerProfile?.email || "").toLowerCase().includes(keyword) ||
      (order.buyerProfile?.name || "").toLowerCase().includes(keyword) ||
      productNames.toLowerCase().includes(keyword);

    const matchesStatus =
      statusFilter === "all" || order.orderStatus === statusFilter;
    const matchesPayment =
      paymentFilter === "all" || order.paymentStatus === paymentFilter;

    return matchesSearch && matchesStatus && matchesPayment;
  });
  const totalPages = Math.max(1, Math.ceil(filteredOrders.length / pageSize));
  const visibleOrders = filteredOrders.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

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
          { label: "Paid Revenue", value: formatCurrency(stats.revenue) },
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
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />

          <input
            type="text"
            placeholder="Search orders..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full rounded-lg border bg-background py-2 pl-10 pr-4 text-sm"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setCurrentPage(1);
          }}
          className="rounded-lg border bg-background px-4 py-2 text-sm"
        >
          <option value="all">All Orders</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
        <select
          aria-label="Filter by payment status"
          value={paymentFilter}
          onChange={(e) => {
            setPaymentFilter(e.target.value);
            setCurrentPage(1);
          }}
          className="rounded-lg border bg-background px-4 py-2 text-sm"
        >
          <option value="all">All Payments</option>
          <option value="pending">Payment Pending</option>
          <option value="paid">Paid</option>
          <option value="failed">Failed</option>
          <option value="refunded">Refunded</option>
        </select>
      </div>

      {/* Orders Table */}
      <div className="overflow-x-auto rounded-xl border">
        <table className="w-full text-left text-sm">
          <thead className="bg-muted">
            <tr>
              <th className="p-4">Order ID</th>
              <th className="p-4">Buyer</th>
              <th className="p-4">Products</th>
              <th className="p-4">Amount</th>
              <th className="p-4">Payment</th>
              <th className="p-4">Order Status</th>
              <th className="p-4">Date</th>
              {role === "admin" && <th className="p-4">Details</th>}
            </tr>
          </thead>

          <tbody>
            {filteredOrders.length === 0 ? (
              <tr>
                <td colSpan={role === "admin" ? 8 : 7} className="p-10 text-center">
                  <ShoppingBag className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
                  <p>No orders found.</p>
                </td>
              </tr>
            ) : (
              visibleOrders.map((order) => (
                <tr key={order._id} className="border-t">
                  <td className="p-4">{order._id}</td>
                  <td className="p-4">
                    <p className="font-medium">
                      {order.buyerProfile?.name || order.buyerId}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {order.buyerProfile?.email || order.buyerId}
                    </p>
                  </td>

                  <td className="p-4">
                    {order.items.map((item) => item.name).join(", ")}
                  </td>

                  <td className="p-4">
                    {formatCurrency(order.totalAmount)}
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
                  {role === "admin" && (
                    <td className="p-4">
                      <button
                        type="button"
                        onClick={() => setViewingOrder(order)}
                        className="rounded-lg border px-3 py-1.5 text-xs font-medium transition hover:border-orange-400 hover:text-orange-700"
                      >
                        View details
                      </button>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-center gap-4">
        <button
          type="button"
          disabled={currentPage <= 1}
          onClick={() => setCurrentPage((page) => page - 1)}
          className="rounded-lg border px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
        >
          Previous
        </button>
        <span className="text-sm text-muted-foreground">
          Page {currentPage} of {totalPages}
        </span>
        <button
          type="button"
          disabled={currentPage >= totalPages}
          onClick={() => setCurrentPage((page) => page + 1)}
          className="rounded-lg border px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
        </button>
      </div>
      {viewingOrder && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Order details for ${viewingOrder._id}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
          onClick={() => setViewingOrder(null)}
        >
          <section
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold">Order details</h2>
                <p className="mt-1 break-all font-mono text-xs text-muted-foreground">
                  {viewingOrder._id}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setViewingOrder(null)}
                className="rounded-lg border px-3 py-1.5 text-sm"
              >
                Close
              </button>
            </div>
            <dl className="mt-5 grid gap-3 rounded-xl bg-muted/40 p-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-muted-foreground">Buyer</dt>
                <dd className="font-medium">
                  {viewingOrder.buyerProfile?.name || "Buyer"}
                </dd>
                <dd className="text-xs text-muted-foreground">
                  {viewingOrder.buyerProfile?.email || viewingOrder.buyerId}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Payment / order status</dt>
                <dd className="font-medium capitalize">
                  {viewingOrder.paymentStatus} / {viewingOrder.orderStatus}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Created</dt>
                <dd>{new Date(viewingOrder.createdAt).toLocaleString("en-GB")}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Payment validated</dt>
                <dd>
                  {viewingOrder.paidAt
                    ? new Date(viewingOrder.paidAt).toLocaleString("en-GB")
                    : "Not validated"}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Gateway / transaction</dt>
                <dd>{viewingOrder.paymentGateway || "Stripe"}</dd>
                <dd className="break-all font-mono text-xs">
                  {viewingOrder.stripePaymentIntentId || "No transaction ID"}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Total</dt>
                <dd className="font-semibold">
                  {formatCurrency(viewingOrder.totalAmount)}
                </dd>
              </div>
            </dl>
            <h3 className="mt-6 font-semibold">Purchased products</h3>
            <ul className="mt-3 divide-y rounded-xl border">
              {viewingOrder.items.map((item, index) => (
                <li
                  key={`${item.productId}-${index}`}
                  className="flex justify-between gap-4 p-4 text-sm"
                >
                  <span>
                    {item.name} × {item.quantity || 1}
                  </span>
                  <span className="whitespace-nowrap">
                    {formatCurrency(item.price * (item.quantity || 1))}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}
    </div>
  );
}