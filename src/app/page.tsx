"use client";

import { MotionConfig } from "framer-motion";
import HeroSection from "@/components/HeroSection";
import QuoteForm from "@/components/QuoteForm";
import Statistics from "@/components/Statistics";
import Services from "@/components/Services";
import HowItWorks from "@/components/HowItWorks";
import Fleet from "@/components/Fleet";
import Industries from "@/components/Industries";
import Network from "@/components/Network";
import Testimonials from "@/components/Testimonials";
import FinalCTA from "@/components/FinalCTA";

export default function HomePage() {
  return (
    <MotionConfig reducedMotion="user">
      <HeroSection />
      <QuoteForm />
      <Statistics />
      <Services />
      <HowItWorks />
      <Fleet />
      <Industries />
      <Network />
      <Testimonials />
      <FinalCTA />
    </MotionConfig>
  );
}
