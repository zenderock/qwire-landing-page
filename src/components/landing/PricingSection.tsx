"use client";

import { Building2, Check, CheckCircle, Star, Zap } from "lucide-react";
import { useState } from "react";

interface PricingFeature {
  text: string;
  highlighted?: boolean;
}

interface PricingCardProps {
  title: string;
  subtitle: string;
  price: string;
  priceType: string;
  Icon: React.ComponentType<{ className?: string }>;
  features: PricingFeature[];
  ctaText: string;
  isHighlighted?: boolean;
}

function PricingCard({
  title,
  subtitle,
  price,
  priceType,
  Icon,
  features,
  ctaText,
  isHighlighted,
}: PricingCardProps) {
  const cardClass = isHighlighted
    ? "p-8 border border-emerald-500/30 pricing-highlight flex flex-col justify-between relative group"
    : "p-8 border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] transition-colors flex flex-col justify-between group";

  return (
    <div className={cardClass}>
      {isHighlighted && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-emerald-900/50 border border-emerald-500/30 rounded-full backdrop-blur-md">
          <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest">
            Recommended
          </span>
        </div>
      )}
      <div>
        <div className="flex justify-between items-start mb-6">
          <div>
            <h3 className="text-lg font-medium text-white">{title}</h3>
            <p className="text-xs text-neutral-500 mt-1">{subtitle}</p>
          </div>
          <Icon
            className={`w-5 h-5 ${isHighlighted ? "text-emerald-500" : "text-neutral-600"}`}
          />
        </div>
        <div className="mb-8">
          <span className="text-4xl font-medium tracking-tighter text-white">
            {price}
          </span>
          <span className="text-xs text-neutral-500 font-mono">
            {priceType}
          </span>
        </div>
        <div className="space-y-4 mb-8">
          {features.map((feature) => (
            <div
              key={feature.text}
              className={`flex items-center gap-3 text-sm ${feature.highlighted ? "text-white" : "text-neutral-400"}`}
            >
              {feature.highlighted ? (
                <CheckCircle className="w-4 h-4 text-emerald-500" />
              ) : (
                <Check className="w-4 h-4 text-white" />
              )}
              <span>{feature.text}</span>
            </div>
          ))}
        </div>
      </div>
      <button
        type="button"
        disabled
        className={
          isHighlighted
            ? "w-full py-3 bg-neutral-800 text-neutral-400 text-[11px] font-bold uppercase tracking-widest cursor-not-allowed border border-white/5 opacity-50"
            : "w-full py-3 border border-white/5 text-[11px] font-mono uppercase tracking-widest text-neutral-600 cursor-not-allowed opacity-50"
        }
      >
        {ctaText}
      </button>
    </div>
  );
}

const pricingPlans = [
  {
    title: "Developer",
    subtitle: "For Hobbyists",
    price: "Beta",
    priceType: "Free",
    Icon: Zap,
    ctaText: "Platform in Beta",
    features: [
      { text: "10k Events / mo" },
      { text: "7-Day Retention" },
      { text: "3 Destinations" },
      { text: "Community Support" },
    ],
  },
  {
    title: "Startup",
    subtitle: "For Production",
    price: "Beta",
    priceType: "Free",
    Icon: Star,
    ctaText: "Platform in Beta",
    isHighlighted: true,
    features: [
      { text: "100k Events / mo", highlighted: true },
      { text: "30-Day Retention", highlighted: true },
      { text: "Unlimited Destinations", highlighted: true },
      { text: "Priority Replay Queue", highlighted: true },
      { text: "Email Support", highlighted: true },
    ],
  },
  {
    title: "Scale",
    subtitle: "For Enterprise",
    price: "Custom",
    priceType: "/quote",
    Icon: Building2,
    ctaText: "Platform in Beta",
    features: [
      { text: "Unlimited Events" },
      { text: "90-Day Retention" },
      { text: "VPC Peering" },
      { text: "Dedicated Support" },
      { text: "SLA Guarantees" },
    ],
  },
];

export default function PricingSection() {
  const [isQuarterly, setIsQuarterly] = useState(false);

  return (
    <section
      id="pricing"
      className="py-32 bg-black border-b border-white/5 relative"
    >
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <div>
            <div className="text-[10px] font-mono text-neutral-500 uppercase mb-4">
              07 — Investment
            </div>
            <h2 className="text-4xl font-medium tracking-tight text-white">
              Predictable Pricing
            </h2>
          </div>

          <div className="flex items-center gap-3 mt-6 md:mt-0">
            <span className="text-xs font-medium text-white">Monthly</span>
            <button
              type="button"
              onClick={() => setIsQuarterly(!isQuarterly)}
              className={`toggle-switch ${isQuarterly ? "active" : ""}`}
            />
            <span className="text-xs font-medium text-neutral-500">
              Quarterly{" "}
              <span className="text-emerald-500 text-[10px] ml-1">-20%</span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pricingPlans.map((plan) => (
            <PricingCard key={plan.title} {...plan} />
          ))}
        </div>
      </div>
    </section>
  );
}
