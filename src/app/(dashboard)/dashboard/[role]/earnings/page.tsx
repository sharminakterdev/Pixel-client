
"use client";
import { API_BASE_URL } from "@/lib/api";

import { useEffect, useState } from "react";
import {
  Wallet,
  TrendingUp,
  Percent,
  ShoppingBag,
  Loader2,
  AlertCircle,
} from "lucide-react";

interface EarningsHistory {
  orderId: string;
  productId: string;
  productName: string;
  purchaseDate: string;
  quantity: number;
  grossSale: number;
  platformCommission: number;
  netEarnings: number;
}

interface EarningsData {
  grossSales: number;
  platformCommission: number;
  netEarnings: number;
  commissionRate: number;
  totalSales: number;
  earningsHistory: EarningsHistory[];
}

export default function SellerEarningsPage() {
  const [earnings, setEarnings] = useState<EarningsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEarnings = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_BASE_URL}/api/seller/earnings`,
          {
            method: "GET",
            credentials: "include",
          }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || "Failed to fetch earnings"
          );
        }

        setEarnings(result.data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEarnings();
  }, []);

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-BD", {
      style: "currency",
      currency: "BDT",
      maximumFractionDigits: 2,
    }).format(amount);

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-BD", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-3 text-sm text-muted-foreground">
          Loading earnings...
        </span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[300px] flex-col items-center justify-center gap-3 rounded-xl border border-red-200 bg-red-50 p-6 text-center dark:border-red-900 dark:bg-red-950/20">
        <AlertCircle className="h-10 w-10 text-red-500" />
        <h2 className="text-lg font-semibold">
          Unable to Load Earnings
        </h2>
        <p className="text-sm text-muted-foreground">
          {error}
        </p>
        <button
          onClick={() => window.location.reload()}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (!earnings) return null;

  const summaryCards = [
    {
      title: "Gross Sales",
      value: formatCurrency(earnings.grossSales),
      description: "Total sales before commission",
      icon: TrendingUp,
      color: "text-blue-600",
      bg: "bg-blue-100 dark:bg-blue-950",
    },
    {
      title: "Platform Commission",
      value: formatCurrency(earnings.platformCommission),
      description: `${earnings.commissionRate}% platform commission`,
      icon: Percent,
      color: "text-orange-600",
      bg: "bg-orange-100 dark:bg-orange-950",
    },
    {
      title: "Net Earnings",
      value: formatCurrency(earnings.netEarnings),
      description: "Your earnings after commission",
      icon: Wallet,
      color: "text-green-600",
      bg: "bg-green-100 dark:bg-green-950",
    },
    {
      title: "Total Sales",
      value: earnings.totalSales.toString(),
      description: "Paid product items",
      icon: ShoppingBag,
      color: "text-purple-600",
      bg: "bg-purple-100 dark:bg-purple-950",
    },
  ];

  return (
    <div className="space-y-8 p-4 md:p-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Earnings
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Track your sales, platform commission, and net earnings.
        </p>
      </div>

      {/* Earnings Summary */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="rounded-xl border bg-card p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-muted-foreground">
                  {card.title}
                </p>

                <div className={`rounded-lg p-2 ${card.bg}`}>
                  <Icon className={`h-5 w-5 ${card.color}`} />
                </div>
              </div>

              <h2 className="mt-4 text-2xl font-bold">
                {card.value}
              </h2>

              <p className="mt-1 text-xs text-muted-foreground">
                {card.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Commission Information */}
      <div className="rounded-xl border bg-card p-5">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold">
              Platform Commission
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              PixelMart deducts 10% from each successful sale.
            </p>
          </div>

          <div className="rounded-lg bg-green-100 px-4 py-2 text-sm font-semibold text-green-700 dark:bg-green-950 dark:text-green-400">
            You receive 90%
          </div>
        </div>
      </div>

      {/* Earnings History */}
      <div className="overflow-hidden rounded-xl border bg-card">
        <div className="border-b p-5">
          <h2 className="text-lg font-semibold">
            Earnings History
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            History of your verified paid orders.
          </p>
        </div>

        {earnings.earningsHistory.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
            <div className="rounded-full bg-muted p-4">
              <Wallet className="h-8 w-8 text-muted-foreground" />
            </div>

            <h3 className="mt-4 font-semibold">
              No Earnings Yet
            </h3>

            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              Your earnings history will appear here after
              your products receive successful paid orders.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left text-sm">
              <thead className="bg-muted/50 text-muted-foreground">
                <tr>
                  <th className="px-5 py-4 font-medium">
                    Order ID
                  </th>
                  <th className="px-5 py-4 font-medium">
                    Product
                  </th>
                  <th className="px-5 py-4 font-medium">
                    Purchase Date
                  </th>
                  <th className="px-5 py-4 text-center font-medium">
                    Quantity
                  </th>
                  <th className="px-5 py-4 text-right font-medium">
                    Gross Sale
                  </th>
                  <th className="px-5 py-4 text-right font-medium">
                    Commission
                  </th>
                  <th className="px-5 py-4 text-right font-medium">
                    Net Earnings
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y">
                {earnings.earningsHistory.map((item, index) => (
                  <tr
                    key={`${item.orderId}-${item.productId}-${index}`}
                    className="transition-colors hover:bg-muted/30"
                  >
                    <td className="px-5 py-4 font-medium">
                      #{item.orderId.slice(-8)}
                    </td>

                    <td className="px-5 py-4">
                      <span className="font-medium">
                        {item.productName}
                      </span>
                    </td>

                    <td className="px-5 py-4 whitespace-nowrap">
                      {formatDate(item.purchaseDate)}
                    </td>

                    <td className="px-5 py-4 text-center">
                      {item.quantity}
                    </td>

                    <td className="px-5 py-4 text-right whitespace-nowrap">
                      {formatCurrency(item.grossSale)}
                    </td>

                    <td className="px-5 py-4 text-right whitespace-nowrap text-orange-600">
                      {formatCurrency(item.platformCommission)}
                    </td>

                    <td className="px-5 py-4 text-right whitespace-nowrap font-semibold text-green-600">
                      {formatCurrency(item.netEarnings)}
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
