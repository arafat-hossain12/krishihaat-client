"use client";

import { motion } from "framer-motion";
import { FiShield, FiTrendingUp, FiLock, FiClock, FiCheckCircle, FiRefreshCw } from "react-icons/fi";
import { SectionHeading } from "../ui";

const points = [
  { icon: FiShield, title: "Verified farmers only", text: "Every farmer group is checked by our admin team before they can list a single batch." },
  { icon: FiTrendingUp, title: "Fair price, no middlemen", text: "You pay the farm price per kg, so more of your money reaches the people who grow your food." },
  { icon: FiLock, title: "Secure BDT payments", text: "Pay through SSLCommerz with cards, mobile banking or net banking. Your card details never touch our servers." },
  { icon: FiClock, title: "Fresh after harvest", text: "Produce is picked after your order, then dispatched, so you get it at its freshest." },
  { icon: FiCheckCircle, title: "Your kg are guaranteed", text: "Stock is reserved the moment you pay, so a batch can never be sold twice." },
  { icon: FiRefreshCw, title: "Refund if a batch fails", text: "If a farmer cancels a batch, your paid order is marked for refund automatically." },
];

export default function WhyFarmers() {
  return (
    <section className="section-y">
      <div className="container-page">
        <SectionHeading eyebrow="Why KrishiHaat" title="Why buy straight from farmers" subtitle="Trust, freshness and fairness in every pre-order." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {points.map((p, i) => (
            <motion.div key={p.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 3) * 0.08 }}
              whileHover={{ y: -4 }}
              className="group rounded-box border border-base-300 bg-base-100 p-6 transition-shadow hover:shadow-lg">
              <span className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-content">
                <p.icon className="h-6 w-6" />
              </span>
              <h3 className="text-lg font-bold">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed opacity-70">{p.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
