"use client";

import {
  Archive,
  ArrowRightLeft,
  Boxes,
  Database,
  Globe,
  HardDrive,
  Layers,
  LayoutGrid,
  LineChart,
  Play,
  Rocket,
  Shield,
  Zap,
} from "lucide-react";

interface TechCardProps {
  Icon: React.ComponentType<{ size?: number; className?: string }>;
  iconColor?: string;
  name: string;
  description: string;
}

function TechCard({
  Icon,
  iconColor = "text-white",
  name,
  description,
}: TechCardProps) {
  return (
    <div className="wall-card rounded-xl p-6 aspect-4/3 flex flex-col justify-between">
      <div className="flex justify-between items-start">
        <Icon size={32} className={iconColor} />
        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_10px_#10b981]" />
      </div>
      <div>
        <div className="text-sm font-mono text-white/80">{name}</div>
        <div className="text-[9px] font-mono text-neutral-500">
          {description}
        </div>
      </div>
    </div>
  );
}

const column1Cards = [
  {
    Icon: Zap,
    iconColor: "text-[#00ADD8]",
    name: "High Throughput",
    description: "10k+ events/sec",
  },
  {
    Icon: HardDrive,
    iconColor: "text-[#4169E1]",
    name: "Persistence",
    description: "Zero Data Loss",
  },
  {
    Icon: Layers,
    iconColor: "text-[#DC382D]",
    name: "Smart Queueing",
    description: "Priority Lanes",
  },
  {
    Icon: ArrowRightLeft,
    iconColor: "text-[#10b981]",
    name: "Resiliency",
    description: "Fault Tolerant",
  },
];

const column2Cards = [
  {
    Icon: Globe,
    iconColor: "text-[#6366f1]",
    name: "Low Latency",
    description: "<10ms Overhead",
  },
  {
    Icon: Shield,
    iconColor: "text-[#f59e0b]",
    name: "Security",
    description: "HMAC Signatures",
  },
  {
    Icon: LayoutGrid,
    iconColor: "text-[#8b5cf6]",
    name: "Architecture",
    description: "Clean Design",
  },
  {
    Icon: LineChart,
    iconColor: "text-[#ec4899]",
    name: "Observability",
    description: "Real-time Trace",
  },
];

const column3Cards = [
  {
    Icon: Rocket,
    iconColor: "text-[#10b981]",
    name: "Auto Retry",
    description: "Smart Backoff",
  },
  {
    Icon: Archive,
    iconColor: "text-[#ef4444]",
    name: "Dead Letter",
    description: "Failed Events",
  },
  {
    Icon: Play,
    iconColor: "text-[#3b82f6]",
    name: "Manual Replay",
    description: "One-Click Recovery",
  },
];

export default function InfrastructureWall() {
  return (
    <section
      id="features"
      className="relative bg-black border-b border-white/5 overflow-hidden"
    >
      {/* Background Ambient Glow */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-900/20 blur-[120px] rounded-full pointer-events-none z-0" />

      <div className="max-w-[1400px] mx-auto relative z-10 flex flex-col md:flex-row min-h-[900px]">
        {/* Left: Typography Content */}
        <div className="w-full md:w-[40%] px-6 py-20 md:py-32 flex flex-col justify-center relative z-20 bg-linear-to-r from-black via-black to-transparent">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 border border-white/10 rounded-full bg-white/5 self-start">
            <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-pulse" />
            <span className="text-[10px] font-mono text-indigo-300 uppercase tracking-widest">
              Infrastructure
            </span>
          </div>

          <h2 className="text-5xl md:text-7xl font-medium tracking-tighter text-white mb-8 leading-[0.9]">
            The
            <br />
            <span className="text-transparent bg-clip-text bg-linear-to-br from-white via-neutral-200 to-neutral-500">
              Infrastructure.
            </span>
          </h2>

          <div className="space-y-8 max-w-sm">
            <p className="text-neutral-400 text-lg font-light leading-relaxed">
              Built on battle-tested infrastructure that guarantees webhook
              delivery. Automatic retries, dead letter queues, and real-time
              observability ensure your events always reach their destination.
            </p>

            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="w-10 h-10 rounded border border-white/10 bg-white/5 flex items-center justify-center group-hover:bg-white/10 group-hover:border-white/20 transition-all">
                  <Boxes className="w-5 h-5 text-neutral-400 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <div className="text-white text-sm font-medium">
                    Hexagonal Architecture
                  </div>
                  <div className="text-[10px] text-neutral-500 font-mono uppercase">
                    Decoupled / Testable
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="w-10 h-10 rounded border border-white/10 bg-white/5 flex items-center justify-center group-hover:bg-white/10 group-hover:border-white/20 transition-all">
                  <Database className="w-5 h-5 text-neutral-400 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <div className="text-white text-sm font-medium">
                    Reliable Delivery
                  </div>
                  <div className="text-[10px] text-neutral-500 font-mono uppercase">
                    Guaranteed At-Least-Once
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="w-10 h-10 rounded border border-white/10 bg-white/5 flex items-center justify-center group-hover:bg-white/10 group-hover:border-white/20 transition-all">
                  <Rocket className="w-5 h-5 text-neutral-400 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <div className="text-white text-sm font-medium">
                    Full Observability
                  </div>
                  <div className="text-[10px] text-neutral-500 font-mono uppercase">
                    Timeline / Replay / Monitoring
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-8">
              <a
                href="/docs"
                type="button"
                className="shiny-cta"
                style={{ "--gradient-shine": "#818cf8" } as React.CSSProperties}
              >
                <span>View Documentation</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right: The Infinite 3D Wall */}
        <div className="absolute right-[-10%] md:right-[-5%] top-[-10%] bottom-[-10%] w-[120%] md:w-[70%] wall-container overflow-hidden pointer-events-none md:pointer-events-auto">
          <div className="wall-grid h-full w-full flex gap-6 px-10">
            {/* Column 1 (Scroll Up) */}
            <div className="wall-column wall-column-up flex flex-col gap-6 w-full">
              {column1Cards.map((card) => (
                <TechCard key={`col1-1-${card.name}`} {...card} />
              ))}
              {/* Clones for loop */}
              {column1Cards.map((card) => (
                <TechCard key={`col1-2-${card.name}`} {...card} />
              ))}
            </div>

            {/* Column 2 (Scroll Down) */}
            <div className="wall-column wall-column-down flex flex-col gap-6 w-full pt-12">
              {column2Cards.map((card) => (
                <TechCard key={`col2-1-${card.name}`} {...card} />
              ))}
              {/* Clones for loop */}
              {column2Cards.map((card) => (
                <TechCard key={`col2-2-${card.name}`} {...card} />
              ))}
            </div>

            {/* Column 3 (Scroll Up) - Hidden on smaller screens */}
            <div className="wall-column wall-column-up flex flex-col gap-6 w-full pt-24 lg:flex">
              {column3Cards.map((card) => (
                <TechCard key={`col3-1-${card.name}`} {...card} />
              ))}
              {/* Clones for loop */}
              {column3Cards.map((card) => (
                <TechCard key={`col3-2-${card.name}`} {...card} />
              ))}
            </div>
          </div>

          {/* Heavy Masking on the Wall */}
          <div className="absolute inset-0 bg-linear-to-r from-black via-transparent to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-0 bg-linear-to-b from-black via-transparent to-black z-10 pointer-events-none opacity-50" />
        </div>
      </div>
    </section>
  );
}
