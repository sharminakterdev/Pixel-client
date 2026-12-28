"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Download, Package } from "lucide-react";
import { API_BASE_URL } from "@/lib/api";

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
  const [downloadError, setDownloadError] = useState("");
  const [downloadingProductId, setDownloadingProductId] = useState<string | null>(null);

  useEffect(() => {
    if (role !== "buyer") return;

    const fetchOrder = async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/api/orders/buyer`,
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

    queueMicrotask(fetchOrder);
  }, [role, id]);

  const formatAmount = (amount: number) =>
    `৳${amount.toLocaleString("en-BD", { minimumFractionDigits: 2 })}`;

  const downloadProduct = async (productId: string) => {
    if (!order) return;
    setDownloadingProductId(productId);
    setDownloadError("");
    try {
      const response = await fetch(
        `${API_BASE_URL}/api/orders/${encodeURIComponent(order._id)}/download/${encodeURIComponent(productId)}`,
        { credentials: "include" }
      );
      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.message || "Unable to download this product.");
      }

      const contentDisposition = response.headers.get("Content-Disposition") || "";
      const encodedName = contentDisposition.match(/filename\*=UTF-8''([^;]+)/i)?.[1];
      const filename = encodedName
        ? decodeURIComponent(encodedName)
        : "pixelmart-download";
      const url = window.URL.createObjectURL(await response.blob());
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => window.URL.revokeObjectURL(url), 1000);
    } catch (downloadRequestError) {
      setDownloadError(
        downloadRequestError instanceof Error
          ? downloadRequestError.message
          : "Unable to download this product."
      );
    } finally {
      setDownloadingProductId(null);
    }
  };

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
        {downloadError && (
          <p role="alert" className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
            {downloadError}
          </p>
        )}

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
              {order.paymentStatus === "paid" && (
                <button
                  type="button"
                  onClick={() => downloadProduct(item.productId)}
                  disabled={downloadingProductId === item.productId}
                  className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Download size={16} />
                  {downloadingProductId === item.productId ? "Preparing…" : "Download"}
                </button>
              )}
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