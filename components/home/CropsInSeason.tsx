"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import { api } from "@/lib/api";
import { useFetch } from "@/lib/useFetch";
import type { Crop } from "@/lib/types";
import SafeImg from "../SafeImg";
import { ErrorBox, SectionHeading } from "../ui";

export default function CropsInSeason() {
  const { data, error, loading, reload } = useFetch(() => api<Crop[]>("/api/crops", { auth: false }), []);
  const crops = (data || []).slice(0, 8);

  return (
    <section className="section-y bg-base-200">
      <div className="container-page">
        <SectionHeading eyebrow="Crops in season" title="Pick a crop, see its harvests" subtitle="Tap a crop to jump straight to its open batches." />
        {loading && (
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">{Array.from({ length: 8 }).map((_, i) => <div key={i} className="skeleton aspect-[4/3]" />)}</div>
        )}
        {error && <ErrorBox message={error} onRetry={reload} />}
        {!loading && !error && (
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {crops.map((c, i) => (
              <motion.div key={c._id} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 4) * 0.07 }}>
                <Link href={`/batches?search=${encodeURIComponent(c.name)}`}
                  className="group block overflow-hidden rounded-box border border-base-300 bg-base-100 transition hover:-translate-y-1 hover:shadow-xl">
                  <div className="relative overflow-hidden">
                    <SafeImg src={c.image} alt={c.name} className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105" />
                    <span className="absolute left-3 top-3 rounded-full bg-base-100/90 px-2.5 py-1 text-xs font-bold text-primary backdrop-blur">{c.category}</span>
                    <span className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-content opacity-0 transition group-hover:opacity-100"><FiArrowUpRight /></span>
                  </div>
                  <div className="p-4">
                    <h3 className="truncate font-bold">{c.name}</h3>
                    <p className="mt-1 text-sm opacity-65">{c.season || "Seasonal"}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
