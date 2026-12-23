"use client";

import Link from "next/link";
import { useState } from "react";
import { api } from "@/lib/api";
import { useFetch } from "@/lib/useFetch";
import type { Order } from "@/lib/types";
import DashHeader from "@/components/DashHeader";
import SafeImg from "@/components/SafeImg";
import { EmptyState, ErrorBox, StatusBadge, TableSkeleton } from "@/components/ui";
import { fmtDate, taka } from "@/lib/utils";

const FILTERS = ["all", "confirmed", "dispatched", "delivered", "cancelled", "failed"];

export default function MyOrders() {
  const { data, error, loading, reload } = useFetch(() => api<Order[]>("/api/orders/my"), []);
  const [filter, setFilter] = useState("all");
  const rows = data?.filter((o) => filter === "all" || o.status === filter);
  return (
    <>
      <DashHeader title="My Orders" subtitle="Every harvest you have pre-ordered."
        action={
          <select className="select select-bordered select-sm capitalize" value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter by status">
            {FILTERS.map((f) => <option key={f} value={f}>{f === "all" ? "All statuses" : f}</option>)}
          </select>
        } />
      {loading && <TableSkeleton />}
      {error && <ErrorBox message={error} onRetry={reload} />}
      {data && data.length === 0 && <EmptyState title="No orders yet" text="Pre-order your first harvest." action={<Link href="/batches" className="btn btn-primary btn-sm">Browse harvests</Link>} />}
      {data && data.length > 0 && rows && rows.length === 0 && <EmptyState title={`No ${filter} orders`} text="Try another status." />}
      {rows && rows.length > 0 && (
        <div className="overflow-x-auto rounded-box border border-base-300 bg-base-100">
          <table className="table">
            <thead><tr><th>Batch</th><th>Kg</th><th>Total</th><th>Harvest</th><th>Order</th><th>Payment</th></tr></thead>
            <tbody>
              {rows.map((o) => (
                <tr key={o._id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <SafeImg src={o.image} alt="" className="h-12 w-12 shrink-0 rounded-lg object-cover" />
                      <div className="min-w-0">
                        <Link href={`/batches/${o.batchId}`} className="font-semibold hover:text-primary">{o.batchTitle}</Link>
                        <p className="text-xs opacity-60">{o.farmName}</p>
                      </div>
                    </div>
                  </td>
                  <td>{o.quantityKg} kg</td><td>{taka(o.totalAmount)}</td><td>{fmtDate(o.harvestDate)}</td>
                  <td><StatusBadge value={o.status} /></td><td><StatusBadge value={o.paymentStatus} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
