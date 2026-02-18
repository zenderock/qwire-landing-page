"use client";

import { ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-32 bg-black border-b border-white/5 relative">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="relative z-10 w-full bg-black border border-white/10 rounded-3xl overflow-hidden min-h-[600px] flex flex-col items-center justify-center group isolate">
          <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[80px] mix-blend-screen animate-pulse" />
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-screen"
              style={{
                filter: "hue-rotate(240deg) contrast(1.2) saturate(1.2)",
              }}
            >
              <source
                src="https://cdn.coverr.co/videos/coverr-digital-lines-moving-background-4770/1080p.mp4"
                type="video/mp4"
              />
            </video>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,black_100%)]" />
            <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-black/40" />
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
          </div>

          <div className="relative z-10 flex flex-col items-center text-center p-8 md:p-12 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-10 border border-purple-500/20 rounded-full bg-purple-900/10 backdrop-blur-xl shadow-[0_0_20px_rgba(168,85,247,0.1)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500" />
              </span>
              <span className="text-[10px] font-mono text-purple-200 uppercase tracking-widest">
                System Status: Operational
              </span>
            </div>
            <h2 className="text-6xl md:text-8xl font-medium tracking-tighter text-white mb-8 leading-[0.9]">
              Ready to
              <span className="text-transparent bg-clip-text bg-linear-to-b from-white via-purple-200 to-purple-400">
                {" "}
                rely on it?
              </span>
            </h2>
            <p className="text-neutral-400 text-lg font-light leading-relaxed max-w-lg mb-12">
              Stop debugging failed webhooks. Start building your product.
              Integrate Qwire in under 5 minutes.
            </p>

            <div className="flex flex-col md:flex-row items-center gap-8">
              <a
                href="/register"
                className="shiny-cta"
                style={{ "--gradient-shine": "#a855f7" } as React.CSSProperties}
              >
                <span>Start Integration</span>
              </a>

              <div className="flex items-center gap-6">
                <a
                  href="/docs"
                  className="group text-xs font-mono text-neutral-500 hover:text-white uppercase tracking-widest transition-colors flex items-center gap-2"
                >
                  Docs
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
