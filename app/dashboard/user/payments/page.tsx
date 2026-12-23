"use client";

import { api } from "@/lib/api";
import { useFetch } from "@/lib/useFetch";
import type { Payment } from "@/lib/types";
import DashHeader from "@/components/DashHeader";
import { EmptyState, ErrorBox, StatusBadge, TableSkeleton } from "@/components/ui";
import { fmtDate, taka } from "@/lib/utils";

export default function MyPayments() {
  const { data, error, loading, reload } = useFetch(() => api<Payment[]>("/api/payments/my"), []);
  return (
    <>
      <DashHeader title="Payments" subtitle="Your SSLCommerz transaction history." />
      {loading && <TableSkeleton />}
      {error && <ErrorBox message={error} onRetry={reload} />}
      {data && data.length === 0 && <EmptyState title="No payments yet" text="Payments appear here after you pay for an order." />}
      {data && data.length > 0 && (
        <div className="overflow-x-auto rounded-box border border-base-300 bg-base-100">
          <table className="table">
            <thead><tr><th>Transaction</th><th>Crop</th><th>Amount</th><th>Method</th><th>Date</th><th>Status</th></tr></thead>
            <tbody>
              {data.map((p) => (
                <tr key={p._id}>
                  <td className="font-mono text-xs">{p.tranId}</td><td>{p.cropName}</td><td>{taka(p.amount)}</td>
                  <td>{p.cardType || "-"}</td><td>{fmtDate(p.createdAt)}</td><td><StatusBadge value={p.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
