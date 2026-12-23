import { Suspense } from "react";
import BatchesClient from "./BatchesClient";
import { CardSkeletons } from "@/components/ui";

export const metadata = { title: "Harvest Batches" };

export default function BatchesPage() {
  return (
    <Suspense fallback={<div className="container-page py-10"><CardSkeletons /></div>}>
      <BatchesClient />
    </Suspense>
  );
}
