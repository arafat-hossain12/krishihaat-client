"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { FiSearch, FiX } from "react-icons/fi";
import { api } from "@/lib/api";
import { useFetch } from "@/lib/useFetch";
import { CATEGORIES, DISTRICTS } from "@/lib/constants";
import type { BatchList } from "@/lib/types";
import BatchCard from "@/components/BatchCard";
import { CardSkeletons, EmptyState, ErrorBox, Pagination } from "@/components/ui";

const SORTS = [
  { value: "", label: "Latest" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "harvest-asc", label: "Harvest Date: Soonest" },
];

export default function BatchesClient() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const search = params.get("search") || "";
  const category = params.get("category") || "";
  const district = params.get("district") || "";
  const sort = params.get("sort") || "";
  const page = Math.max(1, parseInt(params.get("page") || "1", 10) || 1);

  const [text, setText] = useState(search);
  useEffect(() => setText(search), [search]);

  // Changing any filter resets to page 1; only the page buttons keep the page.
  const update = (changes: Record<string, string>, keepPage = false) => {
    const next = new URLSearchParams(params.toString());
    for (const [k, v] of Object.entries(changes)) (v ? next.set(k, v) : next.delete(k));
    if (!keepPage) next.delete("page");
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  // Debounce the search box so we do not hit the server on every key.
  useEffect(() => {
    if (text === search) return;
    const t = setTimeout(() => update({ search: text.trim() }), 400);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  const { data, error, loading, reload } = useFetch(
    () => api<BatchList>("/api/batches", { auth: false, query: { search, category, district, sort, page, limit: 9 } }),
    [search, category, district, sort, page]
  );

  const hasFilters = Boolean(search || category || district || sort);

  return (
    <div className="container-page py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Harvest Batches</h1>
        <p className="mt-2 opacity-70">Search, filter and pre-order fresh harvests from verified farmers.</p>
      </div>

      <div className="mb-8 grid gap-3 rounded-box border border-base-300 bg-base-100 p-4 sm:grid-cols-2 lg:grid-cols-5">
        <label className="input input-bordered flex items-center gap-2 lg:col-span-2">
          <FiSearch className="opacity-60" />
          <input className="grow" placeholder="Search crop or title" value={text} onChange={(e) => setText(e.target.value)} />
        </label>
        <select className="select select-bordered" value={category} onChange={(e) => update({ category: e.target.value })} aria-label="Category">
          <option value="">All categories</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select className="select select-bordered" value={district} onChange={(e) => update({ district: e.target.value })} aria-label="District">
          <option value="">All districts</option>
          {DISTRICTS.map((d) => <option key={d}>{d}</option>)}
        </select>
        <select className="select select-bordered" value={sort} onChange={(e) => update({ sort: e.target.value })} aria-label="Sort">
          {SORTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>
      </div>

      {data && (
        <div className="mb-4 flex items-center justify-between text-sm opacity-70">
          <span>{data.total} batch{data.total === 1 ? "" : "es"} found</span>
          {hasFilters && (
            <button className="btn btn-ghost btn-xs" onClick={() => { setText(""); router.replace(pathname, { scroll: false }); }}>
              <FiX /> Clear filters
            </button>
          )}
        </div>
      )}

      {loading && <CardSkeletons count={9} />}
      {error && <ErrorBox message={error} onRetry={reload} />}
      {!loading && data && data.batches.length === 0 && (
        <EmptyState title="No batches match your search" text="Try a different crop, district or category." action={<button className="btn btn-primary btn-sm" onClick={() => { setText(""); router.replace(pathname); }}>Clear filters</button>} />
      )}
      {!loading && data && data.batches.length > 0 && (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.batches.map((b) => <BatchCard key={b._id} batch={b} />)}
          </div>
          <Pagination page={data.page} pages={data.totalPages} onChange={(p) => { update({ page: String(p) }, true); window.scrollTo({ top: 0, behavior: "smooth" }); }} />
        </>
      )}
    </div>
  );
}
