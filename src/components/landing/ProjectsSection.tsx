"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function ProjectsSection() {
  return (
    <section className="border-b border-white/5 bg-black relative">
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <div className="grid grid-cols-1 md:grid-cols-4 border-b border-white/5">
          <div className="p-6 md:p-10 border-r border-white/5 flex flex-col justify-between h-full">
            <div className="text-[10px] font-mono text-neutral-500 uppercase mb-2">
              01 — Use Cases
            </div>
            <h2 className="text-2xl text-white font-medium tracking-tight">
              Integration Scenarios
            </h2>
          </div>
          <div className="md:col-span-3 p-6 md:p-10 flex items-center">
            <p className="text-sm text-neutral-500 max-w-lg">
              Infrastructure patterns for companies that cannot afford to lose a
              single event.
            </p>
          </div>
        </div>

        {/* Project 01 */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="group relative border-b border-white/5 overflow-hidden"
        >
          <div className="absolute inset-0 bg-neutral-900/0 group-hover:bg-neutral-900/40 transition-colors duration-700" />

          <div className="grid grid-cols-1 md:grid-cols-2 h-[600px]">
            {/* Visual Side */}
            <div className="relative h-full border-r border-white/5 overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center grayscale opacity-60 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)]"
                style={{
                  backgroundImage:
                    "url('/images/ledger_integrity_isometric.png')",
                }}
              />
              <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent" />

              {/* Floating UI Element Mockup */}
              <div className="absolute bottom-12 left-12 right-12 group-hover:translate-y-[-10px] group-hover:translate-x-[5px] transition-transform duration-700">
                <div className="bg-black/60 backdrop-blur-xl border border-white/10 rounded p-6 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 delay-100">
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex gap-2 items-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <div className="text-[10px] font-mono text-emerald-400">
                        VERIFIED
                      </div>
                    </div>
                    <div className="text-[10px] font-mono text-neutral-500">
                      event_id_29f8...
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-[10px] font-mono text-neutral-400">
                      <span>Status</span>
                      <span className="text-white">Confirmed</span>
                    </div>
                    <div className="flex justify-between text-[10px] font-mono text-neutral-400">
                      <span>Latency</span>
                      <span className="text-white">24ms</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Content Side */}
            <div className="p-12 flex flex-col justify-between relative bg-black">
              <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <ArrowUpRight className="w-8 h-8 text-white" />
              </div>

              <div>
                <div className="flex gap-2 mb-6">
                  <span className="px-2 py-1 border border-white/10 text-[10px] font-mono text-neutral-400 uppercase">
                    Fintech
                  </span>
                  <span className="px-2 py-1 border border-white/10 text-[10px] font-mono text-neutral-400 uppercase">
                    Ledgering
                  </span>
                </div>
                <h3 className="text-4xl md:text-6xl font-medium text-white tracking-tight mb-4">
                  Ledger
                  <br />
                  Integrity
                </h3>
                <p className="text-neutral-500 max-w-xs leading-relaxed">
                  How a leading fintech uses Qwire to ensure 100% of Stripe
                  events are recorded in their internal ledger, with zero loss.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-8 border-t border-white/10 pt-8 mt-12">
                <div>
                  <div className="text-[10px] text-neutral-600 uppercase mb-1">
                    Reliability
                  </div>
                  <div className="text-xl text-white font-mono">99.999%</div>
                  <div className="text-xs text-neutral-500">
                    Delivery Success
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-neutral-600 uppercase mb-1">
                    Integration
                  </div>
                  <div className="text-sm text-white font-mono">
                    API & Webhooks
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
