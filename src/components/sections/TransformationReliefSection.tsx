"use client";

import { useState } from "react";
import { 
  CheckCircle2, 
  XCircle, 
  Sparkles, 
  Smile, 
  Frown, 
  Lock, 
  ShieldCheck, 
  Clock, 
  Zap, 
  ArrowRight,
  HeartHandshake
} from "lucide-react";
import { FadeUp, FadeLeft, FadeRight, StaggerContainer, StaggerItem } from "@/components/common/ScrollReveal";
import InteractiveNetworkBackground from "@/components/canvas/InteractiveNetworkBackground";

export default function TransformationReliefSection() {
  const [activeTab, setActiveTab] = useState<"after" | "before">("after");

  return (
    <section id="transformation" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-white relative overflow-hidden">
      {/* Background Architectural Grid Lines */}
      <div className="absolute inset-0 bg-graph-grid opacity-30 pointer-events-none" />
      <InteractiveNetworkBackground className="opacity-35" />

      {/* Ambient background glows */}
      <div className="absolute top-1/3 -left-32 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Editorial Top Bar */}
        <FadeUp>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 sm:mb-16 pb-6 border-b border-slate-200/90 gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200/70 text-xs font-mono font-bold tracking-wider uppercase mb-3 sm:mb-4">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                02 // THE TRANSFORMATION & RELIEF ENGINE
              </div>
              <h2 className="font-display font-black text-3xl xs:text-4xl sm:text-5xl lg:text-6xl text-[#0A2540] tracking-tight leading-[1.08]">
                Stop Worrying About Your Website.<br />
                <span className="text-amber-500">Feel The Immediate Relief.</span>
              </h2>
            </div>

            <p className="max-w-md text-slate-600 text-sm sm:text-base leading-relaxed font-sans">
              You didn&apos;t start a business to fight with clunky code, chase slow agencies, or lose orders on mobile. Hand the engineering to me, sit back, and breathe easy.
            </p>
          </div>
        </FadeUp>

        {/* The Interactive Before vs. After State Selector */}
        <div className="mb-12">
          <div className="flex items-center justify-center gap-2 p-1.5 rounded-2xl bg-slate-100 border border-slate-200 max-w-md mx-auto mb-8 shadow-inner">
            <button
              onClick={() => setActiveTab("after")}
              className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-mono font-bold transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95 ${
                activeTab === "after"
                  ? "bg-[#0A2540] text-amber-400 shadow-md ring-1 ring-amber-400/30"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>AFTER MING STAR (Relief)</span>
            </button>
            <button
              onClick={() => setActiveTab("before")}
              className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-mono font-bold transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95 ${
                activeTab === "before"
                  ? "bg-rose-950 text-rose-300 shadow-md ring-1 ring-rose-500/40"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Frown className="w-4 h-4 text-rose-400" />
              <span>BEFORE (The Headache)</span>
            </button>
          </div>

          {/* Transformation Stage Card */}
          {activeTab === "after" ? (
            <div className="bg-gradient-to-br from-emerald-950/20 via-slate-900 to-[#0A2540] text-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-emerald-500/30 shadow-2xl relative overflow-hidden animate-in fade-in zoom-in-95 duration-400">
              <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

              <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-6 border-b border-slate-800">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-400 shadow-md">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-bold block">
                      The Refresh Experience
                    </span>
                    <h3 className="font-display font-black text-xl sm:text-2xl text-white">
                      How Your Life Feels When I Build Your Website
                    </h3>
                  </div>
                </div>

                <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-mono font-semibold">
                  100% Peace Of Mind
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-8">
                <div className="p-4 sm:p-5 rounded-2xl bg-slate-950/70 border border-emerald-500/20 flex items-start gap-3.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display font-bold text-base text-white mb-1">
                      Orders Ping Your Pocket In Real Time
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
                      Just like Sompheareak.com, your phone vibrates the second someone buys. Full order details, phone number, and location right in your Telegram. Never miss a dollar.
                    </p>
                  </div>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-slate-950/70 border border-emerald-500/20 flex items-start gap-3.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display font-bold text-base text-white mb-1">
                      Silky 60 FPS Mobile Shopping For TikTok Traffic
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
                      Engineered with dynamic viewport height (<code className="text-amber-300">dvh</code>) and safe-area insets. Customers browsing on TikTok webviews experience instant, app-like speed without jitter.
                    </p>
                  </div>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-slate-950/70 border border-emerald-500/20 flex items-start gap-3.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display font-bold text-base text-white mb-1">
                      Direct Senior Engineering • Zero Middlemen
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
                      You speak directly with the engineer writing every line of code. No account managers, no confusing tech jargon, no game of telephone. Direct daily updates on Telegram or Loom.
                    </p>
                  </div>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-slate-950/70 border border-emerald-500/20 flex items-start gap-3.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display font-bold text-base text-white mb-1">
                      Turnkey Launch In 2–3 Weeks • 100% Code Ownership
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
                      Your complete source code, database architecture, and hosting are handed over to your own GitHub and cloud accounts. You own 100% of your digital intellectual property forever.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3 text-emerald-200 text-xs sm:text-sm font-sans">
                  <HeartHandshake className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>Ready to wake up with your website running smoothly and orders flowing in?</span>
                </div>
                <a
                  href="#contact"
                  className="px-6 py-3 rounded-full bg-amber-400 hover:bg-amber-300 text-[#0A2540] text-xs font-mono font-bold tracking-wider active:scale-95 transition-all shadow-md shrink-0"
                >
                  START YOUR SPRINT TODAY
                </a>
              </div>
            </div>
          ) : (
            <div className="bg-gradient-to-br from-rose-950/30 via-slate-900 to-slate-950 text-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-rose-500/30 shadow-2xl relative overflow-hidden animate-in fade-in zoom-in-95 duration-400">
              <div className="absolute top-0 right-0 w-80 h-80 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

              <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-6 border-b border-slate-800">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-rose-500/20 border border-rose-400/30 flex items-center justify-center text-rose-400 shadow-md">
                    <Frown className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase tracking-widest text-rose-400 font-bold block">
                      The Painful Status Quo
                    </span>
                    <h3 className="font-display font-black text-xl sm:text-2xl text-white">
                      The Hidden Traps of Typical Agencies &amp; Cheap Freelancers
                    </h3>
                  </div>
                </div>

                <span className="px-3 py-1 rounded-full bg-rose-500/15 border border-rose-500/40 text-rose-300 text-xs font-mono font-semibold">
                  High Stress &bull; Lost Revenue
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-8">
                <div className="p-4 sm:p-5 rounded-2xl bg-slate-950/70 border border-rose-500/20 flex items-start gap-3.5">
                  <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display font-bold text-base text-rose-200 mb-1">
                      Lost Orders &amp; Cluttered Manual DMs
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-400 font-sans leading-relaxed">
                      Orders get lost in Messenger or Telegram chat history. Customers wait hours for a reply, get frustrated, and buy from your competitor instead.
                    </p>
                  </div>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-slate-950/70 border border-rose-500/20 flex items-start gap-3.5">
                  <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display font-bold text-base text-rose-200 mb-1">
                      Broken Layouts On TikTok &amp; Mobile Webviews
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-400 font-sans leading-relaxed">
                      You pay for a template that looked fine on a desktop, but when visitors click your TikTok link, horizontal scroll breaks, checkout buttons clip off-screen, and sales drop to zero.
                    </p>
                  </div>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-slate-950/70 border border-rose-500/20 flex items-start gap-3.5">
                  <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display font-bold text-base text-rose-200 mb-1">
                      Agencies Charging $10k+ Then Passing Work To Interns
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-400 font-sans leading-relaxed">
                      The polished agency director sells you the pitch, then hands your project to a junior developer learning on your dime. Progress takes 4 to 6 months with endless delay excuses.
                    </p>
                  </div>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-slate-950/70 border border-rose-500/20 flex items-start gap-3.5">
                  <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display font-bold text-base text-rose-200 mb-1">
                      Held Hostage By Proprietary Builders
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-400 font-sans leading-relaxed">
                      Monthly plugin fees, platform lock-in, slow page bloat, and no actual source code ownership. If you stop paying them, your website disappears.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-rose-200 text-xs sm:text-sm font-sans">
                  Ready to leave the headache behind and upgrade to clean, high-converting engineering?
                </div>
                <button
                  onClick={() => setActiveTab("after")}
                  className="px-6 py-3 rounded-full bg-rose-500 hover:bg-rose-400 text-white text-xs font-mono font-bold tracking-wider active:scale-95 transition-all shadow-md shrink-0 cursor-pointer"
                >
                  SEE HOW I FIX THIS →
                </button>
              </div>
            </div>
          )}
        </div>

        {/* The Scarcity & "Why Limited Everything" Trust Pillar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          <div className="lg:col-span-8 bg-slate-50 border border-slate-200/90 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0A2540] text-amber-400 text-xs font-mono font-bold uppercase tracking-wider mb-4">
                <Lock className="w-3.5 h-3.5" />
                THE STRICT 2-CLIENT CAPACITY RULE
              </div>
              <h3 className="font-display font-black text-2xl sm:text-3xl text-[#0A2540] mb-3 leading-tight">
                Why I Intentionally Limit Everything &amp; Turn Away Most Inquiries
              </h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-sans mb-4">
                Most agencies take on 20 clients at once, burn out their junior staff, and treat your business like a ticket number. <strong>I do the exact opposite.</strong>
              </p>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-sans mb-6">
                I strictly cap my active schedule to <strong>2 clients per month</strong>. This means when we begin your sprint:
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-700 font-sans mb-6">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>You get 100% of my senior engineering focus every single day.</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>Direct async communication on Telegram with sub-12 hour response times.</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>Your launch date is strictly locked in and delivered on time, or your final milestone is 50% off.</span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-xs font-mono">
              <span className="text-slate-500">Next Sprint Kickoff:</span>
              <span className="text-emerald-700 font-bold">December 8, 2026 (1 Slot Remaining)</span>
            </div>
          </div>

          {/* Alex Hormozi Value Equation Breakdown Card */}
          <div className="lg:col-span-4 bg-[#0A2540] text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-amber-400 font-bold block mb-2">
                THE VALUE FORMULA
              </span>
              <h4 className="font-display font-black text-xl text-white mb-4">
                Maximum Results. Minimum Headaches.
              </h4>
              <div className="space-y-3 font-mono text-xs text-slate-300 mb-6">
                <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                  <div className="text-amber-400 font-bold">Dream Outcome: ↑ High</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">High-converting website that scales revenue</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                  <div className="text-emerald-400 font-bold">Likelihood: ↑ Certain</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">Proven by Sompheareak.com real client metrics</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                  <div className="text-sky-400 font-bold">Time Delay: ↓ 2–3 Weeks</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">Turnkey sprint without agency bloat</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                  <div className="text-purple-400 font-bold">Your Effort: ↓ Zero</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">I handle design, code, mobile &amp; hosting</div>
                </div>
              </div>
            </div>

            <a
              href="#calendar"
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-amber-400 hover:bg-amber-300 text-[#0A2540] font-mono font-bold text-xs tracking-wider transition-all shadow-md active:scale-95"
            >
              <span>CHECK BOOKING STATUS</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
