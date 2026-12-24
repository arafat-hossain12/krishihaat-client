"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FiMapPin, FiArrowRight } from "react-icons/fi";
import { SectionHeading } from "../ui";

const districts = [
  { name: "Rajshahi", note: "Himsagar mangoes" },
  { name: "Dinajpur", note: "Rice and lychee" },
  { name: "Khulna", note: "Sundarban honey" },
  { name: "Bogura", note: "Chilli and vegetables" },
  { name: "Pabna", note: "Turmeric and spices" },
  { name: "Cox's Bazar", note: "Fresh sea fish" },
  { name: "Sylhet", note: "Tea-garden produce" },
  { name: "Cumilla", note: "Seasonal fruits" },
];

export default function TopDistricts() {
  return (
    <section className="section-y bg-base-200">
      <div className="container-page">
        <SectionHeading eyebrow="Where it grows" title="Top harvest districts" subtitle="Tap a district to see the batches growing there right now." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {districts.map((d, i) => (
            <motion.div key={d.name} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 4) * 0.06 }}>
              <Link href={`/batches?district=${encodeURIComponent(d.name)}`}
                className="group flex items-center gap-4 rounded-box border border-base-300 bg-base-100 p-4 transition hover:-translate-y-1 hover:border-primary hover:shadow-lg">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-accent/20 text-accent-content"><FiMapPin className="h-5 w-5" /></span>
                <span className="min-w-0 flex-1">
                  <span className="block font-bold">{d.name}</span>
                  <span className="block truncate text-sm opacity-65">{d.note}</span>
                </span>
                <FiArrowRight className="shrink-0 opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
