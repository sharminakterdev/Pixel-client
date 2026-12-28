"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { CreditCard, Search } from "lucide-react";
import { API_BASE_URL } from "@/lib/api";

type Payment = {
  _id: string;
  stripeSessionId?: string;
  stripePaymentIntentId?: string | null;
  paymentGateway?: string;
  paymentStatus: string;
  orderStatus: string;
  totalAmount: number;
  paidAt?: string | null;
  createdAt: string;
  itemCount: number;
  buyerId: string;
  buyerProfile?: { name?: string; email?: string; image?: string } | null;
};

export default function AdminPaymentsPage() {
  const params = useParams();
  const role = params.role as string;

  const [payments, setPayments] = useState<Payment[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const pageSize = 10;

  useEffect(() => {
    if (role !== "admin") return;

    const controller = new AbortController();

    const fetchPayments = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(`${API_BASE_URL}/api/admin/payments`, {
          credentials: "include",
          signal: controller.signal,
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch payments");
        }

        setPayments(data.data || []);
      } catch (err) {
        if (controller.signal.aborted) return;
        setError(err instanceof Error ? err.message : "Something went wrong");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    fetchPayments();

    return () => controller.abort();
  }, [role]);

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-BD", {
      style: "currency",
      currency: "BDT",
      maximumFractionDigits: 2,
    }).format(amount);

  const filteredPayments = payments.filter((payment) => {
    const keyword = search.toLowerCase().trim();

    const matchesSearch =
      !keyword ||
      (payment.stripePaymentIntentId || "").toLowerCase().includes(keyword) ||
      (payment.stripeSessionId || "").toLowerCase().includes(keyword) ||
      payment._id.toLowerCase().includes(keyword) ||
      (payment.buyerProfile?.email || "").toLowerCase().includes(keyword);

    const matchesStatus =
      statusFilter === "all" || payment.paymentStatus === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.max(1, Math.ceil(filteredPayments.length / pageSize));
  const visiblePayments = filteredPayments.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const stats = {
    total: payments.length,
    paid: payments.filter((p) => p.paymentStatus === "paid").length,
    failed: payments.filter((p) => p.paymentStatus === "failed").length,
    verifiedRevenue: payments
      .filter((p) => p.paymentStatus === "paid")
      .reduce((sum, p) => sum + p.totalAmount, 0),
  };

  if (role !== "admin") {
    return (
      <p className="p-6 text-sm text-muted-foreground">
        Payments are available to administrators only.
      </p>
    );
  }

  if (loading) {
    return <p className="p-6">Loading payments...</p>;
  }

  if (error) {
    return <p className="p-6 text-red-500">{error}</p>;
  }

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-bold">Payment Management</h1>
        <p className="text-sm text-muted-foreground">
          Review verified transactions recorded by the payment gateway.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Total Transactions", value: stats.total },
          { label: "Paid", value: stats.paid },
          { label: "Failed", value: stats.failed },
          { label: "Verified Revenue", value: formatCurrency(stats.verifiedRevenue) },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl border bg-card p-5">
            <p className="text-sm text-muted-foreground">{stat.label}</p>
            <p className="mt-2 text-2xl font-bold">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search by transaction ID..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full rounded-lg border bg-background py-2 pl-10 pr-4 text-sm"
          />
        </div>

        <select
          aria-label="Filter by payment status"
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setCurrentPage(1);
          }}
          className="rounded-lg border bg-background px-4 py-2 text-sm"
        >
          <option value="all">All Statuses</option>
          <option value="paid">Paid</option>
          <option value="pending">Pending</option>
          <option value="failed">Failed</option>
          <option value="refunded">Refunded</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-xl border">
        <table className="w-full text-left text-sm">
          <thead className="bg-muted">
            <tr>
              <th className="p-4">Transaction ID</th>
              <th className="p-4">Stripe Session ID</th>
              <th className="p-4">Order ID</th>
              <th className="p-4">Buyer</th>
              <th className="p-4">Gateway</th>
              <th className="p-4">Amount</th>
              <th className="p-4">Status</th>
              <th className="p-4">Validated</th>
            </tr>
          </thead>

          <tbody>
            {visiblePayments.length === 0 ? (
              <tr>
                <td colSpan={8} className="p-10 text-center">
                  <CreditCard className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
                  <p>No payments found.</p>
                </td>
              </tr>
            ) : (
              visiblePayments.map((payment) => (
                <tr key={payment._id} className="border-t">
                  <td className="p-4 font-mono text-xs">
                    {payment.stripePaymentIntentId || "—"}
                  </td>
                  <td className="max-w-56 break-all p-4 font-mono text-xs">
                    {payment.stripeSessionId || "—"}
                  </td>
                  <td className="p-4 font-mono text-xs">{payment._id}</td>
                  <td className="p-4">
                    <p className="font-medium">
                      {payment.buyerProfile?.name || "Unknown buyer"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {payment.buyerProfile?.email || payment.buyerId}
                    </p>
                  </td>
                  <td className="p-4">{payment.paymentGateway || "Stripe"}</td>
                  <td className="p-4">{formatCurrency(payment.totalAmount)}</td>
                  <td className="p-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs capitalize ${
                        payment.paymentStatus === "paid"
                          ? "bg-green-100 text-green-700"
                          : payment.paymentStatus === "failed"
                            ? "bg-red-100 text-red-700"
                            : payment.paymentStatus === "refunded"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {payment.paymentStatus}
                    </span>
                  </td>
                  <td className="p-4">
                    {payment.paidAt
                      ? new Date(payment.paidAt).toLocaleDateString("en-GB")
                      : "Not validated"}
                  </td>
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
    </div>
  );
}
