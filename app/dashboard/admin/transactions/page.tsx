"use client";

import { useState } from "react";
import { api } from "@/lib/api";
import { useFetch } from "@/lib/useFetch";
import type { Payment } from "@/lib/types";
import DashHeader from "@/components/DashHeader";
import { EmptyState, ErrorBox, StatCard, StatusBadge, TableSkeleton } from "@/components/ui";
import { fmtDate, taka } from "@/lib/utils";

export default function AdminTransactions() {
  const { data, error, loading, reload } = useFetch(() => api<{ payments: Payment[]; totalValidRevenue: number }>("/api/admin/payments"), []);
  const [filter, setFilter] = useState("");
  const rows = data?.payments.filter((p) => !filter || p.status === filter);
  return (
    <>
      <DashHeader title="Transactions" subtitle="All SSLCommerz payments."
        action={
          <select className="select select-bordered select-sm" value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter by status">
            <option value="">All statuses</option><option>VALID</option><option>FAILED</option><option>CANCELLED</option>
          </select>
        } />
      {loading && <TableSkeleton />}
      {error && <ErrorBox message={error} onRetry={reload} />}
      {data && (
        <>
          <div className="mb-6 max-w-xs"><StatCard label="Total valid revenue" value={taka(data.totalValidRevenue)} /></div>
          {data.payments.length === 0 ? <EmptyState title="No transactions yet" /> : rows && rows.length === 0 ? <EmptyState title={`No ${filter} transactions`} /> : (
            <div className="overflow-x-auto rounded-box border border-base-300 bg-base-100">
              <table className="table">
                <thead><tr><th>Transaction</th><th>Buyer</th><th>Operator</th><th>Crop</th><th>Amount</th><th>Method</th><th>Status</th><th>Date</th></tr></thead>
                <tbody>
                  {rows?.map((p) => (
                    <tr key={p._id}>
                      <td className="font-mono text-xs">{p.tranId}</td><td className="text-sm">{p.buyerEmail}</td><td className="text-sm">{p.operatorEmail}</td>
                      <td>{p.cropName}</td><td>{taka(p.amount)}</td><td>{p.cardType || "-"}</td><td><StatusBadge value={p.status} /></td><td>{fmtDate(p.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </>
  );
}
