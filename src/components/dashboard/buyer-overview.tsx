
"use client";
import { API_BASE_URL } from "@/lib/api";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ShoppingBag,
  Wallet,
  Download,
  Star,
  ArrowUpRight,
} from "lucide-react";

interface RecentPurchase {
  _id: string;
  items: { name: string; thumbnail: string }[];
  totalAmount: number;
  paidAt?: string | null;
}

interface RecentDownload {
  orderId: string;
  productId: string;
  productName: string;
  thumbnail: string;
  downloadedAt: string;
}

interface BuyerOverviewData {
  totalPurchases: number;
  totalSpent: number;
  downloadableProducts: number;
  totalReviews: number;
  recentPurchases?: RecentPurchase[];
  recentDownloads?: RecentDownload[];
}

export default function BuyerOverview() {
  const [data, setData] = useState<BuyerOverviewData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchOverview() {
      try {
        const response = await fetch(
          `${API_BASE_URL}/api/buyer/overview`,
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

  const recentPurchases = data?.recentPurchases ?? [];
  const recentDownloads = data?.recentDownloads ?? [];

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

      <div className="rounded-2xl border border-gray-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-gray-900">
              Recent purchases
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Your latest paid orders and downloads.
            </p>
          </div>
          <Link
            href="/dashboard/buyer/purchases"
            className="text-sm font-semibold text-orange-600 hover:text-orange-700"
          >
            View all →
          </Link>
        </div>

        {recentPurchases.length === 0 ? (
          <p className="mt-5 text-sm text-gray-500">
            You have no paid orders yet.
          </p>
        ) : (
          <ul className="mt-5 divide-y divide-gray-100">
            {recentPurchases.map((order) => (
              <li
                key={order._id}
                className="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-0 last:pb-0"
              >
                <div className="flex min-w-0 items-center gap-3">
                  {order.items[0]?.thumbnail ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={order.items[0].thumbnail}
                      alt=""
                      className="h-11 w-11 shrink-0 rounded-lg object-cover"
                    />
                  ) : (
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-orange-600">
                      <ShoppingBag size={18} />
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-gray-900">
                      {order.items.map((item) => item.name).join(", ")}
                    </p>
                    <p className="text-xs text-gray-500">
                      {order.paidAt
                        ? new Date(order.paidAt).toLocaleDateString("en-GB")
                        : "Payment confirmed"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span className="text-sm font-semibold text-gray-900">
                    ৳{order.totalAmount.toLocaleString("en-BD")}
                  </span>
                  <Link
                    href={`/dashboard/buyer/purchases/${order._id}`}
                    className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-700 transition hover:border-orange-300 hover:text-orange-600"
                  >
                    Details
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-6">
        <div>
          <h3 className="text-lg font-bold text-gray-900">
            Recently accessed downloads
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Your latest product file downloads.
          </p>
        </div>
        {recentDownloads.length === 0 ? (
          <p className="mt-5 text-sm text-gray-500">
            Your download history will appear here.
          </p>
        ) : (
          <ul className="mt-5 divide-y divide-gray-100">
            {recentDownloads.map((download, index) => (
              <li
                key={`${download.orderId}-${download.productId}-${index}`}
                className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
              >
                <div className="flex min-w-0 items-center gap-3">
                  {download.thumbnail ? (
                    <img
                      src={download.thumbnail}
                      alt=""
                      className="h-10 w-10 shrink-0 rounded-lg object-cover"
                    />
                  ) : (
                    <div className="h-10 w-10 shrink-0 rounded-lg bg-orange-50" />
                  )}
                  <p className="truncate text-sm font-medium text-gray-900">
                    {download.productName}
                  </p>
                </div>
                <time
                  className="shrink-0 text-xs text-gray-500"
                  dateTime={download.downloadedAt}
                >
                  {new Date(download.downloadedAt).toLocaleDateString("en-GB")}
                </time>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
