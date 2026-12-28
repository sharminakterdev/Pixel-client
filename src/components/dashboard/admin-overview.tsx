

"use client";
import { API_BASE_URL } from "@/lib/api";

import { useEffect, useState } from "react";
import {
  Users,
  Store,
  ShoppingBag,
  Package,
  Clock,
  TrendingUp,
  ArrowUpRight,
  Receipt,
  Wallet,
} from "lucide-react";
import AdminCharts, {
  type CategoryPoint,
  type MonthlyPoint,
} from "./admin-charts";

interface AdminOverviewData {
  totalUsers: number;
  totalSellers: number;
  totalBuyers: number;
  totalProducts: number;
  pendingProducts: number;
  totalOrders: number;
  grossRevenue: number;
  monthlyRevenue?: MonthlyPoint[];
  monthlyRegistrations?: MonthlyPoint[];
  categoryDistribution?: CategoryPoint[];
}

const AdminOverview = () => {
  const [data, setData] = useState<AdminOverviewData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOverview = async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/api/admin/overview`,
          {
            method: "GET",
            credentials: "include",
          }
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Failed to fetch dashboard data");
        }

        setData(result.data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOverview();
  }, []);

  const stats = [
    {
      title: "Total Users",
      value: data?.totalUsers,
      description: "Registered platform users",
      icon: Users,
      iconStyle: "bg-blue-50 text-blue-600",
    },
    {
      title: "Total Sellers",
      value: data?.totalSellers,
      description: "Active marketplace sellers",
      icon: Store,
      iconStyle: "bg-violet-50 text-violet-600",
    },
    {
      title: "Total Buyers",
      value: data?.totalBuyers,
      description: "Registered buyers",
      icon: ShoppingBag,
      iconStyle: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Total Products",
      value: data?.totalProducts,
      description: "Products in marketplace",
      icon: Package,
      iconStyle: "bg-orange-50 text-orange-600",
    },
    {
      title: "Pending Approvals",
      value: data?.pendingProducts,
      description: "Products waiting for review",
      icon: Clock,
      iconStyle: "bg-amber-50 text-amber-600",
    },
    {
      title: "Total Orders",
      value: data?.totalOrders,
      description: "Total platform orders",
      icon: Receipt,
      iconStyle: "bg-cyan-50 text-cyan-600",
    },
    {
      title: "Gross Revenue",
      value: data?.grossRevenue,
      description: "Total revenue from paid orders",
      icon: Wallet,
      iconStyle: "bg-green-50 text-green-600",
    },
  ];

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

  if (error) {
    return (
      <div className="mt-8 rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-600">
        Error: {error}
      </div>
    );
  }

  return (
    <div className="mt-8 space-y-7">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-gray-900">
            Platform Overview
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Monitor your marketplace performance and activities.
          </p>
        </div>

        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          Live data
        </div>
      </div>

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
                  {item.title === "Gross Revenue"
                    ? `৳${(item.value ?? 0).toLocaleString()}`
                    : (item.value ?? 0).toLocaleString()}
                </h3>

                <p className="mt-2 text-xs text-gray-400">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
            <TrendingUp size={21} />
          </div>

          <div>
            <h3 className="font-semibold text-gray-900">
              Marketplace Activity
            </h3>
            <p className="text-sm text-gray-500">
              Your platform statistics are connected to the database.
            </p>
          </div>
        </div>
      </div>

      <AdminCharts
        monthlyRevenue={data?.monthlyRevenue ?? []}
        monthlyRegistrations={data?.monthlyRegistrations ?? []}
        categoryDistribution={data?.categoryDistribution ?? []}
      />
    </div>
  );
};

export default AdminOverview;
