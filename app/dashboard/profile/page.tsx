"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { api, errorMessage } from "@/lib/api";
import { DISTRICTS } from "@/lib/constants";
import type { Me } from "@/lib/types";
import { useAuth } from "@/components/AuthProvider";
import DashHeader from "@/components/DashHeader";
import { isBdPhone, isHttpUrl } from "@/lib/utils";

export default function ProfilePage() {
  const { me, refreshMe } = useAuth();
  const [f, setF] = useState({ name: "", image: "", phone: "", district: "", address: "", farmName: "" });
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (me) setF({ name: me.name, image: me.image, phone: me.phone, district: me.district, address: me.address, farmName: me.farmName });
  }, [me]);

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF((s) => ({ ...s, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (f.name.trim().length < 2) return void toast.error("Name is required");
    if (f.image.trim() && !isHttpUrl(f.image.trim())) return void toast.error("Photo must be a valid link (https://...)");
    if (f.phone && !isBdPhone(f.phone)) return void toast.error("Enter a valid Bangladeshi mobile number");
    setBusy(true);
    try {
      await api<Me>("/api/users/me", { method: "PATCH", body: { ...f, name: f.name.trim(), image: f.image.trim() } });
      await refreshMe();
      toast.success("Profile updated");
    } catch (err) {
      toast.error(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  if (!me) return <div className="skeleton h-80 w-full" />;

  return (
    <>
      <DashHeader title="My profile" subtitle={`${me.email} · ${me.role}`} />
      <form onSubmit={submit} className="max-w-2xl space-y-4 rounded-box border border-base-300 bg-base-100 p-5 sm:p-6" noValidate>
        <div className="flex items-center gap-4">
          <div className="avatar"><div className="w-16 rounded-full ring ring-primary ring-offset-2 ring-offset-base-100">
            {f.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={f.image} alt="" referrerPolicy="no-referrer" />
            ) : <span className="grid h-full w-full place-items-center bg-primary text-xl font-bold text-primary-content">{me.name.charAt(0).toUpperCase()}</span>}
          </div></div>
          <label className="block flex-1"><span className="mb-1 block text-sm font-semibold">Photo link</span><input className="input input-bordered w-full" value={f.image} onChange={set("image")} placeholder="https://..." /></label>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block"><span className="mb-1 block text-sm font-semibold">Email (read-only)</span><input className="input input-bordered w-full" value={me.email} readOnly /></label>
          <label className="block"><span className="mb-1 block text-sm font-semibold">Role (read-only)</span><input className="input input-bordered w-full capitalize" value={me.role} readOnly /></label>
        </div>
        <label className="block"><span className="mb-1 block text-sm font-semibold">Full name</span><input className="input input-bordered w-full" value={f.name} onChange={set("name")} /></label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block"><span className="mb-1 block text-sm font-semibold">Mobile number</span><input className="input input-bordered w-full" value={f.phone} onChange={set("phone")} /></label>
          <label className="block"><span className="mb-1 block text-sm font-semibold">District</span>
            <select className="select select-bordered w-full" value={f.district} onChange={set("district")}><option value="">Choose district</option>{DISTRICTS.map((d) => <option key={d}>{d}</option>)}</select></label>
        </div>
        <label className="block"><span className="mb-1 block text-sm font-semibold">Address</span><textarea className="textarea textarea-bordered w-full" rows={2} value={f.address} onChange={set("address")} /></label>
        {me.role === "operator" && (
          <label className="block"><span className="mb-1 block text-sm font-semibold">Farm / group name</span><input className="input input-bordered w-full" value={f.farmName} onChange={set("farmName")} /></label>
        )}
        <button className="btn btn-primary" disabled={busy}>{busy && <span className="loading loading-spinner loading-sm" />} Save changes</button>
      </form>
    </>
  );
}
