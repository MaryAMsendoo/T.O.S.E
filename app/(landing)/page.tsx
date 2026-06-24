
import AIChiefSection from "./Aichiefsection";
import CTASection from "./Ctasection";
import FeaturesSection from "./Featuressection";
import HeroSection from "./HeroSection";
import HowItWorksSection from "./Howitworkssection";
import PricingSection from "./Pricingsection";
import ProblemSection from "./Problemsection";
import TestimonialsSection from "./Testimonialssection";
import WhatIsToseSection from "./Whatistosesection";
import WhoIsItForSection from "./Whoisitforsection";

export default function HomePage() {
  return (
    <>
       <HeroSection />
      <ProblemSection />
      <WhatIsToseSection />
      <FeaturesSection />
      <WhoIsItForSection />
      <HowItWorksSection />
      <AIChiefSection />
      <TestimonialsSection />
      <PricingSection />
      <CTASection />

    </>
  );
}