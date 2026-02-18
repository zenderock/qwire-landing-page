"use client";

import { Quote } from "lucide-react";
import { useMousePosition } from "@/hooks/useMousePosition";

interface TestimonialCardProps {
  quote: string;
  name: string;
  company: string;
  imageUrl: string;
}

function TestimonialCard({
  quote,
  name,
  company,
  imageUrl,
}: TestimonialCardProps) {
  return (
    <div className="spotlight-card p-8 border border-white/5 bg-neutral-900/10 backdrop-blur hover:bg-neutral-900/20 transition-colors relative">
      <Quote className="text-neutral-700 w-8 h-8 mb-4" />
      <p className="text-neutral-400 text-sm mb-6 leading-relaxed">
        &quot;{quote}&quot;
      </p>
      <div className="flex items-center gap-3 relative z-10">
        <div className="w-8 h-8 bg-neutral-800 rounded-full overflow-hidden">
          <img
            src={imageUrl}
            alt={name}
            className="w-full h-full object-cover grayscale opacity-80 blur-sm"
          />
        </div>
        <div>
          <div className="text-white text-xs font-medium blur-sm">{name}</div>
          <div className="text-[10px] text-neutral-500 font-mono">
            {company}
          </div>
        </div>
      </div>
    </div>
  );
}

const testimonials = [
  {
    quote:
      "I used to spend 20% of my week debugging failed webhooks. Since switching, I haven't looked at the logs once.",
    name: "Senior Backend Engineer",
    company: "Series B Fintech",
    imageUrl:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop",
  },
  {
    quote:
      "The local development tunnel is better than ngrok. It just flows directly into my localhost without config.",
    name: "Full Stack Developer",
    company: "SaaS Platform",
    imageUrl:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop",
  },
  {
    quote:
      "We pushed 50k events during our Black Friday launch. Qwire's queueing system handled the spikes perfectly.",
    name: "VP of Engineering",
    company: "E-commerce Giant",
    imageUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
  },
  {
    quote:
      "The observability is insane. I can replay a specific failed event from last Tuesday with one click.",
    name: "Platform Architect",
    company: "HealthTech Startup",
    imageUrl:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
  },
  {
    quote:
      "Finally, a webhook infrastructure that doesn't require me to maintain my own Redis cluster.",
    name: "DevOps Engineer",
    company: "Cloud Native Agency",
    imageUrl:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
  },
  {
    quote:
      "The SDK is typed perfectly. It catches payload errors before I even push the code.",
    name: "Tech Lead",
    company: "Enterprise API",
    imageUrl:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop",
  },
];

export default function TestimonialsSection() {
  const { position, handlers } = useMousePosition();

  return (
    <section className="border-b border-white/5 bg-black py-20 relative">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="mb-16">
          <div className="text-[10px] font-mono text-emerald-500 uppercase mb-4 tracking-widest flex items-center gap-2">
            <span className="w-1 h-1 bg-emerald-500 rounded-full" />
            Social Proof
          </div>
          <h2 className="text-4xl md:text-5xl font-medium tracking-tight text-white max-w-xl">
            Why engineering teams <br />
            <span className="text-neutral-500">switch to Qwire.</span>
          </h2>
        </div>

        <div
          {...handlers}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 spotlight-grid"
          style={
            {
              "--mouse-x": `${position.x}px`,
              "--mouse-y": `${position.y}px`,
            } as React.CSSProperties
          }
        >
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.name} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
}
