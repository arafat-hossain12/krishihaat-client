"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FiCalendar, FiMapPin } from "react-icons/fi";
import type { Batch } from "@/lib/types";
import { fmtDate, taka } from "@/lib/utils";
import SafeImg from "./SafeImg";

export default function BatchCard({ batch }: { batch: Batch }) {
  const soldOut = batch.availableKg <= 0;
  const pct = Math.round(((batch.totalKg - batch.availableKg) / batch.totalKg) * 100);
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35 }}
      className="group flex h-full flex-col overflow-hidden rounded-box border border-base-300 bg-base-100 hover:shadow-lg"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-base-200">
        <SafeImg src={batch.image} alt={batch.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <span className="absolute left-3 top-3 badge badge-primary">{batch.cropName}</span>
        {soldOut && <span className="absolute right-3 top-3 badge badge-error">Sold out</span>}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-2 min-h-[3rem] text-lg font-bold leading-snug">{batch.title}</h3>
        <p className="mt-1 truncate text-sm opacity-70">by {batch.farmName || batch.operatorName}</p>
        <div className="mt-3 space-y-1 text-sm opacity-80">
          <p className="flex items-center gap-2"><FiMapPin className="shrink-0" /> {batch.district}</p>
          <p className="flex items-center gap-2"><FiCalendar className="shrink-0" /> Harvest {fmtDate(batch.harvestDate)}</p>
        </div>
        <div className="mt-4">
          <div className="mb-1 flex justify-between text-xs font-semibold">
            <span>{batch.availableKg} kg available</span><span className="opacity-60">of {batch.totalKg} kg</span>
          </div>
          <progress className="progress progress-primary w-full" value={pct} max={100} />
        </div>
        <div className="mt-auto flex items-end justify-between pt-5">
          <p className="text-2xl font-extrabold text-primary">{taka(batch.pricePerKg)}<span className="text-sm font-semibold opacity-60"> /kg</span></p>
          <Link href={`/batches/${batch._id}`} className="btn btn-primary btn-sm">View Details</Link>
        </div>
      </div>
    </motion.article>
  );
}
