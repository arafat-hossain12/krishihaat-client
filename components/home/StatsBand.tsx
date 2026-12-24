"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { api } from "@/lib/api";
import { useFetch } from "@/lib/useFetch";
import type { BatchList } from "@/lib/types";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, { duration: 1.6, ease: "easeOut", onUpdate: (v) => setValue(Math.round(v)) });
    return () => controls.stop();
  }, [inView, to]);
  return <span ref={ref}>{value.toLocaleString("en-US")}{suffix}</span>;
}

// Live numbers worked out from the open batches the API returns.
export default function StatsBand() {
  const { data } = useFetch(() => api<BatchList>("/api/batches", { auth: false, query: { limit: 50 } }), []);
  const batches = data?.batches ?? [];
  const stats = [
    { value: data?.total ?? 0, label: "Open batches right now" },
    { value: new Set(batches.map((b) => b.farmName || b.operatorName)).size, label: "Verified farmer groups selling" },
    { value: new Set(batches.map((b) => b.district)).size, label: "Districts with a harvest" },
    { value: batches.reduce((sum, b) => sum + Math.max(0, b.totalKg - b.availableKg), 0), suffix: " kg", label: "Already pre-ordered" },
  ];

  return (
    <section className="bg-secondary text-secondary-content">
      <div className="container-page grid grid-cols-2 gap-8 py-12 text-center lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label}>
            <p className="text-4xl font-extrabold text-accent sm:text-5xl">{data ? <Counter key={s.value} to={s.value} suffix={s.suffix} /> : "–"}</p>
            <p className="mt-2 text-sm opacity-80">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
