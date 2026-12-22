"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export interface MonthlySale {
  _id: string; // যেমন: 2026-12
  totalSales: number;
  earnings: number;
}

const SellerSalesChart = ({ data }: { data: MonthlySale[] }) => {
  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold text-gray-900">
        Monthly Sales & Earnings
      </h2>
      <p className="mt-1 text-sm text-gray-500">
        Monthly performance from paid orders.
      </p>

      {data.length === 0 ? (
        <p className="mt-6 text-sm text-gray-500">
          No paid sales yet.
        </p>
      ) : (
        <div className="mt-6 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="_id" />
              <YAxis yAxisId="sales" allowDecimals={false} />
              <YAxis yAxisId="earnings" orientation="right" />
              <Tooltip />
              <Line
                yAxisId="sales"
                type="monotone"
                dataKey="totalSales"
                name="Sales"
                stroke="#2563eb"
                strokeWidth={2}
              />
              <Line
                yAxisId="earnings"
                type="monotone"
                dataKey="earnings"
                name="Earnings (BDT)"
                stroke="#ea580c"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
};

export default SellerSalesChart;