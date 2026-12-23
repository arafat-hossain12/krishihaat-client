"use client";

import { motion } from "framer-motion";
import { FiSearch, FiShoppingBag, FiCreditCard, FiTruck } from "react-icons/fi";
import { SectionHeading } from "../ui";

const steps = [
  { icon: FiSearch, title: "Find a batch", text: "Browse upcoming harvests by crop, district and price." },
  { icon: FiShoppingBag, title: "Pre-order kg", text: "Choose how many kilograms you want and add your delivery address." },
  { icon: FiCreditCard, title: "Pay securely", text: "Pay in BDT through SSLCommerz. Your kg are reserved after payment." },
  { icon: FiTruck, title: "Get it fresh", text: "The farmer harvests, dispatches and delivers to your door." },
];

export default function HowItWorks() {
  return (
    <section className="section-y bg-base-200">
      <div className="container-page">
        <SectionHeading eyebrow="Simple process" title="How KrishiHaat works" subtitle="Four easy steps from the field to your kitchen." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              className="relative rounded-box border border-base-300 bg-base-100 p-6">
              <span className="absolute right-4 top-3 text-5xl font-extrabold opacity-10">{i + 1}</span>
              <span className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary"><s.icon className="h-6 w-6" /></span>
              <h3 className="text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed opacity-70">{s.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
