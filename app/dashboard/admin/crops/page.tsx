"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { api, errorMessage } from "@/lib/api";
import { useFetch } from "@/lib/useFetch";
import { CATEGORIES } from "@/lib/constants";
import type { Crop } from "@/lib/types";
import ConfirmModal from "@/components/ConfirmModal";
import DashHeader from "@/components/DashHeader";
import { EmptyState, ErrorBox, TableSkeleton } from "@/components/ui";
import { isHttpUrl } from "@/lib/utils";

const blank = { name: "", category: CATEGORIES[0], image: "", season: "", description: "", isActive: true };

export default function AdminCrops() {
  const { data, error, loading, reload } = useFetch(() => api<Crop[]>("/api/crops/all"), []);
  const [form, setForm] = useState<(typeof blank & { _id?: string }) | null>(null);
  const [del, setDel] = useState<Crop | null>(null);
  const [busy, setBusy] = useState(false);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;
    if (form.name.trim().length < 2) return void toast.error("Crop name is required");
    if (!isHttpUrl(form.image.trim())) return void toast.error("Image must be a valid link (https://...)");
    setBusy(true);
    try {
      const body = { ...form, name: form.name.trim(), image: form.image.trim() };
      if (form._id) await api(`/api/crops/${form._id}`, { method: "PATCH", body });
      else await api("/api/crops", { method: "POST", body });
      toast.success(form._id ? "Crop updated" : "Crop added");
      setForm(null);
      reload();
    } catch (err) {
      toast.error(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const remove = async () => {
    if (!del) return;
    setBusy(true);
    try {
      await api(`/api/crops/${del._id}`, { method: "DELETE" });
      toast.success("Crop deleted");
      setDel(null);
      reload();
    } catch (err) {
      toast.error(errorMessage(err));
      setDel(null);
    } finally {
      setBusy(false);
    }
  };

  const toggle = async (c: Crop) => {
    try {
      await api(`/api/crops/${c._id}`, { method: "PATCH", body: { ...c, isActive: !c.isActive } });
      toast.success(c.isActive ? "Crop deactivated" : "Crop activated");
      reload();
    } catch (err) {
      toast.error(errorMessage(err));
    }
  };

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => (f ? { ...f, [k]: e.target.value } : f));

  return (
    <>
      <DashHeader title="Crops" subtitle="The catalogue operators choose from when listing a batch."
        action={<button className="btn btn-primary btn-sm" onClick={() => setForm({ ...blank })}>Add crop</button>} />
      {loading && <TableSkeleton />}
      {error && <ErrorBox message={error} onRetry={reload} />}
      {data && data.length === 0 && <EmptyState title="No crops yet" text="Add the first crop." />}
      {data && data.length > 0 && (
        <div className="overflow-x-auto rounded-box border border-base-300 bg-base-100">
          <table className="table">
            <thead><tr><th>Crop</th><th>Category</th><th>Season</th><th>Active</th><th /></tr></thead>
            <tbody>
              {data.map((c) => (
                <tr key={c._id}>
                  <td><div className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={c.image} alt="" className="h-10 w-10 rounded-lg object-cover" /><span className="font-semibold">{c.name}</span></div></td>
                  <td>{c.category}</td><td>{c.season || "-"}</td>
                  <td><input type="checkbox" className="toggle toggle-primary toggle-sm" checked={c.isActive} onChange={() => toggle(c)} aria-label="Active" /></td>
                  <td className="space-x-1 whitespace-nowrap text-right">
                    <button className="btn btn-outline btn-xs" onClick={() => setForm({ ...blank, ...c })}>Edit</button>
                    <button className="btn btn-ghost btn-xs text-error" onClick={() => setDel(c)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {form && (
        <dialog className="modal modal-open">
          <form onSubmit={save} className="modal-box space-y-3" noValidate>
            <h3 className="text-lg font-bold">{form._id ? "Edit crop" : "Add crop"}</h3>
            <label className="block"><span className="mb-1 block text-sm font-semibold">Name</span><input className="input input-bordered w-full" value={form.name} onChange={set("name")} /></label>
            <label className="block"><span className="mb-1 block text-sm font-semibold">Category</span>
              <select className="select select-bordered w-full" value={form.category} onChange={set("category")}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></label>
            <label className="block"><span className="mb-1 block text-sm font-semibold">Image link</span><input className="input input-bordered w-full" value={form.image} onChange={set("image")} placeholder="https://..." /></label>
            <label className="block"><span className="mb-1 block text-sm font-semibold">Season</span><input className="input input-bordered w-full" value={form.season} onChange={set("season")} placeholder="e.g. May - July" /></label>
            <label className="block"><span className="mb-1 block text-sm font-semibold">Description</span><textarea className="textarea textarea-bordered w-full" rows={3} value={form.description} onChange={set("description")} /></label>
            <div className="modal-action">
              <button type="button" className="btn btn-ghost" onClick={() => setForm(null)} disabled={busy}>Cancel</button>
              <button className="btn btn-primary" disabled={busy}>{busy && <span className="loading loading-spinner loading-sm" />} Save</button>
            </div>
          </form>
        </dialog>
      )}
      <ConfirmModal open={!!del} danger busy={busy} title="Delete this crop?" confirmLabel="Delete"
        message={`"${del?.name}" will be removed. Crops already used by batches cannot be deleted; deactivate them instead.`}
        onConfirm={remove} onCancel={() => !busy && setDel(null)} />
    </>
  );
}
