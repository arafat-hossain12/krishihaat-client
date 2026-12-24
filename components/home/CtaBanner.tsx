"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";

export default function CtaBanner() {
  return (
    <section className="section-y">
      <div className="container-page">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="field-rows relative overflow-hidden rounded-[2rem] bg-primary px-6 py-14 text-center text-primary-content sm:px-12">
          <h2 className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">Grow it. List it. Sell it before it is picked.</h2>
          <p className="mx-auto mt-4 max-w-xl opacity-90">Farmer groups across Bangladesh use KrishiHaat to sell their harvest in advance, at a fair price, to buyers who value fresh food.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/register" className="btn btn-accent btn-lg">Sell Your Harvest <FiArrowRight /></Link>
            <Link href="/batches" className="btn btn-outline btn-lg border-primary-content/60 text-primary-content hover:bg-primary-content hover:text-primary">Browse Harvests</Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
