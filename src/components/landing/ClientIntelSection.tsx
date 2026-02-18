"use client";

import { motion } from "framer-motion";

interface ClientCardProps {
  imageUrl: string;
  camId: string;
  quote: string;
}

function ClientCard({ imageUrl, camId, quote }: ClientCardProps) {
  return (
    <div className="group relative bg-neutral-900/10 border border-white/10 aspect-3/4 overflow-hidden glitch-hover">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30 group-hover:opacity-50 transition-opacity grayscale"
        style={{ backgroundImage: `url('${imageUrl}')` }}
      />
      <div className="absolute inset-0 bg-linear-to-t from-black via-black/20 to-transparent" />
      <div className="absolute top-4 left-4 flex gap-2">
        <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
        <span className="text-[9px] font-mono text-white/70">REC</span>
      </div>
      <div className="absolute bottom-0 left-0 p-6">
        <div className="text-[10px] font-mono text-emerald-400 mb-2 glitch-target">
          {camId}
        </div>
        <p className="text-sm text-white leading-tight">&quot;{quote}&quot;</p>
      </div>
      <div className="absolute inset-0 border border-white/0 group-hover:border-white/20 transition-colors pointer-events-none" />
    </div>
  );
}

const clientData = [
  {
    imageUrl:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2670&auto=format&fit=crop",
    camId: "CAM_01",
    quote: "99.999% Uptime",
  },
  {
    imageUrl:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
    camId: "CAM_02",
    quote: "Zero Event Loss",
  },
  {
    imageUrl:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop",
    camId: "CAM_03",
    quote: "<10ms Latency",
  },
  {
    imageUrl:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2670&auto=format&fit=crop",
    camId: "CAM_04",
    quote: "Instant Replay",
  },
];

export default function ClientIntelSection() {
  return (
    <section className="border-b border-white/5 bg-black py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px] mask-[radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        <div className="flex items-end justify-between mb-20">
          <div>
            <div className="text-[10px] font-mono text-emerald-500 uppercase mb-4 tracking-widest flex items-center gap-2">
              <span className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse" />
              Live Feed
            </div>
            <h2 className="text-4xl md:text-5xl font-medium tracking-tight text-white">
              Client Intel
            </h2>
          </div>
          <div className="hidden md:flex gap-2">
            <div className="px-3 py-1 border border-white/10 rounded-full text-[10px] text-neutral-500 font-mono uppercase">
              Fintech
            </div>
            <div className="px-3 py-1 border border-white/10 rounded-full text-[10px] text-neutral-500 font-mono uppercase">
              B2B
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {clientData.map((client) => (
            <ClientCard key={client.camId} {...client} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
