"use client";

const companies = [
  "Aubigo platform",
  "Servelink space",
  "Zenderock Marketplace",
  "Leadflow",
];

export default function LogoStrip() {
  return (
    <div className="border-b border-white/5 bg-black">
      <div className="max-w-[1400px] mx-auto overflow-hidden marquee-wrapper py-10">
        <div className="marquee-content items-center gap-16 uppercase opacity-50">
          {/* First set of logos */}
          {companies.map((name) => (
            <span
              key={`logo-1-${name}`}
              className="text-xl font-bold tracking-tight bg-linear-to-b from-white via-neutral-200 to-neutral-600 text-transparent bg-clip-text cursor-default whitespace-nowrap"
            >
              {name}
            </span>
          ))}
          {/* Second set for seamless loop */}
          {companies.map((name) => (
            <span
              key={`logo-2-${name}`}
              className="text-xl font-bold tracking-tight bg-linear-to-b from-white via-neutral-200 to-neutral-600 text-transparent bg-clip-text cursor-default whitespace-nowrap"
            >
              {name}
            </span>
          ))}
          {/* Third set for extra continuity */}
          {companies.map((name) => (
            <span
              key={`logo-3-${name}`}
              className="text-xl font-bold tracking-tight bg-linear-to-b from-white via-neutral-200 to-neutral-600 text-transparent bg-clip-text cursor-default whitespace-nowrap"
            >
              {name}
            </span>
          ))}
          {companies.map((name) => (
            <span
              key={`logo-4-${name}`}
              className="text-xl font-bold tracking-tight bg-linear-to-b from-white via-neutral-200 to-neutral-600 text-transparent bg-clip-text cursor-default whitespace-nowrap"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
