
"use client";
import { API_BASE_URL } from "@/lib/api";

import { useEffect, useState } from "react";

type Sale = {
  orderId: string;
  productName: string;
  purchaseDate: string;
  quantity: number;
  grossSale: number;
  commission: number;
  netEarnings: number;
};

type SalesData = {
  totalSales: number;
  totalGrossSales: number;
  totalCommission: number;
  totalNetEarnings: number;
  sales: Sale[];
};

export default function SalesPage() {
  const [data, setData] = useState<SalesData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/seller/sales`, {
      credentials: "include",
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch sales");
        return res.json();
      })
      .then((result) => {
        if (!result.success) throw new Error(result.message);
        setData(result.data);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const money = (amount: number) =>
    `৳${amount.toFixed(2)}`;

  if (loading) return <p className="p-6">Loading sales...</p>;
  if (error) return <p className="p-6 text-red-500">{error}</p>;
  if (!data) return null;

  const cards = [
    ["Total Sales", data.totalSales],
    ["Gross Sales", money(data.totalGrossSales)],
    ["Commission (10%)", money(data.totalCommission)],
    ["Net Earnings (90%)", money(data.totalNetEarnings)],
  ];

  return (
    <div className="space-y-6 p-6">
      <h1 className="text-2xl font-bold">Sales Overview</h1>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(([title, value]) => (
          <div key={title} className="rounded-lg border bg-white p-5">
            <p className="text-sm text-gray-500">{title}</p>
            <h2 className="mt-2 text-xl font-bold">{value}</h2>
          </div>
        ))}
      </div>

      <div className="rounded-lg border bg-white p-5">
        <h2 className="mb-4 text-lg font-semibold">Sales History</h2>

        {data.sales.length === 0 ? (
          <p className="py-8 text-center text-gray-500">
            No Sales Yet
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px] text-sm">
              <thead>
                <tr className="border-b text-left">
                  <th className="p-3">Order ID</th>
                  <th className="p-3">Product</th>
                  <th className="p-3">Date</th>
                  <th className="p-3">Quantity</th>
                  <th className="p-3">Gross Sale</th>
                  <th className="p-3">Commission</th>
                  <th className="p-3">Net Earnings</th>
                </tr>
              </thead>

              <tbody>
                {data.sales.map((sale, index) => (
                  <tr key={`${sale.orderId}-${index}`} className="border-b">
                    <td className="p-3">{sale.orderId.slice(-8)}</td>
                    <td className="p-3">{sale.productName}</td>
                    <td className="p-3">
                      {new Date(sale.purchaseDate).toLocaleDateString()}
                    </td>
                    <td className="p-3">{sale.quantity}</td>
                    <td className="p-3">{money(sale.grossSale)}</td>
                    <td className="p-3">{money(sale.commission)}</td>
                    <td className="p-3">{money(sale.netEarnings)}</td>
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
