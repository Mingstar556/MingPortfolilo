"use client";

import { 
  CheckCircle2, 
  XCircle, 
  Sparkles, 
  Lock, 
  ShieldCheck, 
  ArrowRight,
  Check,
  X,
  Minus
} from "lucide-react";
import { FadeUp, FadeLeft, FadeRight } from "@/components/common/ScrollReveal";
import InteractiveNetworkBackground from "@/components/canvas/InteractiveNetworkBackground";

interface ComparisonRow {
  feature: string;
  mingStar: string;
  agency: string;
  cheapFreelancer: string;
}

const comparisonRows: ComparisonRow[] = [
  {
    feature: "Who Writes Your Code?",
    mingStar: "Ming Star directly (Senior Full-Stack)",
    agency: "Junior interns passed after pitch",
    cheapFreelancer: "Anonymous outsourced sub-contractor",
  },
  {
    feature: "Delivery Timeline",
    mingStar: "2 - 3 Weeks Turnkey Sprint",
    agency: "3 - 5 Months of bureaucracy",
    cheapFreelancer: "Unpredictable, frequent ghosting",
  },
  {
    feature: "TikTok & Mobile Webview",
    mingStar: "Native iOS/Android safe area & dvh (60 FPS)",
    agency: "Desktop templates with mobile clipping",
    cheapFreelancer: "Generic slow templates that break",
  },
  {
    feature: "Instant Telegram Order Bot",
    mingStar: "Built-in (<200ms real-time dispatch)",
    agency: "$2,500+ expensive custom addon",
    cheapFreelancer: "Not available / cannot build",
  },
  {
    feature: "Direct Communication Line",
    mingStar: "1-on-1 Telegram, Phone, & Loom (<12h SLA)",
    agency: "Account manager email ticket queues",
    cheapFreelancer: "Timezone lag & communication friction",
  },
  {
    feature: "Code & Digital IP Ownership",
    mingStar: "100% full GitHub IP handover on Day 1",
    agency: "Proprietary CMS hostage lock-in",
    cheapFreelancer: "Messy spaghetti code impossible to scale",
  },
  {
    feature: "On-Time Guarantee",
    mingStar: "50% off final milestone if deadline missed",
    agency: "Zero accountability for delay excuses",
    cheapFreelancer: "Disappears when project gets hard",
  },
];

export default function TransformationReliefSection() {
  return (
    <section id="transformation" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white relative overflow-hidden">
      {/* Background Architectural Grid Lines */}
      <div className="absolute inset-0 bg-graph-grid opacity-25 pointer-events-none" />
      <InteractiveNetworkBackground className="opacity-30" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Standardized Editorial Top Bar */}
        <FadeUp>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 sm:mb-16 pb-6 border-b border-slate-200 gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-[#0A2540] border border-slate-200 text-xs font-mono font-bold tracking-wider uppercase mb-3 sm:mb-4">
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                02 // CLARITY &amp; COMPARISON
              </div>
              <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#0A2540] tracking-tight leading-[1.1]">
                Stop Worrying About Your Website.<br />
                <span className="text-amber-500">Feel The Immediate Relief.</span>
              </h2>
            </div>

            <p className="max-w-md text-slate-700 text-sm sm:text-base leading-relaxed font-sans">
              You didn&apos;t start a business to fight with clunky code, chase slow agencies, or lose orders on mobile. Here is the honest comparison of what you get working directly with me.
            </p>
          </div>
        </FadeUp>

        {/* Side-by-Side Clarity Cards: The Problem vs The Solution (No Hidden Tabs) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16">
          
          {/* Card 1: The Problem (Status Quo) */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl sm:rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-800 text-xs font-mono font-bold uppercase tracking-wider mb-4">
                <XCircle className="w-3.5 h-3.5 text-rose-600" />
                The Typical Headaches
              </div>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-[#0A2540] mb-4">
                What Founders Deal With Before Hiring Me
              </h3>
              
              <ul className="space-y-3.5 text-sm text-slate-700 font-sans">
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-rose-100 text-rose-700 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">✕</span>
                  <span><strong>Lost Mobile Orders:</strong> In-app TikTok webviews break standard templates. Buttons clip off-screen and mobile buyers abandon checkout.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-rose-100 text-rose-700 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">✕</span>
                  <span><strong>Manual Message Chaos:</strong> Orders sit in Messenger or Telegram DMs for hours with no instant alert. Frustrated customers go to competitors.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-rose-100 text-rose-700 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">✕</span>
                  <span><strong>Agency Markup &amp; Delay:</strong> Paying $8,000+ to an agency that passes the real work to an intern, dragging delivery out for 4 months.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-rose-100 text-rose-700 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">✕</span>
                  <span><strong>Platform Lock-in:</strong> Monthly plugin fees, slow page bloat, and proprietary systems where you don&apos;t own your code.</span>
                </li>
              </ul>
            </div>

            <div className="pt-6 mt-6 border-t border-slate-200 text-xs font-mono text-slate-500">
              Result: Constant anxiety, lost sales, and wasted time.
            </div>
          </div>

          {/* Card 2: The Solution (The Relief) */}
          <div className="bg-[#0A2540] text-white border border-slate-800 rounded-2xl sm:rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-xl">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-mono font-bold uppercase tracking-wider mb-4">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                The Ming Star Relief
              </div>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-white mb-4">
                How Your Business Runs Once We Launch
              </h3>
              
              <ul className="space-y-3.5 text-sm text-slate-200 font-sans">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Buttery 60 FPS Mobile Shopping:</strong> Tested on iOS Safari and Android Chrome. Zero layout shifts, instant load speed, and thumb-friendly checkout.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Sub-Second Telegram Order Bot:</strong> Your phone pings within 180ms of checkout with customer phone, items, and address. Fulfill orders anywhere.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Direct Senior Collaboration:</strong> You speak 1-on-1 with the engineer writing every line of code. Direct daily Loom and Telegram updates.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>100% Code &amp; IP Ownership:</strong> Complete source code and deployment handover to your personal GitHub. No hostage fees forever.</span>
                </li>
              </ul>
            </div>

            <div className="pt-6 mt-6 border-t border-slate-700/80 flex items-center justify-between text-xs font-mono">
              <span className="text-emerald-400 font-semibold">Result: Seamless automation &amp; peace of mind.</span>
              <a
                href="#contact"
                className="text-amber-400 hover:text-amber-300 font-bold flex items-center gap-1 transition-colors"
              >
                <span>Hire Me</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>

        {/* Clear Comparison Table (High-Visibility Outline) */}
        <div className="bg-white rounded-2xl sm:rounded-3xl border-2 border-[#0A2540] shadow-xl ring-4 ring-slate-900/5 overflow-hidden mb-12 sm:mb-16">
          <div className="p-5 sm:p-6 bg-slate-100/90 border-b-2 border-[#0A2540]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="font-display font-bold text-lg text-[#0A2540]">
                Side-by-Side Deliverable Matrix
              </h3>
              <p className="text-xs font-mono text-slate-600 mt-0.5">
                Clear comparison across deliverables, speed, and ownership
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-300 text-xs font-mono font-bold self-start sm:self-auto">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              DIRECT SENIOR DEV ADVANTAGE
            </span>
          </div>

          <div className="overflow-x-auto no-scrollbar">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b-2 border-slate-300 text-xs font-mono font-bold uppercase tracking-wider text-slate-700 bg-slate-50">
                  <th className="p-4 sm:p-5 w-1/4 border-r border-slate-200">Criteria</th>
                  <th className="p-4 sm:p-5 w-1/3 bg-[#0A2540] text-amber-400 border-x-2 border-amber-400">
                    Ming Star (Direct Senior)
                  </th>
                  <th className="p-4 sm:p-5 w-1/5 text-slate-700 border-r border-slate-200">Traditional Agency</th>
                  <th className="p-4 sm:p-5 w-1/5 text-slate-700">Cheap Marketplace</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200 text-xs sm:text-sm font-sans text-slate-700">
                {comparisonRows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-4 sm:p-5 font-semibold text-[#0A2540] border-r border-slate-200">
                      {row.feature}
                    </td>
                    <td className="p-4 sm:p-5 bg-amber-400/10 font-semibold text-[#0A2540] border-x-2 border-amber-400/60">
                      <div className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5 stroke-[2.5]" />
                        <span>{row.mingStar}</span>
                      </div>
                    </td>
                    <td className="p-4 sm:p-5 text-slate-600">
                      <div className="flex items-start gap-2">
                        <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5 stroke-[2]" />
                        <span>{row.agency}</span>
                      </div>
                    </td>
                    <td className="p-4 sm:p-5 text-slate-500">
                      <div className="flex items-start gap-2">
                        <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5 stroke-[2]" />
                        <span>{row.cheapFreelancer}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* The Strict 2-Client Monthly Guarantee Banner (Controlled Palette) */}
        <div className="bg-[#0A2540] text-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 border border-slate-800 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-amber-400 text-xs font-mono font-bold uppercase tracking-wider mb-3">
              <Lock className="w-3.5 h-3.5" />
              STRICT CAPACITY POLICY
            </div>
            <h3 className="font-display font-black text-2xl sm:text-3xl text-white mb-2 leading-tight">
              Maximum 2 Clients Per Month. Guaranteed Focus.
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed font-sans">
              I do not juggle 15 projects at once. When we start your sprint, you get 100% of my undivided attention and daily direct communication. If I ever miss our agreed launch deadline without your sign-off, your final milestone is 50% off.
            </p>
          </div>

          <div className="shrink-0 flex flex-col items-center md:items-end gap-2.5 w-full md:w-auto">
            <a
              href="#calendar"
              className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-full bg-amber-400 hover:bg-amber-300 text-[#0A2540] text-xs sm:text-sm font-mono font-bold tracking-wider shadow-md active:scale-95 transition-all cursor-pointer"
            >
              <span>CHECK CALENDAR AVAILABILITY</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <span className="text-[11px] font-mono text-emerald-400">
              ● 1 Slot Open for December Sprint
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
