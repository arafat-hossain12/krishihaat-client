"use client";

import Link from "next/link";
import { api } from "@/lib/api";
import { useFetch } from "@/lib/useFetch";
import type { BatchList } from "@/lib/types";
import BatchCard from "../BatchCard";
import { CardSkeletons, EmptyState, ErrorBox, SectionHeading } from "../ui";

export default function LatestBatches() {
  const { data, error, loading, reload } = useFetch(
    () => api<BatchList>("/api/batches", { auth: false, query: { limit: 6, available: true } }),
    []
  );

  return (
    <section className="section-y">
      <div className="container-page">
        <SectionHeading eyebrow="Fresh listings" title="Latest harvest batches" subtitle="Open batches with kilograms still available to pre-order." />
        {loading && <CardSkeletons />}
        {error && <ErrorBox message={error} onRetry={reload} />}
        {data && data.batches.length === 0 && <EmptyState title="No open batches yet" text="Check back soon. New harvests are listed every week." />}
        {data && data.batches.length > 0 && (
          <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {data.batches.map((b) => <BatchCard key={b._id} batch={b} />)}
            </div>
            <div className="mt-10 text-center"><Link href="/batches" className="btn btn-outline">See all harvests</Link></div>
          </>
        )}
      </div>
    </section>
  );
}
