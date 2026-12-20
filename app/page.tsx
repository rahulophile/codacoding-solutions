"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AskCodaBar from "@/components/AskCodaBar";
import ServicesPortfolioSection from "@/components/ServicesPortfolioSection";
import AboutSection from "@/components/AboutSection";
import ProcessSection from "@/components/ProcessSection";
import Footer from "@/components/Footer";

export default function Home() {
  const [isChatActive, setIsChatActive] = useState(false);

  return (
    <main className="min-h-screen bg-[#fafafa] text-slate-900 selection:bg-[#0575b5] selection:text-white relative">
      {/* Dynamic Island Navbar */}
      <Navbar />

      {/* Hero Section */}
      <HeroSection isChatActive={isChatActive} />

      {/* Ask Coda Interactive AI Chatbot Section */}
      <AskCodaBar isChatActive={isChatActive} setIsChatActive={setIsChatActive} />

      {/* Services & Portfolio Section */}
      <ServicesPortfolioSection />

      {/* About Us Section */}
      <AboutSection />

      {/* How We Work Process & Marquee Section */}
      <ProcessSection />

      {/* Footer with Dim Growth Video Background */}
      <Footer />
    </main>
  );
}
