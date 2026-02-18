"use client";

import type { ReactNode } from "react";
import { useEffect } from "react";

interface LandingLayoutProps {
  children: ReactNode;
}

export default function LandingLayout({ children }: LandingLayoutProps) {
  useEffect(() => {
    // Load Unicorn Studio script
    if (!window.UnicornStudio) {
      window.UnicornStudio = { isInitialized: false };
      const script = document.createElement("script");
      script.src =
        "https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v1.4.29/dist/unicornStudio.umd.js";
      script.onload = () => {
        if (
          window.UnicornStudio &&
          !window.UnicornStudio.isInitialized &&
          window.UnicornStudio.init
        ) {
          window.UnicornStudio.init();
          window.UnicornStudio.isInitialized = true;
        }
      };
      (document.head || document.body).appendChild(script);
    } else if (
      window.UnicornStudio &&
      window.UnicornStudio.init &&
      !window.UnicornStudio.isInitialized
    ) {
      window.UnicornStudio.init();
      window.UnicornStudio.isInitialized = true;
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-black text-neutral-200 font-sans antialiased overflow-x-hidden noise-overlay selection:bg-white selection:text-black">
      {/* Hero Video Background */}
      <div className="fixed inset-0 -z-30 w-full h-full overflow-hidden pointer-events-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-20 mix-blend-screen"
          style={{ filter: "hue-rotate(150deg) contrast(1.2)" }}
        >
          <source
            src="https://cdn.coverr.co/videos/coverr-digital-lines-moving-background-4770/1080p.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black" />
      </div>

      {/* Aura Background - Unicorn Studio Animation with CSS Fallback */}
      <div
        className="fixed top-0 left-0 w-full h-[1200px] pointer-events-none"
        style={{
          zIndex: 1,
          mixBlendMode: "screen",
        }}
      >
        {/* CSS Fallback Gradient - Very Visible */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 40% at 50% 10%, rgba(139, 92, 246, 0.8), rgba(99, 102, 241, 0.6) 30%, rgba(59, 130, 246, 0.3) 50%, transparent 70%)",
            opacity: 0.8,
            maskImage:
              "linear-gradient(to bottom, transparent, black 5%, black 70%, transparent)",
          }}
        />
        {/* Unicorn Studio Animation */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div
            data-us-project="ILgOO23w4wEyPQOKyLO4"
            className="absolute w-full h-full left-0 top-0"
          />
        </div>
      </div>

      {/* Technical Grid Overlay */}
      <div className="fixed inset-0 pointer-events-none z-0 technical-grid opacity-30" />

      {/* Vertical Structure Lines */}
      <div className="fixed inset-0 pointer-events-none z-0 max-w-[1400px] mx-auto border-x border-white/4">
        <div className="absolute left-1/4 h-full w-px bg-white/2" />
        <div className="absolute left-2/4 h-full w-px bg-white/2" />
        <div className="absolute left-3/4 h-full w-px bg-white/2" />
      </div>

      {/* Main Content */}
      <main className="z-10 relative pt-32">{children}</main>
    </div>
  );
}

// TypeScript declaration for UnicornStudio
declare global {
  interface Window {
    UnicornStudio?: {
      isInitialized: boolean;
      init?: () => void;
    };
  }
}
