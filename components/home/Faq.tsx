"use client";

import { SectionHeading } from "../ui";

const faqs = [
  { q: "What does pre-order mean?", a: "You reserve and pay for kilograms of a harvest that is still growing. The farmer picks it after the order window and delivers it to you." },
  { q: "How do I pay?", a: "Payment is in BDT through SSLCommerz, using cards, mobile banking or net banking. Your order is confirmed only after the payment is verified." },
  { q: "What if a batch sells out while I am paying?", a: "Stock is reserved atomically on the server, so it can never be oversold. If the last kilograms are taken first, your order is marked for refund." },
  { q: "What happens if a farmer cancels a batch?", a: "Every confirmed order on that batch becomes cancelled and its payment is marked refund pending." },
  { q: "How do I sell my harvest?", a: "Register as an operator with your farm or group name. After an admin verifies you, you can create batches from active crops." },
];

export default function Faq() {
  return (
    <section className="section-y bg-base-200">
      <div className="container-page max-w-3xl">
        <SectionHeading eyebrow="Questions" title="Frequently asked questions" subtitle="Quick answers before you place your first pre-order." />
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <div key={f.q} className="collapse collapse-arrow rounded-box border border-base-300 bg-base-100">
              <input type="radio" name="home-faq" defaultChecked={i === 0} aria-label={f.q} />
              <div className="collapse-title font-bold">{f.q}</div>
              <div className="collapse-content text-sm leading-relaxed opacity-75"><p>{f.a}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
