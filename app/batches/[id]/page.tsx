"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { FiCalendar, FiMapPin, FiPackage, FiTruck, FiUser } from "react-icons/fi";
import { api } from "@/lib/api";
import { useFetch } from "@/lib/useFetch";
import type { Batch } from "@/lib/types";
import { daysUntil, fmtDate, taka } from "@/lib/utils";
import OrderPanel from "@/components/OrderPanel";
import SafeImg from "@/components/SafeImg";
import NotFound from "@/app/not-found";
import { ErrorBox, StatusBadge } from "@/components/ui";

export default function BatchDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: b, error, loading, reload } = useFetch(() => api<Batch>(`/api/batches/${id}`, { auth: false }), [id]);

  if (loading) {
    return (
      <div className="container-page grid gap-8 py-10 lg:grid-cols-3">
        <div className="skeleton h-96 lg:col-span-2" /><div className="skeleton h-96" />
      </div>
    );
  }
  if (error && /not found/i.test(error)) return <NotFound />;
  if (error || !b) {
    return (
      <div className="container-page py-16">
        <ErrorBox message={error || "Batch not found"} onRetry={reload} />
        <div className="mt-4 text-center"><Link href="/batches" className="btn btn-ghost btn-sm">Back to all batches</Link></div>
      </div>
    );
  }

  const left = daysUntil(b.harvestDate);
  const pct = Math.round(((b.totalKg - b.availableKg) / b.totalKg) * 100);

  return (
    <div className="container-page py-10">
      <Link href="/batches" className="text-sm font-semibold text-primary hover:underline">← All batches</Link>
      <div className="mt-4 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="overflow-hidden rounded-box border border-base-300 bg-base-200">
            <SafeImg src={b.image} alt={b.title} className="aspect-[16/9] w-full object-cover" />
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="badge badge-primary">{b.cropName}</span>
            <span className="badge badge-soft badge-secondary">{b.category}</span>
            <StatusBadge value={b.status} />
            {b.status === "open" && left > 0 && <span className="badge badge-soft badge-accent">Harvest in {left} day{left === 1 ? "" : "s"}</span>}
          </div>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight">{b.title}</h1>
          <p className="mt-4 leading-relaxed opacity-80">{b.description}</p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              { icon: FiPackage, label: "Minimum order", value: `${b.minOrderKg} kg` },
              { icon: FiMapPin, label: "Grown in", value: b.district },
              { icon: FiCalendar, label: "Harvest date", value: fmtDate(b.harvestDate) },
              { icon: FiTruck, label: "Delivery charge", value: taka(b.deliveryCharge) },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-3 rounded-box border border-base-300 p-4">
                <Icon className="h-5 w-5 text-primary" />
                <div><p className="text-xs opacity-60">{label}</p><p className="font-semibold">{value}</p></div>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-box border border-base-300 p-4">
            <h2 className="mb-2 flex items-center gap-2 font-bold"><FiUser className="text-primary" /> About the operator</h2>
            <p className="text-sm"><b>{b.farmName || "Independent farm"}</b> · operated by {b.operatorName} · {b.district}</p>
          </div>

          <div className="mt-6 rounded-box border border-base-300 p-4">
            <div className="mb-2 flex justify-between text-sm font-semibold">
              <span>{b.availableKg} kg available</span><span className="opacity-60">{b.totalKg} kg total · min order {b.minOrderKg} kg</span>
            </div>
            <progress className="progress progress-primary w-full" value={pct} max={100} />
          </div>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-box border border-base-300 bg-base-100 p-6">
            <p className="text-sm opacity-60">Price</p>
            <p className="text-4xl font-extrabold text-primary">{taka(b.pricePerKg)}<span className="text-base font-semibold opacity-60"> /kg</span></p>
          </div>
          <OrderPanel batch={b} />
        </aside>
      </div>
    </div>
  );
}
