"use client";

import LenisScrollProvider from "@/components/common/LenisScrollProvider";
import Preloader from "@/components/common/Preloader";
import Navbar from "@/components/common/Navbar";
import ScrollProgressBar from "@/components/common/ScrollProgressBar";
import ScrollVelocityMarquee from "@/components/common/ScrollVelocityMarquee";
import HeroSection from "@/components/hero/HeroSection";
import ClientCaseStudySection from "@/components/sections/ClientCaseStudySection";
import TransformationReliefSection from "@/components/sections/TransformationReliefSection";
import ComparisonTableSection from "@/components/sections/ComparisonTableSection";
import AvailabilityCalendarSection from "@/components/sections/AvailabilityCalendarSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ServicesSection from "@/components/sections/ServicesSection";
import AboutSection from "@/components/sections/AboutSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ContactSection from "@/components/sections/ContactSection";
import MobileQuickActionBar from "@/components/common/MobileQuickActionBar";
import Footer from "@/components/common/Footer";

export default function Home() {
  return (
    <LenisScrollProvider>
      <ScrollProgressBar />
      <Preloader />
      <Navbar />
      <main className="relative flex min-h-screen flex-col overflow-hidden pb-16 md:pb-0">
        <HeroSection />
        <ScrollVelocityMarquee />
        <ClientCaseStudySection />
        <TransformationReliefSection />
        <ComparisonTableSection />
        <AvailabilityCalendarSection />
        <ProjectsSection />
        <ServicesSection />
        <AboutSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <MobileQuickActionBar />
      <Footer />
    </LenisScrollProvider>
  );
}
