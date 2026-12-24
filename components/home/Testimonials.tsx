"use client";

import { motion } from "framer-motion";
import { FaStar, FaQuoteLeft } from "react-icons/fa";
import { SectionHeading } from "../ui";

const reviews = [
  { name: "Nusrat J.", place: "Dhaka", text: "I pre-ordered 20 kg of Himsagar mangoes in April and they arrived two days after picking. Sweeter than anything from the market.", crop: "Mango buyer" },
  { name: "Arif H.", place: "Chattogram", text: "Paying online and seeing my kg reserved right away gave me real confidence. The tracking from open to delivered is very clear.", crop: "Rice buyer" },
  { name: "Mitu B.", place: "Sylhet", text: "The AI assistant suggested the right batch for my budget in seconds. Honey from Khulna was pure and fairly priced.", crop: "Honey buyer" },
];

export default function Testimonials() {
  return (
    <section className="section-y">
      <div className="container-page">
        <SectionHeading eyebrow="Buyer stories" title="What buyers say" subtitle="Sample feedback from families who pre-order with KrishiHaat." />
        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((r, i) => (
            <motion.figure key={r.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="flex h-full flex-col rounded-box border border-base-300 bg-base-100 p-6">
              <FaQuoteLeft className="mb-3 h-6 w-6 text-primary/40" />
              <div className="mb-3 flex gap-1 text-accent" aria-label="5 out of 5 stars">{[0, 1, 2, 3, 4].map((s) => <FaStar key={s} className="h-4 w-4" />)}</div>
              <blockquote className="flex-1 leading-relaxed opacity-80">{r.text}</blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-primary text-sm font-bold text-primary-content">{r.name[0]}</span>
                <span className="text-sm"><span className="block font-bold">{r.name}</span><span className="opacity-60">{r.crop}, {r.place}</span></span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
