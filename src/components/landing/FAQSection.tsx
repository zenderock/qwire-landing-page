"use client";

import { motion } from "framer-motion";
import { useState } from "react";

interface FAQItemProps {
  question: string;
  answer: string;
}

function FAQItem({ question, answer }: FAQItemProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="group border-b border-white/10">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex justify-between items-center py-6 cursor-pointer list-none outline-none w-full text-left"
      >
        <span className="text-white font-medium tracking-tight">
          {question}
        </span>
        <span
          className={`text-neutral-500 font-mono text-xs transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
        >
          +
        </span>
      </button>
      <motion.div
        initial={false}
        animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        <p className="pb-6 text-neutral-400 text-sm leading-relaxed max-w-2xl">
          {answer}
        </p>
      </motion.div>
    </div>
  );
}

const faqData = [
  {
    question: "What happens if my destination endpoint is down?",
    answer:
      "Qwire automatically queues the event and retries delivery based on a smart exponential backoff strategy. If it continues to fail, the event is moved to a Dead Letter Queue for manual inspection and replay.",
  },
  {
    question: "How do you handle security?",
    answer:
      "We use HMAC signatures to sign every webhook payload, allowing you to verify that the request originated from Qwire. All data is encrypted at rest and in transit.",
  },
  {
    question: "Can I replay failed events?",
    answer:
      "Yes. You can manually replay any event from the dashboard with a single click. This is perfect for recovering from downstream outages or debugging logic errors.",
  },
  {
    question: "What is the ingestion latency?",
    answer:
      "Qwire is built on Go and Redis for high-performance ingestion. Typical latency between ingestion and the first delivery attempt is under 10ms.",
  },
];

export default function FAQSection() {
  return (
    <section className="border-b border-white/5 bg-black py-32 relative">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <div className="text-[10px] font-mono text-neutral-500 uppercase mb-4">
              05 — Protocols
            </div>
            <h2 className="text-3xl md:text-4xl text-white font-medium tracking-tight mb-6">
              Common
              <br />
              Questions
            </h2>
            <p className="text-sm text-neutral-500 max-w-xs leading-relaxed">
              Everything you need to know about our infrastructure and
              reliability guarantees.
            </p>
          </div>
          <div className="lg:col-span-8 border-t border-white/10">
            {faqData.map((item) => (
              <FAQItem key={item.question} {...item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
