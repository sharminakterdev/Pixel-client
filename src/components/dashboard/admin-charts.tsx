"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export interface MonthlyPoint {
  _id: string;
  revenue?: number;
  orders?: number;
  count?: number;
}

export interface CategoryPoint {
  _id: string | null;
  count: number;
}

interface AdminChartsProps {
  monthlyRevenue: MonthlyPoint[];
  monthlyRegistrations: MonthlyPoint[];
  categoryDistribution: CategoryPoint[];
}

const PIE_COLORS = [
  "#f97316",
  "#2563eb",
  "#8b5cf6",
  "#10b981",
  "#eab308",
  "#ef4444",
  "#06b6d4",
  "#ec4899",
];

const formatMonth = (value: string) => {
  if (!value) return "";
  const [year, month] = value.split("-");
  const date = new Date(Number(year), Number(month) - 1, 1);
  return date.toLocaleDateString("en-GB", {
    month: "short",
    year: "2-digit",
  });
};

const EmptyState = ({ message }: { message: string }) => (
  <p className="flex h-64 items-center justify-center text-sm text-gray-500">
    {message}
  </p>
);

const AdminCharts = ({
  monthlyRevenue,
  monthlyRegistrations,
  categoryDistribution,
}: AdminChartsProps) => {
  const revenueData = monthlyRevenue.map((point) => ({
    ...point,
    label: formatMonth(point._id),
  }));

  const registrationData = monthlyRegistrations.map((point) => ({
    ...point,
    label: formatMonth(point._id),
  }));

  const categoryData = categoryDistribution.map((point) => ({
    name: point._id || "Uncategorised",
    value: point.count,
  }));

  return (
    <div className="grid gap-5 xl:grid-cols-2">
      <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <h3 className="text-lg font-bold text-gray-900">
          Monthly Revenue
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          Verified revenue from paid orders.
        </p>

        {revenueData.length === 0 ? (
          <EmptyState message="No paid orders yet." />
        ) : (
          <div className="mt-5 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="label" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  name="Revenue (BDT)"
                  stroke="#f97316"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <h3 className="text-lg font-bold text-gray-900">
          Monthly Sales
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          Verified paid orders per month.
        </p>

        {revenueData.length === 0 ? (
          <EmptyState message="No paid orders yet." />
        ) : (
          <div className="mt-5 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="label" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar
                  dataKey="orders"
                  name="Paid orders"
                  fill="#8b5cf6"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <h3 className="text-lg font-bold text-gray-900">
          User Registrations
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          New accounts created each month.
        </p>

        {registrationData.length === 0 ? (
          <EmptyState message="No registrations recorded yet." />
        ) : (
          <div className="mt-5 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={registrationData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="label" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar
                  dataKey="count"
                  name="New users"
                  fill="#2563eb"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm xl:col-span-2">
        <h3 className="text-lg font-bold text-gray-900">
          Product Category Distribution
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          Approved products grouped by category.
        </p>

        {categoryData.length === 0 ? (
          <EmptyState message="No approved products yet." />
        ) : (
          <div className="mt-5 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={110}
                  label={(entry) => `${entry.name} (${entry.value})`}
                >
                  {categoryData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={PIE_COLORS[index % PIE_COLORS.length]}
                    />
                  ))}
                </Pie>
                <Legend />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}
      </section>
    </div>
  );
};

export default AdminCharts;
