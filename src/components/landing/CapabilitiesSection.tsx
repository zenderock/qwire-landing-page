"use client";

import { useMousePosition } from "@/hooks/useMousePosition";
import { Braces, PenTool, Target } from "lucide-react";

interface CapabilityCardProps {
  Icon: React.ComponentType<{ className?: string }>;
  title: string;
  items: { name: string; number: string }[];
  accentColor: string;
}

function CapabilityCard({
  Icon,
  title,
  items,
  accentColor,
}: CapabilityCardProps) {
  return (
    <div className="group bg-black p-10 hover:bg-neutral-900/40 transition-colors relative spotlight-card">
      <div
        className={`absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-${accentColor}-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity`}
        style={{
          background: `linear-gradient(to right, transparent, ${accentColor === "emerald" ? "rgba(16, 185, 129, 0.5)" : accentColor === "purple" ? "rgba(168, 85, 247, 0.5)" : "rgba(59, 130, 246, 0.5)"}, transparent)`,
        }}
      />
      <div
        className={`mb-8 text-neutral-700 group-hover:text-${accentColor}-400 transition-colors`}
        style={{
          color: "rgb(64, 64, 64)",
        }}
      >
        <Icon className="w-8 h-8 group-hover:text-emerald-400" />
      </div>
      <h3 className="text-lg font-medium text-white mb-6">{title}</h3>
      <ul className="space-y-4">
        {items.map((item) => (
          <li
            key={item.number}
            className="flex justify-between text-sm text-neutral-500 group-hover:text-white transition-colors border-b border-white/5 pb-2"
          >
            <span>{item.name}</span>
            <span className="font-mono text-[10px]">{item.number}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function CapabilitiesSection() {
  const { position, handlers } = useMousePosition();

  return (
    <section className="border-b border-white/5 bg-black py-32 relative">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex items-end justify-between mb-24">
          <div>
            <div className="text-[10px] font-mono text-neutral-500 uppercase mb-4">
              03 — Capabilities
            </div>
            <h2 className="text-4xl md:text-5xl font-medium tracking-tight text-white max-w-2xl leading-[1.05]">
              Full-stack infrastructure for
              <br />
              <span className="text-neutral-600">mission critical</span> events.
            </h2>
          </div>
          <div className="hidden md:block text-right">
            <div className="text-[10px] font-mono text-neutral-500 uppercase mb-1">
              Architecture
            </div>
            <div className="text-white font-mono text-sm">v1.2.0</div>
          </div>
        </div>

        {/* Schematic Grid */}
        <div
          {...handlers}
          className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 border border-white/10 overflow-hidden spotlight-grid"
          style={
            {
              "--mouse-x": `${position.x}px`,
              "--mouse-y": `${position.y}px`,
            } as React.CSSProperties
          }
        >
          <CapabilityCard
            Icon={PenTool}
            title="Ingest & Route"
            accentColor="emerald"
            items={[
              { name: "Schema Validation", number: "01" },
              { name: "Fan-out Routing", number: "02" },
              { name: "Payload Filtering", number: "03" },
            ]}
          />
          <CapabilityCard
            Icon={Braces}
            title="Reliable Delivery"
            accentColor="purple"
            items={[
              { name: "Smart Retries", number: "04" },
              { name: "Backoff Strategies", number: "05" },
              { name: "Dead Letter Queues", number: "06" },
            ]}
          />
          <CapabilityCard
            Icon={Target}
            title="Total Observability"
            accentColor="blue"
            items={[
              { name: "Trace Explorer", number: "07" },
              { name: "Manual Replay", number: "08" },
              { name: "Real-time Logs", number: "09" },
            ]}
          />
        </div>
      </div>
    </section>
  );
}
