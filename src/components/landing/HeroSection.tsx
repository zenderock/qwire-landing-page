"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useCallback, useRef, useState } from "react";

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";

function useScrambleText(originalText: string) {
  const [text, setText] = useState(originalText);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const startScramble = useCallback(() => {
    let iteration = 0;
    intervalRef.current = setInterval(() => {
      setText(
        originalText
          .split("")
          .map((char, index) => {
            if (index < iteration) return originalText[index];
            return SCRAMBLE_CHARS[
              Math.floor(Math.random() * SCRAMBLE_CHARS.length)
            ];
          })
          .join(""),
      );
      if (iteration >= originalText.length) {
        if (intervalRef.current) clearInterval(intervalRef.current);
      }
      iteration += 1 / 3;
    }, 30);
  }, [originalText]);

  const stopScramble = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setText(originalText);
  }, [originalText]);

  return { text, startScramble, stopScramble };
}

function MagneticButton({ children }: { children: React.ReactNode }) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [transform, setTransform] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = buttonRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setTransform({ x: x * 0.15, y: y * 0.15 });
  };

  const handleMouseLeave = () => {
    setTransform({ x: 0, y: 0 });
  };

  return (
    <motion.button
      ref={buttonRef}
      type="button"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: transform.x, y: transform.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15 }}
      className="group relative px-8 py-4 bg-white text-black text-xs font-bold tracking-widest uppercase overflow-hidden hover:bg-neutral-200 hover:text-white transition-all duration-300"
    >
      <span className="relative z-10 flex items-center gap-2">
        {children}
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </span>
      <div className="absolute inset-0 bg-neutral-100 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left mix-blend-difference" />
    </motion.button>
  );
}

export default function HeroSection() {
  const { text, startScramble, stopScramble } = useScrambleText(
    "Infrastructure Grade",
  );

  return (
    <section className="max-w-[1400px] mx-auto px-6 pb-40 pt-20 border-b border-white/5">
      <div className="max-w-5xl">
        {/* Status Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20, filter: "blur(5px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="inline-flex items-center gap-3 px-3 py-1.5 mb-10 border border-white/10 rounded-full bg-white/5 backdrop-blur-sm"
        >
          <div className="flex items-center gap-2 px-1">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <button
              type="button"
              className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest cursor-pointer bg-transparent border-none p-0"
              onMouseEnter={startScramble}
              onMouseLeave={stopScramble}
            >
              {text}
            </button>
          </div>
          <div className="h-3 w-px bg-white/10" />
          <span className="text-[10px] text-neutral-400 font-mono">v1.0.0</span>
        </motion.div>

        {/* Hero Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20, filter: "blur(5px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="text-6xl md:text-8xl lg:text-[7rem] font-medium tracking-tighter text-white leading-[0.9] mb-12"
        >
          Webhooks that
          <br />
          <span className="text-transparent bg-clip-text bg-linear-to-b from-white via-neutral-200 to-neutral-600">
            never fail.
          </span>
        </motion.h1>

        {/* Description and CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20, filter: "blur(5px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-12"
        >
          <p className="text-lg text-neutral-400 max-w-xl leading-relaxed font-light">
            Fire & Forget webhook infrastructure that handles retries, dead
            letter queues, and delivery guarantees. Stop worrying about webhook
            reliability and focus on building your product.
          </p>

          <div className="flex items-center gap-6">
            <Link href="/register">
              <MagneticButton>Start Free Trial</MagneticButton>
            </Link>
            <div className="h-px w-12 bg-white/20" />
            <span className="text-[10px] font-mono text-neutral-500">
              SCROLL TO EXPLORE
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
