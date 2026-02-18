"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import Image from "next/image";

export default function LandingNav() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (path: string) => {
    if (path === "/" && pathname === "/") return true;
    if (path !== "/" && pathname.startsWith(path)) return true;
    return false;
  };

  const activeClass =
    "bg-white text-black font-semibold hover:shadow-[0_0_10px_rgba(255,255,255,0.3)]";
  const inactiveClass =
    "text-neutral-400 hover:text-white hover:bg-white/5 font-medium";

  return (
    <div
      className={cn(
        "fixed z-50 flex w-full top-0 px-6 justify-center transition-all duration-300",
        isScrolled
          ? "bg-black/50 backdrop-blur-2xl border-b border-white/5 py-4"
          : "bg-transparent py-6",
      )}
    >
      <nav className="flex w-full max-w-[1400px] mx-auto items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="Qwire Logo"
            width={90}
            height={90}
            className="w-auto object-contain"
          />
          <span className="px-1.5 py-0.5 -translate-x-4 rounded bg-emerald-500/10 border border-emerald-500/20 text-[9px] font-mono text-emerald-500 uppercase tracking-widest">
            Beta
          </span>
        </Link>

        {/* Pill Navigation */}
        <div className="hidden md:flex items-center gap-1 backdrop-blur-xl bg-white/3 border border-white/8 rounded-full p-1.5 pr-2 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
          <Link
            href="/"
            className={cn(
              "px-5 py-2 rounded-full text-[11px] tracking-wide transition-all",
              isActive("/") ? activeClass : inactiveClass,
            )}
          >
            Overview
          </Link>
          <Link
            href="/#features"
            className={cn(
              "px-5 py-2 rounded-full text-[11px] tracking-wide transition-all",
              inactiveClass,
            )}
          >
            Features
          </Link>
          <Link
            href="/#pricing"
            className={cn(
              "px-5 py-2 rounded-full text-[11px] tracking-wide transition-all",
              inactiveClass,
            )}
          >
            Pricing
          </Link>
          <Link
            href="/docs"
            className={cn(
              "px-5 py-2 rounded-full text-[11px] tracking-wide transition-all",
              isActive("/docs") ? activeClass : inactiveClass,
            )}
          >
            Docs
          </Link>
        </div>

        {/* Menu Button */}
        <a
          href="/login"
          className="flex items-center gap-2 text-[11px] font-medium text-white uppercase tracking-wider hover:opacity-70 transition-opacity"
        >
          LOGIN
          <span className="text-neutral-500">+</span>
        </a>
      </nav>
    </div>
  );
}
