
"use client";

import { useEffect, useState } from "react";
import {
  ShoppingBag,
  Wallet,
  Download,
  Star,
  ArrowUpRight,
} from "lucide-react";

interface BuyerOverviewData {
  totalPurchases: number;
  totalSpent: number;
  downloadableProducts: number;
  totalReviews: number;
}

export default function BuyerOverview() {
  const [data, setData] = useState<BuyerOverviewData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchOverview() {
      try {
        const response = await fetch(
          "http://localhost:5000/api/buyer/overview",
          {
            credentials: "include",
          }
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Failed to fetch overview");
        }

        setData(result.data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    }

    fetchOverview();
  }, []);

  const stats = [
    {
      title: "Total Purchases",
      value: data?.totalPurchases ?? 0,
      icon: ShoppingBag,
      style: "bg-blue-50 text-blue-600",
    },
    {
      title: "Total Amount Spent",
      value: `৳${(data?.totalSpent ?? 0).toLocaleString("en-BD")}`,
      icon: Wallet,
      style: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Downloadable Products",
      value: data?.downloadableProducts ?? 0,
      icon: Download,
      style: "bg-violet-50 text-violet-600",
    },
    {
      title: "Total Reviews",
      value: data?.totalReviews ?? 0,
      icon: Star,
      style: "bg-amber-50 text-amber-600",
    },
  ];

  if (loading) {
    return (
      <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="h-36 animate-pulse rounded-2xl bg-gray-100"
          />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="mt-8 rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-600">
        Error: {error}
      </div>
    );
  }

  return (
    <div className="mt-8 space-y-7">
      <div>
        <h2 className="text-xl font-bold text-gray-900">
          Buyer Overview
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Track your purchases, downloads and reviews.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="group rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex justify-between">
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.style}`}>
                  <Icon size={23} />
                </div>
                <ArrowUpRight
                  size={19}
                  className="text-gray-300 group-hover:text-orange-500"
                />
              </div>

              <div className="mt-5">
                <p className="text-sm text-gray-500">{item.title}</p>
                <h3 className="mt-2 text-3xl font-bold text-gray-900">
                  {item.value}
                </h3>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
