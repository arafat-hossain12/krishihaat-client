"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { api, errorMessage } from "@/lib/api";
import { DISTRICTS } from "@/lib/constants";
import type { Batch } from "@/lib/types";
import { isBdPhone, taka } from "@/lib/utils";
import { useAuth } from "./AuthProvider";
import ConfirmModal from "./ConfirmModal";

export default function OrderPanel({ batch }: { batch: Batch }) {
  const { status, me } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [qty, setQty] = useState(batch.minOrderKg);
  const [phone, setPhone] = useState("");
  const [district, setDistrict] = useState("");
  const [address, setAddress] = useState("");
  const [confirm, setConfirm] = useState(false);
  const [busy, setBusy] = useState(false);

  // Pre-fill delivery details from the profile once it loads.
  useEffect(() => {
    if (!me) return;
    setPhone((p) => p || me.phone);
    setDistrict((d) => d || me.district);
    setAddress((a) => a || me.address);
  }, [me]);

  const harvested = new Date(batch.harvestDate).getTime() <= Date.now();
  const soldOut = batch.availableKg <= 0;
  const subtotal = (Number.isFinite(qty) ? qty : 0) * batch.pricePerKg;
  const total = subtotal + batch.deliveryCharge;

  const closedReason = soldOut
    ? "Sold out"
    : batch.status !== "open"
      ? `This batch is ${batch.status}`
      : harvested
        ? "The harvest date has passed. Orders are closed"
        : "";

  if (status === "loading") return <div className="skeleton h-72 w-full" />;

  if (status === "unauthenticated") {
    return (
      <div className="rounded-box border border-base-300 bg-base-100 p-6 text-center">
        <p className="font-bold">Log in to pre-order</p>
        <p className="mt-1 text-sm opacity-70">You need a buyer account to reserve kilograms.</p>
        <Link href={`/login?next=${encodeURIComponent(pathname)}`} className="btn btn-primary mt-4 w-full">Login</Link>
        <Link href="/register" className="btn btn-ghost btn-sm mt-2 w-full">Create account</Link>
      </div>
    );
  }

  if (me && me.role !== "user") {
    return (
      <div className="rounded-box border border-base-300 bg-base-200 p-6 text-center text-sm">
        <button className="btn btn-disabled w-full" disabled>Pre-order Now</button>
        <p className="mt-3">Only buyers can place orders.</p>
      </div>
    );
  }

  const validate = () => {
    if (!Number.isInteger(qty) || qty < batch.minOrderKg) return `Minimum order is ${batch.minOrderKg} kg`;
    if (qty > batch.availableKg) return `Only ${batch.availableKg} kg left`;
    if (!isBdPhone(phone)) return "Enter a valid Bangladeshi mobile number, e.g. 01712345678";
    if (!district) return "Choose a delivery district";
    if (address.trim().length < 8) return "Enter your full delivery address";
    return null;
  };

  const submit = async () => {
    setBusy(true);
    try {
      const res = await api<{ gatewayUrl: string }>("/api/orders", {
        method: "POST",
        body: { batchId: batch._id, quantityKg: qty, buyerPhone: phone, deliveryDistrict: district, deliveryAddress: address.trim() },
      });
      toast.loading("Redirecting to the payment page…");
      window.location.href = res.gatewayUrl;
    } catch (err) {
      toast.error(errorMessage(err));
      setConfirm(false);
      setBusy(false);
      router.refresh();
    }
  };

  return (
    <div className="rounded-box border border-base-300 bg-base-100 p-6">
      <h2 className="text-lg font-bold">Pre-order this harvest</h2>
      <div className="mt-4 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          <label className="block"><span className="mb-1 block text-sm font-semibold">Name</span>
            <input className="input input-bordered w-full" value={me?.name || ""} readOnly /></label>
          <label className="block"><span className="mb-1 block text-sm font-semibold">Email</span>
            <input className="input input-bordered w-full" value={me?.email || ""} readOnly /></label>
        </div>
        <label className="block">
          <span className="mb-1 block text-sm font-semibold">Quantity (kg)</span>
          <input type="number" min={batch.minOrderKg} max={batch.availableKg} step={1} className="input input-bordered w-full" value={Number.isNaN(qty) ? "" : qty} onChange={(e) => setQty(e.target.value === "" ? NaN : Number(e.target.value))} />
          <span className="mt-1 block text-xs opacity-60">Min {batch.minOrderKg} kg · {batch.availableKg} kg available</span>
        </label>
        <label className="block"><span className="mb-1 block text-sm font-semibold">Mobile number</span>
          <input className="input input-bordered w-full" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="01712345678" /></label>
        <label className="block"><span className="mb-1 block text-sm font-semibold">Delivery district</span>
          <select className="select select-bordered w-full" value={district} onChange={(e) => setDistrict(e.target.value)}>
            <option value="">Choose district</option>{DISTRICTS.map((d) => <option key={d}>{d}</option>)}
          </select></label>
        <label className="block"><span className="mb-1 block text-sm font-semibold">Delivery address</span>
          <textarea className="textarea textarea-bordered w-full" rows={2} value={address} onChange={(e) => setAddress(e.target.value)} placeholder="House, road, area" /></label>
      </div>

      <dl className="mt-5 space-y-1 border-t border-base-300 pt-4 text-sm">
        <div className="flex justify-between"><dt>{Number.isNaN(qty) ? 0 : qty} kg × {taka(batch.pricePerKg)}</dt><dd>{taka(subtotal)}</dd></div>
        <div className="flex justify-between"><dt>Delivery</dt><dd>{taka(batch.deliveryCharge)}</dd></div>
        <div className="flex justify-between text-lg font-extrabold"><dt>Total</dt><dd className="text-primary">{taka(total)}</dd></div>
      </dl>

      <button className="btn btn-primary mt-5 w-full" disabled={!!closedReason} onClick={() => { const p = validate(); if (p) toast.error(p); else setConfirm(true); }}>
        Pre-order Now
      </button>
      {closedReason && <p className="mt-2 text-center text-sm font-semibold text-error">{closedReason}</p>}
      <ConfirmModal open={confirm} title="Confirm your order" confirmLabel={`Pay ${taka(total)}`} busy={busy}
        message={`You are ordering ${qty} kg of ${batch.cropName}. You will be sent to SSLCommerz to pay ${taka(total)}. Kilograms are reserved only after a successful payment.`}
        onConfirm={submit} onCancel={() => !busy && setConfirm(false)} />
    </div>
  );
}
