"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ExternalLink, ArrowUpRight, CheckCircle2, Layers } from "lucide-react";
import { GithubIcon } from "@/components/common/BrandIcons";
import { FadeUp, ScrollScale } from "@/components/common/ScrollReveal";
import InteractiveNetworkBackground from "@/components/canvas/InteractiveNetworkBackground";

type ProjectFilter = "all" | "ecommerce" | "brand" | "interactive";

interface RealProject {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  category: string;
  filterGroup: Exclude<ProjectFilter, "all">;
  tagline: string;
  highlights: { label: string; detail: string }[];
  tech: string[];
  liveUrl: string;
  githubUrl?: string;
  badge: string;
  imageSrc: string;
  displayUrl: string;
  accent: "emerald" | "slate" | "pink" | "amber" | "yellow" | "cyan";
}

const realProjects: RealProject[] = [
  {
    id: "sompheareak",
    number: "01",
    title: "Sompheareak.com",
    shortTitle: "Sompheareak",
    category: "Client E-Commerce",
    filterGroup: "ecommerce",
    tagline: "Cambodia phone-OTP checkout with <200ms Telegram order dispatch.",
    highlights: [
      { label: "+855 Phone OTP:", detail: "Zero-password mobile checkout" },
      { label: "Telegram Bot:", detail: "Instant order alerts with ICT timestamps" },
      { label: "TikTok Webview:", detail: "Safe-area & dvh mobile polish" },
    ],
    tech: ["Flask", "FastAPI", "Telegram API", "PostgreSQL"],
    liveUrl: "https://sompheareak.com",
    githubUrl: "https://github.com/Mingstar556/sompheareakwebsite",
    badge: "Verified Client",
    imageSrc: "/assets/projects/sompheareak.webp",
    displayUrl: "sompheareak.com",
    accent: "emerald",
  },
  {
    id: "april-store",
    number: "02",
    title: "April — Men's Tailored House",
    shortTitle: "April Store",
    category: "Luxury Menswear & 3D",
    filterGroup: "ecommerce",
    tagline: "Monochrome tailoring showcase with 3D silhouette carousel & private checkout.",
    highlights: [
      { label: "3D Showcase:", detail: "Interactive tuxedo & suit silhouette switcher" },
      { label: "Editorial Catalog:", detail: "Suits, poplin shirts, silk ties & loafers" },
      { label: "Private Checkout:", detail: "Bespoke fittings & luxury bag flow" },
    ],
    tech: ["Next.js", "Tailwind CSS", "3D Showcase", "TypeScript"],
    liveUrl: "https://april-store-eight.vercel.app/",
    badge: "Live Production",
    imageSrc: "/assets/projects/april-store.png",
    displayUrl: "april-store-eight.vercel.app",
    accent: "slate",
  },
  {
    id: "junee",
    number: "03",
    title: "June — Content Creator Portfolio",
    shortTitle: "June",
    category: "Creator Brand",
    filterGroup: "brand",
    tagline: "Beauty, fashion & lifestyle creator portfolio built to win brand deals.",
    highlights: [
      { label: "Brand Storytelling:", detail: "Bold editorial typography & visual showcase" },
      { label: "Conversion Flow:", detail: "Impact stats, categories & direct inquiry CTA" },
      { label: "Social-First:", detail: "Instant load speed from Instagram & TikTok bio" },
    ],
    tech: ["React", "Vite", "Tailwind CSS", "Responsive UI"],
    liveUrl: "https://junee-roan.vercel.app/",
    badge: "Live Creator Site",
    imageSrc: "/assets/projects/junee.png",
    displayUrl: "junee-roan.vercel.app",
    accent: "pink",
  },
  {
    id: "starbooth",
    number: "04",
    title: "StarPhotobooth AR",
    shortTitle: "StarBooth",
    category: "Mobile AR App",
    filterGroup: "interactive",
    tagline: "60 FPS face-tracked AR photobooth with instant strip JPEG export.",
    highlights: [
      { label: "MediaPipe AR:", detail: "Real-time facial landmark mesh tracking" },
      { label: "6 Strip Layouts:", detail: "Custom frames, themes & haptic feedback" },
      { label: "Offline PWA:", detail: "Client-side export with Capacitor native config" },
    ],
    tech: ["TypeScript", "MediaPipe AR", "Canvas", "PWA"],
    liveUrl: "https://github.com/Mingstar556/starphotobooth",
    githubUrl: "https://github.com/Mingstar556/starphotobooth",
    badge: "Live AR App",
    imageSrc: "/assets/projects/starbooth.webp",
    displayUrl: "github.com/Mingstar556/starphotobooth",
    accent: "pink",
  },
  {
    id: "star-coffee",
    number: "05",
    title: "Star Coffee Roasters",
    shortTitle: "Star Coffee",
    category: "Brand & Motion",
    filterGroup: "interactive",
    tagline: "Artisanal coffee showcase with GSAP ScrollTrigger & Lenis momentum.",
    highlights: [
      { label: "GSAP 3 Motion:", detail: "Hardware-accelerated scroll choreography" },
      { label: "Lenis Physics:", detail: "Buttery-smooth momentum scrolling" },
      { label: "Dark Espresso UI:", detail: "High-contrast artisanal typography" },
    ],
    tech: ["Tailwind CSS", "GSAP 3", "Lenis", "JavaScript"],
    liveUrl: "https://mingstar556.github.io/StarCOffee/",
    githubUrl: "https://github.com/mingstar556/StarCOffee",
    badge: "Live Experience",
    imageSrc: "/assets/projects/star-coffee.webp",
    displayUrl: "mingstar556.github.io/StarCOffee",
    accent: "amber",
  },
  {
    id: "star-bakery",
    number: "06",
    title: "Star Bakery Atelier",
    shortTitle: "Star Bakery",
    category: "Luxury F&B Brand",
    filterGroup: "brand",
    tagline: "Heritage sourdough brand site with architectural draft aesthetics.",
    highlights: [
      { label: "Next.js + Turbopack:", detail: "Instant hydration & zero layout shift" },
      { label: "Draft Grid UI:", detail: "Bespoke sketch overlays & editorial type" },
      { label: "Brand Story:", detail: "Built to elevate perceived product value" },
    ],
    tech: ["Next.js", "Turbopack", "Tailwind CSS", "TypeScript"],
    liveUrl: "https://starbakery-wheat.vercel.app/",
    githubUrl: "https://github.com/mingstar556/starbakery",
    badge: "Live Production",
    imageSrc: "/assets/projects/star-bakery.webp",
    displayUrl: "starbakery-wheat.vercel.app",
    accent: "yellow",
  },
  {
    id: "visibility-studio",
    number: "07",
    title: "Visibility Studio",
    shortTitle: "Visibility",
    category: "Creative Studio",
    filterGroup: "brand",
    tagline: "Dark editorial showcase for commercial videography & soundstages.",
    highlights: [
      { label: "Darkroom Aesthetic:", detail: "High-contrast visual hierarchy" },
      { label: "Booking Ready:", detail: "Soundstage specs, rental tables & inquiry flow" },
      { label: "Sub-Second Load:", detail: "Clean Next.js typographic architecture" },
    ],
    tech: ["Next.js", "Tailwind CSS", "Lucide", "TypeScript"],
    liveUrl: "https://mingstar556.github.io/Studio-template/",
    githubUrl: "https://github.com/mingstar556/Studio-template",
    badge: "Live Studio",
    imageSrc: "/assets/projects/visibility-studio.webp",
    displayUrl: "mingstar556.github.io/Studio-template",
    accent: "cyan",
  },
];

const filterOptions: { id: ProjectFilter; label: string }[] = [
  { id: "all", label: "All Works" },
  { id: "ecommerce", label: "E-Commerce" },
  { id: "brand", label: "Brand & Creator" },
  { id: "interactive", label: "Interactive / AR" },
];

const accentGlowMap: Record<RealProject["accent"], string> = {
  emerald: "bg-emerald-500/35",
  slate: "bg-slate-500/25",
  pink: "bg-pink-500/30",
  amber: "bg-amber-500/30",
  yellow: "bg-yellow-500/30",
  cyan: "bg-cyan-500/30",
};

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("all");
  const [activeIndex, setActiveIndex] = useState(0);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return realProjects;
    return realProjects.filter((p) => p.filterGroup === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    setActiveIndex(0);
  }, [activeFilter]);

  // Track which project card is currently in view for the mobile TOC bullet bar
  useEffect(() => {
    const updateActiveCard = () => {
      const viewportCenter = window.innerHeight * 0.42;
      let closestIdx = 0;
      let closestDistance = Infinity;

      cardRefs.current.slice(0, filteredProjects.length).forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const cardCenter = rect.top + rect.height / 2;
        const dist = Math.abs(cardCenter - viewportCenter);
        if (dist < closestDistance) {
          closestDistance = dist;
          closestIdx = idx;
        }
      });

      setActiveIndex(closestIdx);
    };

    window.addEventListener("scroll", updateActiveCard, { passive: true });
    updateActiveCard();
    return () => window.removeEventListener("scroll", updateActiveCard);
  }, [filteredProjects.length]);

  const jumpToProject = (idx: number) => {
    const el = cardRefs.current[idx];
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    setActiveIndex(idx);
  };

  const progressPercent =
    filteredProjects.length > 1
      ? (activeIndex / (filteredProjects.length - 1)) * 100
      : 100;

  const activeProject = filteredProjects[activeIndex] || filteredProjects[0];

  return (
    <section id="projects" className="py-16 sm:py-22 px-4 sm:px-6 lg:px-8 bg-white relative">
      <div className="absolute inset-0 bg-graph-grid opacity-30 pointer-events-none" />
      <InteractiveNetworkBackground className="opacity-35" />

      {/* Ambient background glows */}
      <div className="absolute top-1/4 -right-32 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 -left-32 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Compact F-Pattern Section Header */}
        <FadeUp>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 sm:mb-10 pb-5 border-b border-slate-200/80 gap-4">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200/70 text-xs font-mono font-bold uppercase tracking-wider mb-2.5">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                03 // LIVE CLIENT &amp; BRAND SHOWCASE
              </div>
              <h2 className="font-display font-black text-3xl xs:text-4xl sm:text-5xl text-[#0A2540] tracking-tight leading-[1.08]">
                Websites That Build Trust &amp; Convert.
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-2 leading-relaxed">
                Tap any project to preview the live site—fast, mobile-ready, and built around brand credibility.
              </p>
            </div>

            {/* Interactive Category Filter */}
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {filterOptions.map((opt) => {
                const isActive = activeFilter === opt.id;
                const count =
                  opt.id === "all"
                    ? realProjects.length
                    : realProjects.filter((p) => p.filterGroup === opt.id).length;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setActiveFilter(opt.id)}
                    className={`px-3 py-1.5 min-h-[38px] rounded-full text-[11px] sm:text-xs font-mono font-bold transition-all cursor-pointer active:scale-95 ${
                      isActive
                        ? "bg-[#0A2540] text-amber-400 shadow-sm"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200 border border-slate-200"
                    }`}
                  >
                    {opt.label} ({count})
                  </button>
                );
              })}
            </div>
          </div>
        </FadeUp>

        {/* Mobile Sticky Table-of-Contents Bullet Progress Bar */}
        <div className="lg:hidden sticky top-[62px] z-30 mb-5 -mx-1 px-1">
          <div className="bg-[#0A2540]/95 backdrop-blur-xl text-white rounded-2xl p-3 border border-white/15 shadow-xl">
            {/* Top row: Current position & active project name */}
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <div className="flex items-center gap-2 min-w-0">
                <Layers className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span className="text-[11px] font-mono font-bold text-amber-400 shrink-0">
                  {String(activeIndex + 1).padStart(2, "0")}/{String(filteredProjects.length).padStart(2, "0")}
                </span>
                <span className="text-xs font-display font-bold text-white truncate">
                  {activeProject?.title}
                </span>
              </div>
              <a
                href={activeProject?.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-emerald-300 shrink-0 flex items-center gap-1"
              >
                <span>LIVE</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>

            {/* Bullet Progress Track */}
            <div className="relative flex items-center justify-between gap-1 px-1">
              {/* Background track */}
              <div className="absolute left-3 right-3 top-1/2 -translate-y-1/2 h-[2px] bg-white/15 rounded-full" />
              {/* Moving active progress fill */}
              <div
                className="absolute left-3 top-1/2 -translate-y-1/2 h-[2px] bg-gradient-to-r from-emerald-400 to-amber-400 rounded-full transition-all duration-300"
                style={{ width: `calc((100% - 1.5rem) * ${progressPercent / 100})` }}
              />

              {filteredProjects.map((proj, idx) => {
                const isCurrent = idx === activeIndex;
                const isPast = idx < activeIndex;
                const isGreen = proj.id === "sompheareak";
                return (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => jumpToProject(idx)}
                    aria-label={`Jump to ${proj.title}`}
                    className={`relative z-10 flex items-center justify-center rounded-full font-mono text-[10px] font-bold transition-all duration-300 cursor-pointer ${
                      isCurrent
                        ? isGreen
                          ? "w-7 h-7 bg-emerald-400 text-[#07192C] ring-4 ring-emerald-400/25 scale-110 shadow-md"
                          : "w-7 h-7 bg-amber-400 text-[#0A2540] ring-4 ring-amber-400/25 scale-110 shadow-md"
                        : isPast
                        ? "w-5 h-5 bg-emerald-500/80 text-white"
                        : "w-5 h-5 bg-slate-800 text-slate-300 border border-white/20 hover:bg-slate-700"
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Work & Craft Layout: Sticky Side Bullet Bar (Desktop) + Rectangular Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Desktop Sticky Side Bullet-Point Bar */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-24 z-20">
            <div className="bg-slate-50 border-2 border-slate-200 rounded-md p-4 shadow-sm">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0A2540]">
                  Craft Index
                </span>
                <span className="text-[11px] font-mono font-bold text-amber-600">
                  {String(activeIndex + 1).padStart(2, "0")} / {String(filteredProjects.length).padStart(2, "0")}
                </span>
              </div>

              <div className="relative pl-5 space-y-1.5">
                {/* Vertical Rail Track */}
                <div className="absolute left-[7px] top-2 bottom-2 w-[2px] bg-slate-200" />
                {/* Moving Active Fill */}
                <div
                  className="absolute left-[7px] top-2 w-[2px] bg-gradient-to-b from-emerald-500 to-amber-500 transition-all duration-300"
                  style={{
                    height: `calc(${progressPercent}% - 8px)`,
                  }}
                />

                {filteredProjects.map((proj, idx) => {
                  const isCurrent = idx === activeIndex;
                  const isSompheareak = proj.id === "sompheareak";
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => jumpToProject(idx)}
                      className={`w-full text-left relative flex items-center justify-between gap-2 px-2.5 py-2 rounded-sm transition-all cursor-pointer ${
                        isCurrent
                          ? isSompheareak
                            ? "bg-emerald-600 text-white shadow-sm"
                            : "bg-[#0A2540] text-white shadow-sm"
                          : "text-slate-600 hover:bg-slate-200/70 hover:text-[#0A2540]"
                      }`}
                    >
                      {/* Bullet Point Dot */}
                      <span
                        className={`absolute -left-[18px] w-3 h-3 rounded-full border-2 transition-all duration-300 ${
                          isCurrent
                            ? isSompheareak
                              ? "bg-emerald-400 border-emerald-700 scale-125"
                              : "bg-amber-400 border-[#0A2540] scale-125"
                            : idx < activeIndex
                            ? "bg-emerald-500 border-emerald-600"
                            : "bg-white border-slate-300"
                        }`}
                      />
                      <span className="text-xs font-display font-bold truncate">
                        {proj.number}. {proj.shortTitle}
                      </span>
                      <span
                        className={`text-[9px] font-mono uppercase shrink-0 ${
                          isCurrent ? "text-amber-300" : "text-slate-400"
                        }`}
                      >
                        {proj.category.split(" ")[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Rectangular Work & Craft Cards */}
          <div className="lg:col-span-9 space-y-4 sm:space-y-5">
            {filteredProjects.map((proj, idx) => {
              const isEven = idx % 2 === 0;
              const isSompheareak = proj.id === "sompheareak";

              return (
                <div
                  key={proj.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                >
                  <ScrollScale
                    delay={Math.min(idx * 0.05, 0.2)}
                    className={`rounded-md p-4 sm:p-6 border-2 shadow-sm hover:shadow-md transition-all duration-300 relative group overflow-hidden ${
                      isSompheareak
                        ? "bg-emerald-50/45 border-emerald-400 hover:border-emerald-600"
                        : "bg-slate-50/90 border-slate-200 hover:border-[#0A2540]"
                    }`}
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-center">
                      {/* Browser Mockup Window (Rectangle) */}
                      <div
                        className={`lg:col-span-5 w-full ${
                          isEven ? "order-1 lg:order-2" : "order-1 lg:order-1"
                        }`}
                      >
                        <div className="relative">
                          <div
                            className={`absolute -inset-2 rounded-md blur-xl opacity-25 group-hover:opacity-60 transition-opacity duration-500 pointer-events-none -z-10 ${accentGlowMap[proj.accent]}`}
                          />

                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`group/browser block relative rounded-sm overflow-hidden bg-slate-900 border shadow-md transition-all duration-300 group-hover/browser:scale-[1.01] ${
                              isSompheareak ? "border-emerald-600/70" : "border-slate-700/80"
                            }`}
                            aria-label={`Open live website: ${proj.title}`}
                          >
                            {/* Compact Browser Bar */}
                            <div className="bg-[#0B1E32] border-b border-white/10 px-2.5 py-1.5 flex items-center justify-between gap-2 select-none">
                              <div className="flex items-center gap-1 shrink-0">
                                <span className="w-2 h-2 rounded-full bg-[#FF5F56]" />
                                <span className="w-2 h-2 rounded-full bg-[#FFBD2E]" />
                                <span className="w-2 h-2 rounded-full bg-[#27C93F]" />
                              </div>

                              <div className="flex-1 max-w-[180px] sm:max-w-xs mx-auto bg-slate-950/80 rounded-sm px-2 py-0.5 flex items-center justify-center gap-1.5 text-[9px] sm:text-[10px] font-mono text-slate-300 border border-white/5">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                                <span className="truncate text-slate-200">{proj.displayUrl}</span>
                              </div>

                              <div
                                className={`flex items-center gap-1 text-[9px] font-mono font-bold uppercase tracking-wider shrink-0 ${
                                  isSompheareak ? "text-emerald-400" : "text-amber-400"
                                }`}
                              >
                                <ArrowUpRight className="w-3 h-3" />
                              </div>
                            </div>

                            {/* Tighter 16:9 Screenshot Viewport */}
                            <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-950">
                              <Image
                                src={proj.imageSrc}
                                alt={`${proj.title} homepage preview`}
                                fill
                                sizes="(max-width: 1024px) 100vw, 40vw"
                                className="object-cover object-top transition-transform duration-500 ease-out group-hover/browser:scale-105"
                              />
                            </div>
                          </a>
                        </div>
                      </div>

                      {/* F-Pattern Scannable Details */}
                      <div
                        className={`lg:col-span-7 flex flex-col justify-between text-left ${
                          isEven ? "order-2 lg:order-1" : "order-2 lg:order-2"
                        }`}
                      >
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          <span
                            className={`font-mono text-base sm:text-xl font-black ${
                              isSompheareak ? "text-emerald-600" : "text-[#0A2540] group-hover:text-amber-600"
                            } transition-colors`}
                          >
                            {proj.number}
                          </span>
                          <h3
                            className={`font-display font-black text-lg sm:text-2xl text-[#0A2540] leading-tight transition-colors ${
                              isSompheareak ? "group-hover:text-emerald-700" : "group-hover:text-amber-600"
                            }`}
                          >
                            {proj.title}
                          </h3>
                          <span
                            className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-sm border ${
                              isSompheareak
                                ? "bg-emerald-100 text-emerald-800 border-emerald-300"
                                : "bg-emerald-50 text-emerald-700 border-emerald-200"
                            }`}
                          >
                            {proj.badge}
                          </span>
                        </div>

                        <p className="text-slate-700 text-xs sm:text-sm font-medium mb-3 leading-snug">
                          {proj.tagline}
                        </p>

                        <ul className="space-y-1.5 mb-3.5 pl-0.5">
                          {proj.highlights.map((h, i) => (
                            <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600">
                              <CheckCircle2
                                className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${
                                  isSompheareak ? "text-emerald-600" : "text-emerald-500"
                                }`}
                              />
                              <span>
                                <strong className="text-[#0A2540] font-semibold">{h.label}</strong> {h.detail}
                              </span>
                            </li>
                          ))}
                        </ul>

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-2.5 border-t border-slate-200/80">
                          <div className="flex flex-wrap gap-1.5">
                            {proj.tech.map((t) => (
                              <span
                                key={t}
                                className="px-2 py-0.5 rounded-sm bg-white border border-slate-200 text-[10px] font-mono font-semibold text-slate-600"
                              >
                                {t}
                              </span>
                            ))}
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <a
                              href={proj.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[38px] rounded-sm text-[11px] font-bold font-mono tracking-wider shadow-sm active:scale-95 transition-all cursor-pointer ${
                                isSompheareak
                                  ? "bg-emerald-600 hover:bg-emerald-500 text-white"
                                  : "bg-[#0A2540] hover:bg-[#07192C] text-white"
                              }`}
                            >
                              <span>VISIT SITE</span>
                              <ArrowUpRight
                                className={`w-3.5 h-3.5 ${
                                  isSompheareak ? "text-emerald-200" : "text-amber-400"
                                }`}
                              />
                            </a>

                            {proj.githubUrl && (
                              <a
                                href={proj.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[38px] rounded-sm bg-white hover:bg-slate-100 text-[#0A2540] text-[11px] font-bold font-mono tracking-wider border border-slate-300 shadow-xs active:scale-95 transition-all cursor-pointer"
                              >
                                <GithubIcon className="w-3.5 h-3.5" />
                                <span>CODE</span>
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </ScrollScale>
                </div>
              );
            })}
          </div>
        </div>

        {/* Taobao-Style Quick Visual Directory: Small Vertical 1-by-1 Page Faces */}
        <FadeUp delay={0.1}>
          <div className="mt-10 sm:mt-14 pt-8 border-t border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-amber-600">
                  QUICK VISUAL DIRECTORY
                </span>
                <h3 className="font-display font-black text-xl sm:text-2xl text-[#0A2540]">
                  Tap Any Site Face To Launch Live
                </h3>
              </div>
              <span className="text-xs font-mono text-slate-500 hidden sm:inline">
                {realProjects.length} Live Builds
              </span>
            </div>

            <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 sm:gap-3">
              {realProjects.map((proj) => {
                const isSompheareak = proj.id === "sompheareak";
                return (
                  <a
                    key={`taobao-${proj.id}`}
                    href={proj.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group block bg-white rounded-md border overflow-hidden shadow-xs hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 ${
                      isSompheareak
                        ? "border-emerald-400 hover:border-emerald-600"
                        : "border-slate-200 hover:border-[#0A2540]"
                    }`}
                  >
                    {/* Vertical 1-by-1 / Portrait Page Face */}
                    <div className="relative aspect-[3/4] w-full bg-slate-900 overflow-hidden">
                      <Image
                        src={proj.imageSrc}
                        alt={`${proj.shortTitle} preview`}
                        fill
                        sizes="(max-width: 640px) 50vw, 15vw"
                        className="object-cover object-top group-hover:scale-105 transition-transform duration-300"
                      />
                      <span
                        className={`absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-sm text-[9px] font-mono font-bold ${
                          isSompheareak
                            ? "bg-emerald-500 text-white"
                            : "bg-[#0A2540]/90 text-amber-400"
                        }`}
                      >
                        {proj.number}
                      </span>
                    </div>

                    {/* Compact Taobao-style Card Footer */}
                    <div className="p-2 bg-white">
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-display font-bold text-xs text-[#0A2540] truncate">
                          {proj.shortTitle}
                        </span>
                        <ArrowUpRight className="w-3 h-3 text-slate-400 group-hover:text-amber-500 shrink-0" />
                      </div>
                      <div className="text-[10px] font-mono text-slate-500 truncate mt-0.5">
                        {proj.category}
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
