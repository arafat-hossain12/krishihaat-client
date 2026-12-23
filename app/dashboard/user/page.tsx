"use client";

import Link from "next/link";
import { api } from "@/lib/api";
import { useFetch } from "@/lib/useFetch";
import { useAuth } from "@/components/AuthProvider";
import DashHeader from "@/components/DashHeader";
import { ErrorBox, StatCard } from "@/components/ui";
import { taka } from "@/lib/utils";

interface Stats { totalOrders: number; activeOrders: number; deliveredOrders: number; totalKg: number; totalPaid: number }

export default function UserOverview() {
  const { me } = useAuth();
  const { data, error, loading, reload } = useFetch(() => api<Stats>("/api/orders/stats"), []);
  return (
    <>
      <DashHeader title={`Hello, ${me?.name.split(" ")[0] ?? ""}`} subtitle="Here is a summary of your pre-orders."
        action={<Link href="/batches" className="btn btn-primary btn-sm">Browse harvests</Link>} />
      {error && <ErrorBox message={error} onRetry={reload} />}
      {loading && <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{[0, 1, 2, 3].map((i) => <div key={i} className="skeleton h-28" />)}</div>}
      {data && (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Total orders" value={data.totalOrders} />
          <StatCard label="Active orders" value={data.activeOrders} hint="Confirmed or dispatched" />
          <StatCard label="Total kg purchased" value={`${data.totalKg} kg`} />
          <StatCard label="Total spent" value={taka(data.totalPaid)} />
        </div>
      )}
    </>
  );
}
