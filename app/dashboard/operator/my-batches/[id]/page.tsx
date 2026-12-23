"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { api, errorMessage } from "@/lib/api";
import { useFetch } from "@/lib/useFetch";
import type { Batch, Order } from "@/lib/types";
import { useAuth } from "@/components/AuthProvider";
import BatchForm, { valuesFromBatch } from "@/components/BatchForm";
import ConfirmModal from "@/components/ConfirmModal";
import DashHeader from "@/components/DashHeader";
import VerifyNotice from "@/components/VerifyNotice";
import { EmptyState, ErrorBox, StatCard, StatusBadge } from "@/components/ui";
import { fmtDate, taka } from "@/lib/utils";

interface Detail {
  batch: Batch;
  orders: Order[];
  summary: { totalOrders: number; kgSold: number; kgLeft: number; revenue: number };
}

const NEXT: Record<string, { to: string; label: string; danger?: boolean }[]> = {
  open: [{ to: "dispatched", label: "Mark dispatched" }, { to: "cancelled", label: "Cancel batch", danger: true }],
  dispatched: [{ to: "delivered", label: "Mark delivered" }],
};

export default function ManageBatch() {
  const { id } = useParams<{ id: string }>();
  const { me } = useAuth();
  const { data, error, loading, reload } = useFetch(() => api<Detail>(`/api/batches/${id}/orders`), [id]);
  const [pending, setPending] = useState<{ to: string; label: string; danger?: boolean } | null>(null);
  const [busy, setBusy] = useState(false);

  const changeStatus = async () => {
    if (!pending) return;
    setBusy(true);
    try {
      await api(`/api/batches/${id}/status`, { method: "PATCH", body: { status: pending.to } });
      toast.success(`Batch is now ${pending.to}`);
      setPending(null);
      reload();
    } catch (err) {
      toast.error(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  if (loading) return <div className="skeleton h-96 w-full" />;
  if (error || !data) return <ErrorBox message={error || "Batch not found"} onRetry={reload} />;
  const { batch, orders, summary } = data;

  return (
    <>
      <Link href="/dashboard/operator/my-batches" className="text-sm font-semibold text-primary hover:underline">← My batches</Link>
      <DashHeader title={batch.title} subtitle={`${batch.district} · harvest ${fmtDate(batch.harvestDate)}`}
        action={<StatusBadge value={batch.status} />} />
      {me && !me.isVerified && <VerifyNotice />}

      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Paid orders" value={summary.totalOrders} />
        <StatCard label="Kg sold" value={`${summary.kgSold} kg`} />
        <StatCard label="Kg left" value={`${summary.kgLeft} kg`} />
        <StatCard label="Revenue" value={taka(summary.revenue)} />
      </div>

      {NEXT[batch.status] && (
        <div className="mb-6 flex flex-wrap gap-2">
          {NEXT[batch.status].map((n) => (
            <button key={n.to} disabled={!me?.isVerified} className={`btn btn-sm ${n.danger ? "btn-error btn-outline" : "btn-primary"}`} onClick={() => setPending(n)}>{n.label}</button>
          ))}
        </div>
      )}

      <h2 className="mb-3 text-lg font-bold">Orders</h2>
      {orders.length === 0 ? <EmptyState title="No paid orders yet" text="Orders appear here once buyers pay." /> : (
        <div className="mb-8 overflow-x-auto rounded-box border border-base-300 bg-base-100">
          <table className="table">
            <thead><tr><th>Buyer</th><th>Delivery</th><th>Qty</th><th>Total</th><th>Status</th></tr></thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o._id}>
                  <td className="font-semibold">{o.buyerName}<p className="text-xs font-normal opacity-60">{o.buyerEmail} · {o.buyerPhone}</p></td>
                  <td className="max-w-xs text-sm">{o.deliveryAddress}, {o.deliveryDistrict}</td>
                  <td>{o.quantityKg} kg</td><td>{taka(o.totalAmount)}</td>
                  <td><StatusBadge value={o.status} /><p className="mt-1"><StatusBadge value={o.paymentStatus} /></p></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {batch.status === "open" && me?.isVerified && (
        <>
          <h2 id="edit" className="mb-3 scroll-mt-24 text-lg font-bold">Edit batch</h2>
          <BatchForm editing soldKg={batch.totalKg - batch.availableKg} initial={valuesFromBatch(batch)} submitLabel="Save changes"
            onSubmit={async (v) => { await api(`/api/batches/${id}`, { method: "PATCH", body: v }); toast.success("Batch updated"); reload(); }} />
        </>
      )}

      <ConfirmModal open={!!pending} danger={pending?.danger} busy={busy} title={pending?.label || ""} confirmLabel="Yes, continue"
        message={pending?.to === "cancelled" ? "All confirmed orders will be cancelled and marked refund pending. This cannot be undone." : `All confirmed orders will move to ${pending?.to}.`}
        onConfirm={changeStatus} onCancel={() => !busy && setPending(null)} />
    </>
  );
}
