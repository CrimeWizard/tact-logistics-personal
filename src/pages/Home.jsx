import React from "react";
import HeroSection from "../components/home/HeroSection";
import ServicesOverview from "../components/home/ServicesOverview";
import WhyChooseStrip from "../components/home/WhyChooseStrip";
import GlobalLanes from "../components/home/GlobalLanes";
import PartnersStrip from "../components/home/PartnersStrip";
import CTASection from "../components/home/CTASection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesOverview />
      <WhyChooseStrip />
      <GlobalLanes />
      <PartnersStrip />
      <CTASection />
    </>
  );
}