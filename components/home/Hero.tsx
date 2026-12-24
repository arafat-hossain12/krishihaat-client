"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { FiArrowRight, FiSearch } from "react-icons/fi";
import SafeImg from "../SafeImg";
import { api } from "@/lib/api";
import { useFetch } from "@/lib/useFetch";
import { daysUntil } from "@/lib/utils";
import type { BatchList } from "@/lib/types";

const cleanTitle = (t: string) => t.split(/\s[-–—|:]\s/)[0].replace(/[\s\-–—:|,]+$/, "").trim() || t;

export default function Hero() {
  // The batch harvesting soonest is shown as a live floating card.
  const { data } = useFetch(() => api<BatchList>("/api/batches", { auth: false, query: { limit: 1, available: true, sort: "harvest-asc" } }), []);
  const next = data?.batches[0];
  const router = useRouter();
  const [term, setTerm] = useState("");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = term.trim();
    router.push(q ? `/batches?search=${encodeURIComponent(q)}` : "/batches");
  };
  return (
    <section className="field-rows relative overflow-hidden bg-base-200">
      <div className="container-page grid items-center gap-10 pb-20 pt-16 lg:grid-cols-2 lg:pb-28 lg:pt-28">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="mb-5 inline-block rounded-full bg-primary/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-primary">
            Farm to home, before the harvest
          </span>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Pre-order this season&apos;s harvest, <span className="text-primary">straight from the farmer.</span>
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed opacity-75">
            Pre-order mangoes, rice, hilsa, honey and more straight from verified farmer groups across Bangladesh. Pay online, and we deliver when it is picked.
          </p>
          <form onSubmit={submit} role="search" className="mt-7 flex max-w-lg items-center gap-2 rounded-full border border-base-300 bg-base-100 p-1.5 pl-5 shadow-md focus-within:border-primary">
            <FiSearch className="h-5 w-5 shrink-0 opacity-50" aria-hidden />
            <input value={term} onChange={(e) => setTerm(e.target.value)} maxLength={60} aria-label="Search harvests"
              placeholder="Search crops, e.g. mango" className="min-w-0 flex-1 bg-transparent py-2 text-sm outline-none placeholder:opacity-50 sm:text-base" />
            <button type="submit" className="btn btn-primary rounded-full">Search</button>
          </form>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/batches" className="btn btn-primary btn-lg">Browse Harvests <FiArrowRight /></Link>
            <Link href="/register" className="btn btn-outline btn-lg">Sell Your Harvest</Link>
          </div>
          <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 text-sm">
            {[["64", "Districts"], ["6", "Crop categories"], ["100%", "Verified farmers"]].map(([v, l]) => (
              <div key={l}><dt className="text-2xl font-extrabold text-primary">{v}</dt><dd className="opacity-70">{l}</dd></div>
            ))}
          </dl>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }} className="relative">
          <div className="overflow-hidden rounded-[2rem] border-4 border-base-100 shadow-2xl">
            <SafeImg src="/hero.svg" alt="Farmers harvesting fresh produce" className="aspect-[9/7] w-full object-cover" />
          </div>
          <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 4 }}
            className="relative mt-4 w-full rounded-box border border-base-300 bg-base-100 p-3 shadow-xl sm:absolute sm:-bottom-8 sm:-right-4 sm:mt-0 sm:w-72">
            {next ? (
              <Link href={`/batches/${next._id}`} className="block">
                <div className="flex items-center gap-3">
                  <SafeImg src={next.image} alt={cleanTitle(next.title)} className="h-14 w-14 shrink-0 rounded-xl object-cover" />
                  <div className="min-w-0">
                    <p className="text-[0.7rem] font-bold uppercase tracking-wide text-primary">Next harvest</p>
                    <p className="truncate font-bold leading-tight">{cleanTitle(next.title)}</p>
                    <p className="truncate text-xs opacity-60">{next.farmName || next.operatorName}</p>
                  </div>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-base-300">
                  <div className="h-full rounded-full bg-accent" style={{ width: `${Math.round(((next.totalKg - next.availableKg) / next.totalKg) * 100)}%` }} />
                </div>
                <div className="mt-2 flex items-center justify-between text-xs">
                  <span className="opacity-65">{next.availableKg.toLocaleString("en-US")} kg left · {Math.max(0, daysUntil(next.harvestDate))} days to harvest</span>
                  <span className="text-sm font-extrabold">৳{next.pricePerKg}/kg</span>
                </div>
              </Link>
            ) : (
              <>
                <p className="text-xs opacity-60">Next harvest</p>
                <p className="font-bold">Fresh batches every week</p>
              </>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
