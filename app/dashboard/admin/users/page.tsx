"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { api, errorMessage } from "@/lib/api";
import { useFetch } from "@/lib/useFetch";
import type { AdminUser } from "@/lib/types";
import ConfirmModal from "@/components/ConfirmModal";
import DashHeader from "@/components/DashHeader";
import { ErrorBox, TableSkeleton } from "@/components/ui";
import { fmtDate } from "@/lib/utils";

export default function AdminUsers() {
  const { data, error, loading, reload } = useFetch(() => api<AdminUser[]>("/api/admin/users"), []);
  const [target, setTarget] = useState<AdminUser | null>(null);
  const [busy, setBusy] = useState(false);
  const [filter, setFilter] = useState("");

  const confirm = async () => {
    if (!target) return;
    setBusy(true);
    try {
      await api(`/api/admin/users/${target._id}/verify`, { method: "PATCH", body: { isVerified: !target.isVerified } });
      toast.success(target.isVerified ? "Verification removed" : `${target.name} is now verified`);
      setTarget(null);
      reload();
    } catch (err) {
      toast.error(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const rows = data?.filter((u) => !filter || u.role === filter);

  return (
    <>
      <DashHeader title="Users" subtitle="Verify operators so they can create batches."
        action={
          <select className="select select-bordered select-sm" value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter by role">
            <option value="">All roles</option><option value="user">Buyers</option><option value="operator">Operators</option><option value="admin">Admins</option>
          </select>
        } />
      {loading && <TableSkeleton />}
      {error && <ErrorBox message={error} onRetry={reload} />}
      {rows && (
        <div className="overflow-x-auto rounded-box border border-base-300 bg-base-100">
          <table className="table">
            <thead><tr><th>Photo</th><th>Name</th><th>Role</th><th>District</th><th>Joined</th><th>Verified</th></tr></thead>
            <tbody>
              {rows.map((u) => (
                <tr key={u._id}>
                  <td>
                    <div className="avatar"><div className="w-10 rounded-full">
                      {u.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={u.image} alt="" referrerPolicy="no-referrer" />
                      ) : <span className="grid h-full w-full place-items-center bg-primary text-sm font-bold text-primary-content">{u.name.charAt(0).toUpperCase()}</span>}
                    </div></div>
                  </td>
                  <td className="font-semibold">{u.name}<p className="text-xs font-normal opacity-60">{u.email}{u.farmName ? ` · ${u.farmName}` : ""}</p></td>
                  <td className="capitalize">{u.role}</td><td>{u.district || "-"}</td><td>{fmtDate(u.createdAt)}</td>
                  <td>
                    {u.role === "operator" ? (
                      <button className={`btn btn-xs ${u.isVerified ? "btn-success btn-soft" : "btn-primary"}`} onClick={() => setTarget(u)}>
                        {u.isVerified ? "Verified ✓" : "Verify"}
                      </button>
                    ) : <span className="opacity-40">-</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <ConfirmModal open={!!target} busy={busy} title={target?.isVerified ? "Remove verification?" : "Verify this operator?"}
        confirmLabel={target?.isVerified ? "Remove" : "Verify"} danger={target?.isVerified}
        message={target?.isVerified ? `${target?.name} will no longer be able to create or edit batches.` : `${target?.name} (${target?.farmName}) will be able to publish harvest batches.`}
        onConfirm={confirm} onCancel={() => !busy && setTarget(null)} />
    </>
  );
}
