"use client";

import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { api } from "@/lib/api";
import { useFetch } from "@/lib/useFetch";
import DashHeader from "@/components/DashHeader";
import { ErrorBox, StatCard } from "@/components/ui";
import { taka } from "@/lib/utils";

interface Stats {
  totalUsers: number; totalBuyers: number; totalOperators: number; pendingOperators: number; totalCrops: number;
  totalBatches: number; openBatches: number; totalOrders: number; totalRevenue: number;
  revenueByCategory: { category: string; revenue: number }[];
  ordersPerMonth: { month: string; orders: number; revenue: number }[];
}

export default function AdminOverview() {
  const { data, error, loading, reload } = useFetch(() => api<Stats>("/api/admin/stats"), []);
  return (
    <>
      <DashHeader title="Admin overview" subtitle="Platform activity at a glance." />
      {error && <ErrorBox message={error} onRetry={reload} />}
      {loading && <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <div key={i} className="skeleton h-28" />)}</div>}
      {data && (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard label="Total users" value={data.totalUsers} hint={`${data.totalBuyers} buyers`} />
            <StatCard label="Operators" value={data.totalOperators} hint={`${data.pendingOperators} waiting for verification`} />
                        <StatCard label="Batches" value={data.totalBatches} hint={`${data.openBatches} open`} />
            <StatCard label="Paid orders" value={data.totalOrders} />
            <StatCard label="Total revenue" value={taka(data.totalRevenue)} hint="Valid payments only" />
          </div>
          <div className="mt-6 grid gap-6 xl:grid-cols-2">
            <div className="rounded-box border border-base-300 bg-base-100 p-5">
              <h2 className="mb-4 font-bold">Revenue by category</h2>
              {data.revenueByCategory.length === 0 ? <p className="py-10 text-center text-sm opacity-60">No paid orders yet.</p> : (
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data.revenueByCategory}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
                      <XAxis dataKey="category" tick={{ fontSize: 11 }} /><YAxis tick={{ fontSize: 11 }} />
                      <Tooltip formatter={(v) => taka(Number(v))} />
                      <Bar dataKey="revenue" fill="var(--color-primary)" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>
            <div className="rounded-box border border-base-300 bg-base-100 p-5">
              <h2 className="mb-4 font-bold">Paid orders per month</h2>
              {data.ordersPerMonth.length === 0 ? <p className="py-10 text-center text-sm opacity-60">No paid orders yet.</p> : (
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data.ordersPerMonth}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
                      <XAxis dataKey="month" tick={{ fontSize: 11 }} /><YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                      <Tooltip />
                      <Line type="monotone" dataKey="orders" stroke="var(--color-accent)" strokeWidth={3} dot />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
}
