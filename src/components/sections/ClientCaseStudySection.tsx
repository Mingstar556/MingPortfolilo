"use client";

import { useState } from "react";
import Image from "next/image";
import { 
  CheckCircle2, 
  ExternalLink, 
  Zap, 
  ShieldCheck, 
  Smartphone, 
  Send, 
  Clock, 
  ShoppingBag, 
  AlertTriangle,
  ArrowRight,
  Sparkles
} from "lucide-react";
import { TelegramIcon, GithubIcon } from "@/components/common/BrandIcons";
import { FadeUp, FadeLeft, FadeRight } from "@/components/common/ScrollReveal";
import InteractiveNetworkBackground from "@/components/canvas/InteractiveNetworkBackground";

export default function ClientCaseStudySection() {
  const [simulatedOrders, setSimulatedOrders] = useState([
    {
      id: "#1042",
      phone: "098 765 432",
      items: "1x Star Charm Bracelet + 2x Minifigures",
      total: "$28.50",
      time: "Just now",
      status: "Dispatched to Telegram",
    },
    {
      id: "#1041",
      phone: "012 345 678",
      items: "1x Custom DIY Bracelet (Silver Chain)",
      total: "$14.00",
      time: "4 mins ago",
      status: "Confirmed by Store",
    },
  ]);

  const [isSimulating, setIsSimulating] = useState(false);

  const handleSimulateOrder = () => {
    if (isSimulating) return;
    setIsSimulating(true);

    const randomId = `#${Math.floor(1043 + Math.random() * 900)}`;
    const randomTotal = `$${(15 + Math.random() * 35).toFixed(2)}`;
    const newOrder = {
      id: randomId,
      phone: "087 112 334",
      items: "1x Pink Letter Charm + 1x Collectible Toy",
      total: randomTotal,
      time: "Just now (180ms latency)",
      status: "Dispatched to Telegram",
    };

    setTimeout(() => {
      setSimulatedOrders((prev) => [newOrder, ...prev.slice(0, 2)]);
      setIsSimulating(false);
    }, 350);
  };

  return (
    <section id="case-study" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#07192C] text-white relative overflow-hidden">
      {/* Background Architectural Grid & Telemetry */}
      <div className="absolute inset-0 bg-graph-grid opacity-20 pointer-events-none" />
      <InteractiveNetworkBackground className="opacity-40" />

      {/* Ambient Lighting Accents (Sompheareak Green) */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Standardized Editorial Top Bar */}
        <FadeUp>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 sm:mb-14 pb-6 border-b border-emerald-500/20 gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-xs font-mono font-bold tracking-wider uppercase mb-3 sm:mb-4">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                01 // VERIFIED CLIENT CASE STUDY
              </div>
              <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-[1.1]">
                Proven Client Results.<br />
                <span className="text-emerald-400">Sompheareak.com</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://sompheareak.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-full bg-emerald-400 hover:bg-emerald-300 text-[#07192C] text-xs font-mono font-bold tracking-wider transition-all shadow-lg shadow-emerald-500/20 active:scale-95"
              >
                <span>VISIT SOMPHEAREAK.COM</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <span className="text-xs font-mono text-emerald-200 px-3.5 py-2 min-h-[44px] flex items-center rounded-full bg-emerald-950/80 border border-emerald-500/30">
                E-Commerce Platform
              </span>
            </div>
          </div>
        </FadeUp>

        {/* Narrative Grid: The Real Business Problem vs How I Solved It */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12 sm:mb-16">
          
          {/* Left Column: Problem Breakdown & Engineering Solution (7 Cols) */}
          <FadeLeft className="lg:col-span-7 space-y-6">
            
            {/* Context Box */}
            <div className="bg-slate-900/90 rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-emerald-500/20 shadow-xl">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider">
                  The Client &amp; Business Context
                </span>
                <span className="text-xs font-mono text-slate-400">
                  Phnom Penh, Cambodia
                </span>
              </div>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-white mb-3">
                High-Volume TikTok E-Commerce Selling Custom Charms &amp; Collectibles
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-sans mb-6">
                Sompheareak is a fast-growing Cambodian brand selling custom DIY charm bracelets, Lego sets, and collectible minifigures. Their primary customer traffic arrives from viral TikTok clips and Instagram bio links on mobile phones.
              </p>

              {/* The Bottleneck (Red/Warning Card) */}
              <div className="bg-rose-950/40 border border-rose-500/30 rounded-xl p-4 sm:p-5 mb-5">
                <div className="flex items-center gap-2 text-rose-400 font-mono text-xs font-bold uppercase tracking-wider mb-2">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  The Costly Bottlenecks Before Hiring Me
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-rose-200/90 font-sans">
                  <li className="flex items-start gap-2">
                    <span className="text-rose-400 font-bold">•</span>
                    <span><strong>High Cart Abandonment:</strong> Local Cambodian shoppers resisted foreign email/password registrations and abandoned orders before completing checkout.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-rose-400 font-bold">•</span>
                    <span><strong>Lost Orders &amp; Communication Delays:</strong> Orders placed while the founder was away from the computer were missed, leading to lost customer trust and delayed fulfillment.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-rose-400 font-bold">•</span>
                    <span><strong>Broken Mobile Layouts:</strong> In-app TikTok webviews broke standard layouts with horizontal scrolling glitches and unresponsive touch targets.</span>
                  </li>
                </ul>
              </div>

              {/* How I Solved It (Emerald/Green Card) */}
              <div className="bg-emerald-950/50 border border-emerald-500/40 rounded-xl p-4 sm:p-5">
                <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-bold uppercase tracking-wider mb-2">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  How I Solved It &amp; What I Engineered
                </div>
                <ul className="space-y-2.5 text-xs sm:text-sm text-emerald-100/95 font-sans">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Localized Phone-Number Authentication:</strong> Eliminated email passwords completely. Local customers check out in seconds using their verified Cambodia phone numbers (+855).</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Asynchronous Telegram Bot Order Dispatch:</strong> Built a non-blocking FastAPI microservice on Render that pings the owner&apos;s Telegram channel with order items, delivery address, and Cambodia ICT (UTC+7) timestamps in under 200ms.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Mobile-First Ergonomic Shopping:</strong> Engineered iOS and Android safe-area insets, dynamic viewport height (<code className="text-emerald-300">dvh</code>), slide-out cart drawer, and sticky thumb-reachable actions.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Real-Time Customer Order Tracker:</strong> Built a live customer dashboard showing accepted, preparing, and out-for-delivery status without needing manual support DMs.</span>
                  </li>
                </ul>
              </div>

            </div>

            {/* Measurable ROI Metric Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              <div className="bg-slate-900/80 border border-emerald-500/25 rounded-2xl p-4 text-center">
                <div className="font-display font-black text-2xl sm:text-3xl text-emerald-400">0</div>
                <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mt-1">Missed Orders</div>
              </div>
              <div className="bg-slate-900/80 border border-emerald-500/25 rounded-2xl p-4 text-center">
                <div className="font-display font-black text-2xl sm:text-3xl text-emerald-300">&lt; 200ms</div>
                <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mt-1">Telegram Alert SLA</div>
              </div>
              <div className="bg-slate-900/80 border border-emerald-500/25 rounded-2xl p-4 text-center">
                <div className="font-display font-black text-2xl sm:text-3xl text-emerald-400">3x</div>
                <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mt-1">Faster Checkout</div>
              </div>
              <div className="bg-slate-900/80 border border-emerald-500/25 rounded-2xl p-4 text-center">
                <div className="font-display font-black text-2xl sm:text-3xl text-emerald-300">100%</div>
                <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mt-1">Mobile Optimized</div>
              </div>
            </div>

          </FadeLeft>

          {/* Right Column: Visual Proof & Interactive Telegram Alert Demo (5 Cols) */}
          <FadeRight className="lg:col-span-5 space-y-6">
            
            {/* Visual Screenshot Card */}
            <div className="bg-slate-900 rounded-2xl sm:rounded-3xl border border-emerald-500/30 overflow-hidden shadow-2xl shadow-emerald-950/50 relative group">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src="/assets/projects/sompheareak.webp"
                  alt="Sompheareak.com verified client showcase"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-mono">
                  <span className="px-3 py-1 rounded-full bg-slate-950/80 border border-emerald-500/40 text-emerald-100 backdrop-blur-sm">
                    sompheareak.com • Live Production
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/25 text-emerald-300 border border-emerald-400/50 font-bold">
                    VERIFIED
                  </span>
                </div>
              </div>
            </div>

            {/* Interactive Live Telegram Notification Simulator */}
            <div className="bg-slate-900/90 rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-emerald-500/30 shadow-xl relative overflow-hidden">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-[#07192C]">
                    <TelegramIcon className="w-4 h-4 fill-current" />
                  </div>
                  <div>
                    <div className="text-xs font-mono font-bold text-white flex items-center gap-1.5">
                      <span>Telegram Order Bot</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    </div>
                    <div className="text-[10px] font-mono text-slate-400">
                      Simulated Live Store Dispatch
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleSimulateOrder}
                  disabled={isSimulating}
                  className="px-4 py-2 min-h-[44px] rounded-full bg-emerald-500 hover:bg-emerald-400 text-[#07192C] text-xs font-mono font-bold tracking-wider active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{isSimulating ? "Dispatching..." : "Simulate Order"}</span>
                </button>
              </div>

              {/* Order List */}
              <div className="space-y-2.5">
                {simulatedOrders.map((ord, i) => (
                  <div
                    key={ord.id + i}
                    className="p-3 rounded-xl bg-slate-950/90 border border-emerald-500/20 text-xs font-mono space-y-1 transition-all animate-in fade-in slide-in-from-top-2 duration-300"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-emerald-400">{ord.id}</span>
                      <span className="text-[10px] text-slate-400">{ord.time}</span>
                    </div>
                    <div className="text-slate-300 truncate">
                      <span className="text-slate-500">Items:</span> {ord.items}
                    </div>
                    <div className="flex items-center justify-between pt-1 border-t border-slate-800/80 text-[11px]">
                      <span className="text-emerald-400 font-semibold">{ord.total} • Paid via KHQR</span>
                      <span className="text-emerald-300">{ord.status}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>FastAPI + Flask + Render Microservice</span>
                <span className="text-emerald-400 font-semibold">100% Uptime</span>
              </div>
            </div>

            {/* Direct CTA */}
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between gap-4">
              <div className="text-xs font-sans text-emerald-100">
                Want a custom e-commerce brand &amp; Telegram alert pipeline like this?
              </div>
              <a
                href="#contact"
                className="shrink-0 px-4 py-2 rounded-full bg-emerald-400 hover:bg-emerald-300 text-[#07192C] text-xs font-bold font-mono tracking-wider active:scale-95 transition-all"
              >
                Let&apos;s Build It
              </a>
            </div>

          </FadeRight>

        </div>

      </div>
    </section>
  );
}
