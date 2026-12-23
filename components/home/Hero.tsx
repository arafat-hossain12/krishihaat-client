"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import SafeImg from "../SafeImg";

export default function Hero() {
  return (
    <section className="field-rows relative overflow-hidden bg-base-200">
      <div className="container-page grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="mb-4 inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
            Farm to home, before the harvest
          </span>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Pre-order this season&apos;s harvest, <span className="text-primary">straight from the farmer.</span>
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed opacity-75">
            Pre-order mangoes, rice, hilsa, honey and more straight from verified farmer groups across Bangladesh. Pay online, and we deliver when it is picked.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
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
            <SafeImg src="https://loremflickr.com/900/700/farm,harvest" alt="Farmers harvesting fresh produce" className="aspect-[9/7] w-full object-cover" />
          </div>
          <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 4 }}
            className="absolute -bottom-5 -left-3 rounded-box border border-base-300 bg-base-100 px-4 py-3 shadow-lg sm:-left-8">
            <p className="text-xs opacity-60">Next harvest</p>
            <p className="font-bold">Fresh batches every week</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
