"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "../ui";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
// start month, end month (0-based, inclusive)
const crops: { name: string; from: number; to: number }[] = [
  { name: "Mango", from: 4, to: 6 },
  { name: "Lychee", from: 4, to: 5 },
  { name: "Hilsa", from: 7, to: 9 },
  { name: "Honey", from: 2, to: 4 },
  { name: "Turmeric", from: 0, to: 2 },
  { name: "Winter rice", from: 10, to: 11 },
];

export default function SeasonCalendar() {
  return (
    <section className="section-y">
      <div className="container-page">
        <SectionHeading eyebrow="Harvest calendar" title="What is in season, when" subtitle="Plan your pre-orders around Bangladesh's natural harvest seasons." />
        <div className="overflow-x-auto rounded-box border border-base-300 bg-base-100 p-4 sm:p-6">
          <div className="min-w-[640px] space-y-3">
            <div className="grid grid-cols-[6rem_repeat(12,1fr)] text-center text-xs font-bold opacity-60">
              <span />{months.map((m) => <span key={m}>{m}</span>)}
            </div>
            {crops.map((c, i) => (
              <div key={c.name} className="grid grid-cols-[6rem_repeat(12,1fr)] items-center gap-y-1">
                <span className="text-sm font-semibold">{c.name}</span>
                {months.map((m, idx) => {
                  const on = idx >= c.from && idx <= c.to;
                  return (
                    <motion.span key={m} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05 + idx * 0.01 }}
                      className={`mx-0.5 h-6 rounded ${on ? "bg-primary" : "bg-base-200"}`} title={on ? `${c.name} in season (${m})` : ""} />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
