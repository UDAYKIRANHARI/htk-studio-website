"use client";

import { useState } from "react";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { Services } from "./Services";
import { SocialProof } from "./SocialProof";
import { HowItWorks } from "./HowItWorks";
import { RoiCalculator } from "./RoiCalculator";
import { Faq } from "./Faq";
import { FinalCta } from "./FinalCta";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";
import { FloatingChatbot } from "./FloatingChatbot";

export function HomePageClient() {
  const [estimateSummary, setEstimateSummary] = useState("");

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Services />
        <SocialProof />
        <HowItWorks />
        <RoiCalculator onSendEstimate={setEstimateSummary} />
        <Faq />
        <FinalCta />
        <ContactSection prefilledEstimate={estimateSummary} />
      </main>
      <Footer />
      <FloatingChatbot />
    </div>
  );
}
