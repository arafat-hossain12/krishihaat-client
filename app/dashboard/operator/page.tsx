"use client";

import Link from "next/link";
import { api } from "@/lib/api";
import { useFetch } from "@/lib/useFetch";
import { useAuth } from "@/components/AuthProvider";
import DashHeader from "@/components/DashHeader";
import VerifyNotice from "@/components/VerifyNotice";
import { ErrorBox, StatCard } from "@/components/ui";
import { taka } from "@/lib/utils";

interface Stats { totalBatches: number; openBatches: number; totalKgSold: number; totalRevenue: number }

export default function OperatorOverview() {
  const { me } = useAuth();
  const { data, error, loading, reload } = useFetch(() => api<Stats>("/api/operator/stats"), []);
  return (
    <>
      <DashHeader title={me?.farmName || "Operator dashboard"} subtitle="Your farm's batches and sales."
        action={me?.isVerified ? <Link href="/dashboard/operator/add-batch" className="btn btn-primary btn-sm">Add batch</Link> : undefined} />
      {me && !me.isVerified && <VerifyNotice />}
      {error && <ErrorBox message={error} onRetry={reload} />}
      {loading && <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{[0, 1, 2, 3].map((i) => <div key={i} className="skeleton h-28" />)}</div>}
      {data && (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Total batches" value={data.totalBatches} />
          <StatCard label="Open batches" value={data.openBatches} />
          <StatCard label="Kg sold" value={`${data.totalKgSold} kg`} />
          <StatCard label="Revenue" value={taka(data.totalRevenue)} hint="Valid payments only" />
        </div>
      )}
    </>
  );
}
