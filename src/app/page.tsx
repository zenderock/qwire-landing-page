import "@/styles/landing.css";

import {
  CapabilitiesSection,
  ClientIntelSection,
  CTASection,
  FAQSection,
  HeroSection,
  InfrastructureWall,
  LandingFooter,
  LandingLayout,
  LandingNav,
  LogoStrip,
  PricingSection,
  ProjectsSection,
  TestimonialsSection,
} from "@/components/landing";

export default function Home() {
  return (
    <LandingLayout>
      <LandingNav />
      <HeroSection />
      <LogoStrip />
      <ProjectsSection />
      <InfrastructureWall />
      <CapabilitiesSection />
      <ClientIntelSection />
      <TestimonialsSection />
      <FAQSection />
      <PricingSection />
      <CTASection />
      <LandingFooter />
    </LandingLayout>
  );
}
