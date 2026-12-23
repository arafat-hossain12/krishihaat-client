"use client";

import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";
import { api, errorMessage } from "@/lib/api";
import { useFetch } from "@/lib/useFetch";
import type { Batch } from "@/lib/types";
import { useAuth } from "@/components/AuthProvider";
import ConfirmModal from "@/components/ConfirmModal";
import DashHeader from "@/components/DashHeader";
import SafeImg from "@/components/SafeImg";
import VerifyNotice from "@/components/VerifyNotice";
import { EmptyState, ErrorBox, StatusBadge, TableSkeleton } from "@/components/ui";
import { fmtDate, taka } from "@/lib/utils";

type Action = { batch: Batch; kind: "delete" | "dispatched" | "delivered" | "cancelled" };

const COPY: Record<Action["kind"], { title: string; confirm: string; danger?: boolean; text: (b: Batch) => string }> = {
  delete: { title: "Delete this batch?", confirm: "Delete", danger: true, text: (b) => `"${b.title}" will be removed. Batches with confirmed orders cannot be deleted.` },
  dispatched: { title: "Mark as dispatched?", confirm: "Mark dispatched", text: () => "All confirmed orders of this batch will move to dispatched." },
  delivered: { title: "Mark as delivered?", confirm: "Mark delivered", text: () => "All dispatched orders of this batch will move to delivered. This is final." },
  cancelled: { title: "Cancel this batch?", confirm: "Cancel batch", danger: true, text: () => "Harvest failed? All paid orders will become Cancelled with payment status Refund Pending. This cannot be undone." },
};

export default function MyBatches() {
  const { me } = useAuth();
  const { data, error, loading, reload } = useFetch(() => api<Batch[]>("/api/operator/batches"), []);
  const [action, setAction] = useState<Action | null>(null);
  const [busy, setBusy] = useState(false);
  const verified = Boolean(me?.isVerified);

  const run = async () => {
    if (!action) return;
    setBusy(true);
    try {
      if (action.kind === "delete") {
        await api(`/api/batches/${action.batch._id}`, { method: "DELETE" });
        toast.success("Batch deleted");
      } else {
        await api(`/api/batches/${action.batch._id}/status`, { method: "PATCH", body: { status: action.kind } });
        toast.success(`Batch marked ${action.kind}`);
      }
      setAction(null);
      reload();
    } catch (err) {
      toast.error(errorMessage(err));
      setAction(null);
    } finally {
      setBusy(false);
    }
  };

  const c = action ? COPY[action.kind] : null;

  return (
    <>
      <DashHeader title="My Batches" subtitle="Manage your listings, orders and delivery status."
        action={verified ? <Link href="/dashboard/operator/add-batch" className="btn btn-primary btn-sm">Add batch</Link> : undefined} />
      {me && !me.isVerified && <VerifyNotice />}
      {loading && <TableSkeleton />}
      {error && <ErrorBox message={error} onRetry={reload} />}
      {data && data.length === 0 && <EmptyState title="No batches yet" text="Publish your first harvest batch." action={verified ? <Link href="/dashboard/operator/add-batch" className="btn btn-primary btn-sm">Add batch</Link> : undefined} />}
      {data && data.length > 0 && (
        <div className="overflow-x-auto rounded-box border border-base-300 bg-base-100">
          <table className="table">
            <thead><tr><th>Batch</th><th>Crop</th><th>Harvest</th><th>Sold / total</th><th>Price/kg</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {data.map((b) => (
                <tr key={b._id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <SafeImg src={b.image} alt="" className="h-12 w-12 shrink-0 rounded-lg object-cover" />
                      <span className="font-semibold">{b.title}</span>
                    </div>
                  </td>
                  <td>{b.cropName}</td>
                  <td>{fmtDate(b.harvestDate)}</td>
                  <td>{b.totalKg - b.availableKg} / {b.totalKg} kg</td>
                  <td>{taka(b.pricePerKg)}</td>
                  <td><StatusBadge value={b.status} /></td>
                  <td>
                    <div className="flex flex-wrap gap-1">
                      <Link href={`/dashboard/operator/my-batches/${b._id}`} className="btn btn-outline btn-xs">View Orders</Link>
                      {b.status === "open" && <Link href={`/dashboard/operator/my-batches/${b._id}#edit`} className={`btn btn-outline btn-xs ${verified ? "" : "btn-disabled"}`}>Edit</Link>}
                      {b.status === "open" && <button disabled={!verified} className="btn btn-primary btn-xs" onClick={() => setAction({ batch: b, kind: "dispatched" })}>Mark Dispatched</button>}
                      {b.status === "dispatched" && <button disabled={!verified} className="btn btn-primary btn-xs" onClick={() => setAction({ batch: b, kind: "delivered" })}>Mark Delivered</button>}
                      {b.status === "open" && <button disabled={!verified} className="btn btn-error btn-outline btn-xs" onClick={() => setAction({ batch: b, kind: "cancelled" })}>Cancel Batch</button>}
                      <button className="btn btn-ghost btn-xs text-error" onClick={() => setAction({ batch: b, kind: "delete" })}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <ConfirmModal open={!!action} danger={c?.danger} busy={busy} title={c?.title || ""} confirmLabel={c?.confirm}
        message={action && c ? c.text(action.batch) : ""} onConfirm={run} onCancel={() => !busy && setAction(null)} />
    </>
  );
}
