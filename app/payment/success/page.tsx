"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { api } from "@/lib/api";
import { useFetch } from "@/lib/useFetch";
import type { Order } from "@/lib/types";
import PaymentResult from "@/components/PaymentResult";
import RequireAuth from "@/components/RequireAuth";
import { PageSkeleton } from "@/components/RequireAuth";
import { taka } from "@/lib/utils";

function Result() {
  const params = useSearchParams();
  const tranId = params.get("tranId") || "";
  const soldout = params.get("soldout") === "1";
  const { data: order, loading } = useFetch(() => api<Order>(`/api/orders/tran/${tranId}`), [tranId]);

  if (loading) return <PageSkeleton />;

  if (soldout) {
    return (
      <PaymentResult tone="warning" title="Sorry, this batch just sold out"
        text={`Your payment${order ? ` of ${taka(order.totalAmount)}` : ""} was received, but the last kilograms were bought by another buyer a moment earlier. Your order is marked "refund pending" and the payment is kept on record for a refund.`}
        actions={[{ href: "/dashboard/user/orders", label: "View my orders", primary: true }, { href: "/batches", label: "Browse other batches" }]} />
    );
  }
  return (
    <PaymentResult tone="success" title="Payment successful"
      text={order ? `Your pre-order of ${order.quantityKg} kg of ${order.cropName} (${taka(order.totalAmount)}) is confirmed. Transaction: ${order.tranId}` : "Your pre-order is confirmed."}
      actions={[{ href: "/dashboard/user/orders", label: "View my orders", primary: true }, { href: "/batches", label: "Keep browsing" }]} />
  );
}

export default function SuccessPage() {
  return (
    <RequireAuth>
      <Suspense fallback={<PageSkeleton />}><Result /></Suspense>
    </RequireAuth>
  );
}
