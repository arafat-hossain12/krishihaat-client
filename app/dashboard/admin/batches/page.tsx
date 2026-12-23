"use client";

import Link from "next/link";
import { useState } from "react";
import { api } from "@/lib/api";
import { useFetch } from "@/lib/useFetch";
import type { Batch } from "@/lib/types";
import DashHeader from "@/components/DashHeader";
import SafeImg from "@/components/SafeImg";
import { EmptyState, ErrorBox, StatusBadge, TableSkeleton } from "@/components/ui";
import { fmtDate, taka } from "@/lib/utils";

export default function AdminBatches() {
  const { data, error, loading, reload } = useFetch(() => api<Batch[]>("/api/admin/batches"), []);
  const [filter, setFilter] = useState("");
  const rows = data?.filter((b) => !filter || b.status === filter);
  return (
    <>
      <DashHeader title="All Batches" subtitle="Every batch on the platform, in any status."
        action={
          <select className="select select-bordered select-sm capitalize" value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter by status">
            <option value="">All statuses</option>
            {["open", "dispatched", "delivered", "cancelled"].map((s) => <option key={s}>{s}</option>)}
          </select>
        } />
      {loading && <TableSkeleton />}
      {error && <ErrorBox message={error} onRetry={reload} />}
      {data && data.length === 0 && <EmptyState title="No batches yet" />}
      {data && data.length > 0 && rows && rows.length === 0 && <EmptyState title={`No ${filter} batches`} />}
      {rows && rows.length > 0 && (
        <div className="overflow-x-auto rounded-box border border-base-300 bg-base-100">
          <table className="table">
            <thead><tr><th>Batch</th><th>Operator</th><th>Crop</th><th>Harvest</th><th>Sold / total</th><th>Price/kg</th><th>Status</th></tr></thead>
            <tbody>
              {rows.map((b) => (
                <tr key={b._id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <SafeImg src={b.image} alt="" className="h-10 w-10 shrink-0 rounded-lg object-cover" />
                      <Link href={`/batches/${b._id}`} className="font-semibold hover:text-primary">{b.title}</Link>
                    </div>
                  </td>
                  <td>{b.farmName || b.operatorName}<p className="text-xs opacity-60">{b.operatorEmail}</p></td>
                  <td>{b.cropName}<p className="text-xs opacity-60">{b.category}</p></td>
                  <td>{fmtDate(b.harvestDate)}</td><td>{b.totalKg - b.availableKg} / {b.totalKg} kg</td><td>{taka(b.pricePerKg)}</td><td><StatusBadge value={b.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
