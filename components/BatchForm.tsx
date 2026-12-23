"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { api, errorMessage } from "@/lib/api";
import { useFetch } from "@/lib/useFetch";
import { DISTRICTS } from "@/lib/constants";
import type { Batch, Crop } from "@/lib/types";
import { isHttpUrl, toDateInput, tomorrowISO } from "@/lib/utils";

export interface BatchFormValues {
  cropId: string; title: string; description: string; image: string; district: string;
  harvestDate: string; totalKg: string; pricePerKg: string; minOrderKg: string; deliveryCharge: string;
}

const empty: BatchFormValues = {
  cropId: "", title: "", description: "", image: "", district: "", harvestDate: "",
  totalKg: "", pricePerKg: "", minOrderKg: "1", deliveryCharge: "",
};

export const valuesFromBatch = (b: Batch): BatchFormValues => ({
  cropId: b.cropId, title: b.title, description: b.description, image: b.image, district: b.district,
  harvestDate: toDateInput(b.harvestDate), totalKg: String(b.totalKg), pricePerKg: String(b.pricePerKg),
  minOrderKg: String(b.minOrderKg), deliveryCharge: String(b.deliveryCharge),
});

export default function BatchForm({
  initial, editing = false, soldKg = 0, submitLabel, onSubmit,
}: {
  initial?: BatchFormValues; editing?: boolean; soldKg?: number; submitLabel: string;
  onSubmit: (v: BatchFormValues) => Promise<void>;
}) {
  const [v, setV] = useState<BatchFormValues>(initial || empty);
  const [busy, setBusy] = useState(false);
  const [aiBusy, setAiBusy] = useState(false);
  const { data: crops } = useFetch(() => api<Crop[]>("/api/crops", { auth: false }), []);

  const set = (k: keyof BatchFormValues) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setV((s) => ({ ...s, [k]: e.target.value }));

  const pickCrop = (id: string) => {
    const c = crops?.find((x) => x._id === id);
    setV((s) => ({ ...s, cropId: id, image: s.image || c?.image || "" }));
  };

  const cropName = crops?.find((c) => c._id === v.cropId)?.name;

  const aiDescribe = async () => {
    if (!cropName || !v.district) return void toast.error("Choose a crop and district first");
    setAiBusy(true);
    try {
      const res = await api<{ description: string }>("/api/ai/describe", {
        method: "POST", body: { cropName, district: v.district, harvestDate: v.harvestDate, notes: v.title },
      });
      setV((s) => ({ ...s, description: res.description }));
      toast.success("Description drafted. Edit it as you like.");
    } catch (err) {
      toast.error(errorMessage(err));
    } finally {
      setAiBusy(false);
    }
  };

  const validate = () => {
    if (!v.cropId) return "Choose a crop";
    if (v.title.trim().length < 5) return "Title must be at least 5 characters";
    if (v.description.trim().length < 20) return "Description must be at least 20 characters";
    if (!isHttpUrl(v.image.trim())) return "Image must be a valid link (https://...)";
    if (!v.district) return "Choose a district";
    if (!v.harvestDate || v.harvestDate < tomorrowISO()) return "Harvest date must be in the future";
    const total = Number(v.totalKg), min = Number(v.minOrderKg), price = Number(v.pricePerKg), del = Number(v.deliveryCharge);
    if (!Number.isInteger(total) || total < 1) return "Total kg must be a whole number";
    if (editing && total < soldKg) return `Total kg cannot be lower than the ${soldKg} kg already sold`;
    if (!Number.isInteger(min) || min < 1) return "Minimum order must be a whole number";
    if (min > total) return "Minimum order cannot be more than total kg";
    if (!(price >= 1)) return "Price per kg must be at least 1";
    if (v.deliveryCharge === "" || !(del >= 0)) return "Enter a delivery charge (0 if free)";
    return null;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const problem = validate();
    if (problem) return void toast.error(problem);
    setBusy(true);
    try { await onSubmit(v); } catch (err) { toast.error(errorMessage(err)); } finally { setBusy(false); }
  };

  const L = ({ label, children }: { label: string; children: React.ReactNode }) => (
    <label className="block"><span className="mb-1 block text-sm font-semibold">{label}</span>{children}</label>
  );

  return (
    <form onSubmit={submit} className="space-y-5 rounded-box border border-base-300 bg-base-100 p-5 sm:p-6" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <L label="Crop">
          <select className="select select-bordered w-full" value={v.cropId} disabled={editing} onChange={(e) => pickCrop(e.target.value)}>
            <option value="">Choose a crop</option>
            {crops?.map((c) => <option key={c._id} value={c._id}>{c.name} ({c.category})</option>)}
          </select>
        </L>
        <L label="District">
          <select className="select select-bordered w-full" value={v.district} onChange={set("district")}>
            <option value="">Choose district</option>{DISTRICTS.map((d) => <option key={d}>{d}</option>)}
          </select>
        </L>
      </div>
      <L label="Batch title"><input className="input input-bordered w-full" placeholder="e.g. Rajshahi Himsagar mango, first picking" value={v.title} onChange={set("title")} /></L>
      <L label="Description">
        <textarea className="textarea textarea-bordered w-full" rows={4} value={v.description} onChange={set("description")} />
        <button type="button" onClick={aiDescribe} disabled={aiBusy} className="btn btn-ghost btn-xs mt-1 text-primary">
          {aiBusy && <span className="loading loading-spinner loading-xs" />} ✨ Write with AI
        </button>
      </L>
      <L label="Image link"><input className="input input-bordered w-full" placeholder="https://..." value={v.image} onChange={set("image")} /></L>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <L label="Harvest date"><input type="date" min={tomorrowISO()} className="input input-bordered w-full" value={v.harvestDate} onChange={set("harvestDate")} /></L>
        <L label="Total kg"><input type="number" min={1} className="input input-bordered w-full" value={v.totalKg} onChange={set("totalKg")} /></L>
        <L label="Minimum order (kg)"><input type="number" min={1} className="input input-bordered w-full" value={v.minOrderKg} onChange={set("minOrderKg")} /></L>
        <L label="Price per kg (৳)"><input type="number" min={1} className="input input-bordered w-full" value={v.pricePerKg} onChange={set("pricePerKg")} /></L>
        <L label="Delivery charge (৳)"><input type="number" min={0} className="input input-bordered w-full" value={v.deliveryCharge} onChange={set("deliveryCharge")} /></L>
      </div>
      <button className="btn btn-primary" disabled={busy}>{busy && <span className="loading loading-spinner loading-sm" />} {submitLabel}</button>
    </form>
  );
}
