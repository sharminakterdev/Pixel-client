
"use client";
import { API_BASE_URL } from "@/lib/api";

import { useEffect, useState } from "react";

import {
  Package,
  CheckCircle,
  Clock,
  XCircle,
  ShoppingBag,
  Wallet,
  Star,
  ArrowUpRight,
} from "lucide-react";

import SellerSalesChart, {
  type MonthlySale,
} from "./seller-sales-chart";

import SellerBestSelling from "./seller-best-selling";

// Best Selling Product Type
interface BestSellingProduct {
  _id: string;
  name: string;
  price: number;
  thumbnail: string;
  status: "pending" | "approved" | "rejected";
  totalSales: number;
  rating: number;
}

// Seller Dashboard API Response Type
interface SellerOverviewData {
  totalProducts: number;
  approvedProducts: number;
  pendingProducts: number;
  rejectedProducts: number;
  totalSales: number;
  estimatedEarnings: number;
  averageRating: number;
  monthlySales: MonthlySale[];
  bestSellingProducts: BestSellingProduct[];
}

const SellerOverview = () => {
  const [data, setData] = useState<SellerOverviewData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch Seller Dashboard Data
  useEffect(() => {
    const fetchOverview = async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/api/seller/overview`,
          {
            method: "GET",
            credentials: "include",
          }
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(
            result.message || "Failed to fetch seller overview"
          );
        }

        setData(result.data);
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

    fetchOverview();
  }, []);

  // Dashboard Statistics
  const stats = [
    {
      title: "Total Products",
      value: data?.totalProducts ?? 0,
      description: "All your submitted products",
      icon: Package,
      iconStyle: "bg-blue-50 text-blue-600",
    },
    {
      title: "Approved Products",
      value: data?.approvedProducts ?? 0,
      description: "Products approved by admin",
      icon: CheckCircle,
      iconStyle: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Pending Products",
      value: data?.pendingProducts ?? 0,
      description: "Products waiting for review",
      icon: Clock,
      iconStyle: "bg-amber-50 text-amber-600",
    },
    {
      title: "Rejected Products",
      value: data?.rejectedProducts ?? 0,
      description: "Products rejected by admin",
      icon: XCircle,
      iconStyle: "bg-red-50 text-red-600",
    },
    {
      title: "Total Sales",
      value: data?.totalSales ?? 0,
      description: "Total products sold",
      icon: ShoppingBag,
      iconStyle: "bg-violet-50 text-violet-600",
    },
    {
      title: "Estimated Earnings",
      value: `৳${(
        data?.estimatedEarnings ?? 0
      ).toLocaleString("en-BD")}`,
      description: "Earnings from paid orders",
      icon: Wallet,
      iconStyle: "bg-orange-50 text-orange-600",
    },
    {
      title: "Average Rating",
      value: data?.averageRating ?? 0,
      description: "Average product rating",
      icon: Star,
      iconStyle: "bg-yellow-50 text-yellow-600",
    },
  ];

  // Loading State
  if (loading) {
    return (
      <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 7 }).map((_, index) => (
          <div
            key={index}
            className="h-36 animate-pulse rounded-2xl border border-gray-100 bg-gray-100"
          />
        ))}
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="mt-8 rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-600">
        Error: {error}
      </div>
    );
  }

  return (
    <div className="mt-8 space-y-7">

      {/* Seller Overview Header */}
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-gray-900">
            Seller Overview
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Monitor your products, sales and earnings.
          </p>
        </div>

        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          Live data
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="group rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-orange-200 hover:shadow-lg"
            >
              <div className="flex items-start justify-between">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.iconStyle}`}
                >
                  <Icon size={23} strokeWidth={1.8} />
                </div>

                <ArrowUpRight
                  size={19}
                  className="text-gray-300 transition-colors group-hover:text-orange-500"
                />
              </div>

              <div className="mt-5">
                <p className="text-sm font-medium text-gray-500">
                  {item.title}
                </p>

                <h3 className="mt-2 text-3xl font-bold tracking-tight text-gray-900">
                  {typeof item.value === "number"
                    ? item.value.toLocaleString()
                    : item.value}
                </h3>

                <p className="mt-2 text-xs text-gray-400">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Monthly Sales & Earnings Chart */}
      <SellerSalesChart
        data={data?.monthlySales ?? []}
      />

      {/* Best Selling Products Table */}
      <SellerBestSelling
        products={data?.bestSellingProducts ?? []}
      />

    </div>
  );
};

export default SellerOverview;


