"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import PaymentResult from "@/components/PaymentResult";
import RequireAuth from "@/components/RequireAuth";

function Result() {
  const batchId = useSearchParams().get("batchId");
  return (
    <PaymentResult tone="warning" title="Payment cancelled" text="You cancelled the payment. Your order was not placed and nothing was charged."
      actions={[
        { href: batchId ? `/batches/${batchId}` : "/batches", label: "Try again", primary: true },
        { href: "/dashboard/user/orders", label: "My orders" },
      ]} />
  );
}

export default function Page() {
  return (
    <RequireAuth>
      <Suspense fallback={<div className="skeleton mx-auto my-20 h-64 w-full max-w-md" />}><Result /></Suspense>
    </RequireAuth>
  );
}
