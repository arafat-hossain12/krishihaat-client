"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { api } from "@/lib/api";
import { useAuth } from "@/components/AuthProvider";
import BatchForm from "@/components/BatchForm";
import DashHeader from "@/components/DashHeader";
import VerifyNotice from "@/components/VerifyNotice";

export default function AddBatch() {
  const { me } = useAuth();
  const router = useRouter();

  if (me && !me.isVerified) {
    return (
      <>
        <DashHeader title="Add a batch" />
        <VerifyNotice />
        <Link href="/dashboard/operator" className="btn btn-outline btn-sm">Back to overview</Link>
      </>
    );
  }

  return (
    <>
      <DashHeader title="Add a harvest batch" subtitle="List an upcoming harvest for buyers to pre-order." />
      <div className="mb-4 grid gap-4 rounded-box border border-base-300 bg-base-100 p-5 sm:grid-cols-3">
        {[["Operator name", me?.name], ["Operator email", me?.email], ["Farm name", me?.farmName]].map(([l, v]) => (
          <label key={l} className="block"><span className="mb-1 block text-sm font-semibold">{l}</span>
            <input className="input input-bordered w-full" value={v || ""} readOnly /></label>
        ))}
      </div>
      <BatchForm submitLabel="Publish batch" onSubmit={async (v) => {
        await api("/api/batches", { method: "POST", body: v });
        toast.success("Batch published");
        router.push("/dashboard/operator/my-batches");
      }} />
    </>
  );
}
