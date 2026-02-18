"use client";

import Link from "next/link";

export default function LandingFooter() {
  return (
    <footer className="bg-black pt-32 pb-12 border-t border-white/10">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24">
          <div className="text-[15vw] leading-[0.8] font-bold tracking-tighter  opacity-90 select-none text-transparent bg-clip-text bg-linear-to-t from-neutral-800 to-white transition-all duration-700 cursor-default">
            QWIRE
          </div>
          <div className="flex flex-col gap-4 text-right mb-4">
            <Link
              href="/register"
              className="text-lg text-neutral-400 hover:text-white transition-colors"
            >
              Get Started →
            </Link>
            <div className="text-sm text-neutral-600">
              Distributed Infrastructure
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/10 pt-10">
          <div>
            <h4 className="text-[10px] font-mono uppercase text-neutral-500 mb-4">
              Product
            </h4>
            <ul className="space-y-2 text-sm text-neutral-400">
              <li>
                <Link href="#features" className="hover:text-white">
                  Features
                </Link>
              </li>
              <li>
                <Link href="#pricing" className="hover:text-white">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-white">
                  Integrations
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-[10px] font-mono uppercase text-neutral-500 mb-4">
              Resources
            </h4>
            <ul className="space-y-2 text-sm text-neutral-400">
              <li>
                <Link href="/docs" className="hover:text-white">
                  Documentation
                </Link>
              </li>
              <li>
                <Link href="/docs/api" className="hover:text-white">
                  API Reference
                </Link>
              </li>
              <li>
                <Link href="/status" className="hover:text-white">
                  Status
                </Link>
              </li>
            </ul>
          </div>
          <div className="md:col-span-2 text-right">
            <p className="text-[10px] font-mono uppercase text-neutral-600">
              System Status: <span className="text-emerald-500">Normal</span>
            </p>
            <p className="text-[10px] font-mono uppercase text-neutral-600 mt-1">
              © 2026 Qwire Inc.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
