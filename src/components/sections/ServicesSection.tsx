"use client";

import { useState } from "react";
import { Check, Sparkles, ArrowRight, Clock } from "lucide-react";
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/common/ScrollReveal";
import InteractiveNetworkBackground from "@/components/canvas/InteractiveNetworkBackground";

interface EngagementModel {
  id: string;
  name: string;
  badge: string;
  timeline: string;
  tagline: string;
  scope: string[];
  ctaText: string;
  popular?: boolean;
}

const engagementModels: EngagementModel[] = [
  {
    id: "mvp-build",
    name: "Full-Cycle Product MVP",
    badge: "Comprehensive Build",
    timeline: "3 - 5 Weeks",
    tagline: "End-to-end engineering from wireframe to production launch, complete with database, authentication, payments, and automated deployment.",
    scope: [
      "Next.js 16 App Router & strict TypeScript architecture",
      "PostgreSQL database schema, Prisma migrations & pooling",
      "Secure user authentication & role-based session logic",
      "Stripe payment gateway & transactional email notifications",
      "Responsive mobile-first interface styled with Tailwind CSS v4",
      "Automated CI/CD deployment & full code IP handover",
    ],
    ctaText: "Discuss Project Scope",
    popular: true,
  },
  {
    id: "brand-experience",
    name: "Interactive Website & Redesign",
    badge: "Bespoke Frontend",
    timeline: "2 - 3 Weeks",
    tagline: "Distinctive marketing flagships and digital experiences engineered with smooth 60 FPS motion, 3D web elements, and high conversion.",
    scope: [
      "Custom responsive design engineered from Figma or scratch",
      "Hardware-accelerated Three.js WebGL & GLSL visual effects",
      "Smooth GSAP 3 ScrollTrigger timeline choreography",
      "Headless CMS integration for instant team updates",
      "Sub-second load speed & 100/100 Lighthouse performance",
      "Cross-platform QA on physical mobile and desktop hardware",
    ],
    ctaText: "Request Website Scope",
  },
  {
    id: "engineering-sprint",
    name: "Dedicated Engineering Sprint",
    badge: "Targeted Sprint",
    timeline: "1 - 2 Weeks",
    tagline: "Focused technical sprints to eliminate performance bottlenecks, harden mobile responsiveness, or deliver critical product features.",
    scope: [
      "Comprehensive Core Web Vitals audit & code refactoring",
      "Zero layout shift (CLS) & sub-second LCP optimization",
      "Mobile touch interaction, viewport & drawer polish",
      "Custom API integrations & resilient webhook handlers",
      "Direct async founder communication via Slack or Discord",
      "Verifiable before/after speed benchmark report",
    ],
    ctaText: "Book an Engineering Sprint",
  },
];

export default function ServicesSection() {
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  const [activePillar, setActivePillar] = useState(0);

  const brandTrustPillars = [
    {
      step: "01",
      title: "First-Impression Brand Trust",
      headline: "Customers decide if they trust your business in 3 seconds.",
      points: [
        "Cohesive Brand Identity: Custom color systems, editorial typography & visual authority.",
        "Verified Social Proof: Case studies, real metrics & live production demos.",
        "Zero Template Feel: Bespoke layouts that position you above cheap competitors.",
      ],
    },
    {
      step: "02",
      title: "Frictionless Conversion Flow",
      headline: "Turn TikTok, Instagram & search traffic into paying clients.",
      points: [
        "F-Pattern Scannability: Visitors grasp your offer & value in seconds.",
        "Mobile-First Thumb UX: Built for in-app TikTok & Instagram browsers.",
        "Instant Lead & Order Routing: Automated Telegram & email alerts (<200ms).",
      ],
    },
    {
      step: "03",
      title: "Direct Partner Accountability",
      headline: "You work 1-on-1 with the engineer building your brand.",
      points: [
        "100% IP Ownership: Full GitHub repository & zero agency lock-in.",
        "Transparent Milestones: Live staging previews every step of the sprint.",
        "On-Time Guarantee: Clear timelines with direct <12h Telegram/Slack access.",
      ],
    },
  ];

  const technicalAddons = [
    { id: "3d-webgl", label: "Custom 3D WebGL Shader" },
    { id: "stripe-portal", label: "Stripe Billing & Checkout" },
    { id: "headless-cms", label: "Headless CMS Integration" },
    { id: "rush-timeline", label: "2-Week Priority Rush" },
  ];

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );
  };

  const currentPillar = brandTrustPillars[activePillar];

  return (
    <section id="services" className="py-18 sm:py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 relative overflow-hidden">
      <div className="absolute inset-0 bg-graph-grid opacity-35 pointer-events-none" />
      <InteractiveNetworkBackground className="opacity-45" />

      {/* Ambient background glows for architecture services */}
      <div className="absolute top-1/3 -right-24 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -left-24 w-80 h-80 bg-cyan-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <FadeUp>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 sm:mb-12 pb-6 border-b border-slate-200/90 gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-mono font-bold uppercase tracking-wider mb-3">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                04 // BRANDING, TRUST &amp; SERVICES
              </div>
              <h2 className="font-display font-black text-3xl xs:text-4xl sm:text-5xl text-[#0A2540] tracking-tight leading-[1.08]">
                Build A Brand Customers Trust.<br />
                <span className="text-amber-500">Not Just Another Website.</span>
              </h2>
            </div>
            <p className="max-w-md text-slate-600 text-sm sm:text-base leading-relaxed font-sans">
              People buy from brands they trust. Every engagement combines brand positioning, conversion design, and full-stack engineering with 100% IP ownership.
            </p>
          </div>
        </FadeUp>

        {/* Interactive Brand & Trust Pillar Switcher */}
        <FadeUp delay={0.08}>
          <div className="bg-[#0A2540] text-white rounded-2xl sm:rounded-3xl p-4 sm:p-7 mb-8 sm:mb-12 border border-slate-800 shadow-xl">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-white/10">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold">
                  Interactive Brand Blueprint • Tap To Explore
                </span>
                <h3 className="font-display font-bold text-lg sm:text-xl text-white mt-0.5">
                  How We Turn Visitors Into Loyal Brand Believers
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {brandTrustPillars.map((pillar, idx) => (
                  <button
                    key={pillar.step}
                    type="button"
                    onClick={() => setActivePillar(idx)}
                    className={`px-3.5 py-2 min-h-[40px] rounded-full text-xs font-mono font-bold transition-all cursor-pointer active:scale-95 ${
                      activePillar === idx
                        ? "bg-amber-400 text-[#0A2540] shadow-md"
                        : "bg-white/10 text-slate-300 hover:bg-white/15"
                    }`}
                  >
                    {pillar.step}. {pillar.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 sm:pt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
              <div className="lg:col-span-5">
                <div className="text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider mb-1">
                  Pillar {currentPillar.step}
                </div>
                <p className="font-display font-bold text-lg sm:text-2xl text-white leading-snug">
                  {currentPillar.headline}
                </p>
              </div>
              <ul className="lg:col-span-7 space-y-2">
                {currentPillar.points.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5 stroke-[3]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </FadeUp>

        {/* Engagement Models Cards */}
        <StaggerContainer className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-8 mb-8 sm:mb-16" staggerDelay={0.12}>
          {engagementModels.map((model) => (
            <StaggerItem
              key={model.id}
              className={`rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-10 flex flex-col justify-between transition-all duration-300 relative ${
                model.popular
                  ? "bg-[#0A2540] text-white shadow-2xl border-2 border-amber-400 sm:scale-[1.02] hover:-translate-y-1.5"
                  : "bg-white text-[#0A2540] border border-slate-200/90 shadow-lg shadow-slate-900/5 hover:shadow-xl hover:border-slate-300 hover:-translate-y-1"
              }`}
            >
              {model.popular && (
                <div className="absolute -top-3 left-5 sm:left-8 px-3 sm:px-4 py-0.5 sm:py-1 rounded-full bg-amber-400 text-[#0A2540] text-[10px] sm:text-xs font-mono font-bold tracking-wider shadow-md uppercase">
                  Most Requested
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-3 sm:mb-4">
                  <span
                    className={`text-[10px] sm:text-[11px] font-mono uppercase tracking-widest font-semibold ${
                      model.popular ? "text-amber-400" : "text-slate-500"
                    }`}
                  >
                    {model.badge}
                  </span>
                  <span
                    className={`text-[11px] sm:text-xs font-mono font-semibold flex items-center gap-1 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full ${
                      model.popular ? "bg-white/10 text-emerald-400" : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    {model.timeline}
                  </span>
                </div>

                <h3
                  className={`font-display font-black text-lg sm:text-2xl lg:text-3xl mt-0.5 sm:mt-1 mb-1.5 sm:mb-3 ${
                    model.popular ? "text-white" : "text-[#0A2540]"
                  }`}
                >
                  {model.name}
                </h3>

                <p
                  className={`text-xs sm:text-sm leading-relaxed mb-4 sm:mb-8 ${
                    model.popular ? "text-slate-300" : "text-slate-600"
                  }`}
                >
                  {model.tagline}
                </p>

                {/* Scope Breakdown */}
                <div className="space-y-2 sm:space-y-3.5 mb-4 sm:mb-8">
                  <div
                    className={`text-[9px] sm:text-[10px] font-mono uppercase font-bold tracking-wider mb-1.5 sm:mb-2 ${
                      model.popular ? "text-amber-400" : "text-slate-500"
                    }`}
                  >
                    What&apos;s Included In Scope:
                  </div>
                  {model.scope.map((item, i) => (
                    <div
                      key={i}
                      className={`items-start gap-2 sm:gap-3 ${
                        i >= 4 ? "hidden sm:flex" : "flex"
                      }`}
                    >
                      <div
                        className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                          model.popular
                            ? "bg-amber-400 text-[#0A2540]"
                            : "bg-emerald-50 text-emerald-600 border border-emerald-200"
                        }`}
                      >
                        <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[3]" />
                      </div>
                      <span
                        className={`text-xs sm:text-sm ${
                          model.popular ? "text-slate-200" : "text-slate-700"
                        }`}
                      >
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <a
                href="#contact"
                className={`w-full py-3 sm:py-4 min-h-[44px] sm:min-h-[48px] rounded-full font-bold text-xs font-mono tracking-wider uppercase flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer shadow-md active:scale-95 ${
                  model.popular
                    ? "bg-amber-400 hover:bg-amber-300 text-[#0A2540] shadow-amber-400/20"
                    : "bg-[#0A2540] hover:bg-[#07192C] text-white shadow-slate-900/10"
                }`}
              >
                <span>{model.ctaText}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Custom Technical Capabilities Selector */}
        <FadeUp delay={0.2}>
          <div className="bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl p-5 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 sm:gap-6 shadow-sm">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-display font-bold text-sm sm:text-base text-[#0A2540]">
                  Custom Project Capabilities
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  Select optional technical features to include in your project inquiry.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 sm:gap-2.5 w-full md:w-auto">
              {technicalAddons.map((addon) => {
                const active = selectedAddons.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddon(addon.id)}
                    className={`px-3.5 sm:px-4 py-2 min-h-[42px] rounded-full text-xs font-mono font-semibold transition-all cursor-pointer active:scale-95 ${
                      active
                        ? "bg-[#0A2540] text-amber-400 shadow-sm"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200 border border-slate-200"
                    }`}
                  >
                    {active ? "✓ " : "+ "}
                    {addon.label}
                  </button>
                );
              })}
              {selectedAddons.length > 0 && (
                <a
                  href="#contact"
                  className="px-4 py-2 min-h-[42px] rounded-full bg-emerald-500 hover:bg-emerald-400 text-[#07192C] text-xs font-mono font-bold inline-flex items-center gap-1.5 shadow-sm active:scale-95 transition-all"
                >
                  <span>Request ({selectedAddons.length})</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </FadeUp>

      </div>
    </section>
  );
}
