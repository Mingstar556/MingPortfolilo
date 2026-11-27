"use client";

import { Check, X, Minus, Sparkles, ShieldCheck, ArrowRight } from "lucide-react";
import { FadeUp, FadeLeft } from "@/components/common/ScrollReveal";
import InteractiveNetworkBackground from "@/components/canvas/InteractiveNetworkBackground";

interface ComparisonRow {
  feature: string;
  mingStar: { text: string; good: boolean };
  agency: { text: string; good: boolean; neutral?: boolean };
  cheapFreelancer: { text: string; good: boolean };
}

const comparisonData: ComparisonRow[] = [
  {
    feature: "Who Actually Writes Your Code?",
    mingStar: { text: "Ming Star directly (Senior Full-Stack)", good: true },
    agency: { text: "Junior interns passed after sales pitch", good: false },
    cheapFreelancer: { text: "Anonymous outsourced sub-contractor", good: false },
  },
  {
    feature: "Turnaround Time",
    mingStar: { text: "2 - 3 Weeks Turnkey Sprint", good: true },
    agency: { text: "3 - 5 Months of bureaucracy", good: false },
    cheapFreelancer: { text: "Unpredictable, frequent ghosting", good: false },
  },
  {
    feature: "TikTok & Mobile Webview Polish",
    mingStar: { text: "Native iOS/Android safe areas & dvh (60 FPS)", good: true },
    agency: { text: "Desktop templates with mobile clipping", good: false },
    cheapFreelancer: { text: "Generic slow templates that break", good: false },
  },
  {
    feature: "Instant Telegram Order Bot Dispatch",
    mingStar: { text: "Built-in (<200ms live alert engine)", good: true },
    agency: { text: "$2,500+ expensive custom addon", good: false, neutral: true },
    cheapFreelancer: { text: "Not available / cannot engineer", good: false },
  },
  {
    feature: "Direct Communication Line",
    mingStar: { text: "1-on-1 Telegram, Phone, & Loom (<12h SLA)", good: true },
    agency: { text: "Account manager email ticket queues", good: false },
    cheapFreelancer: { text: "Timezone lag & communication friction", good: false },
  },
  {
    feature: "Code & Digital IP Ownership",
    mingStar: { text: "100% full GitHub IP handover on day 1", good: true },
    agency: { text: "Proprietary CMS hostage lock-in", good: false },
    cheapFreelancer: { text: "Spaghetti code impossible to scale", good: false },
  },
  {
    feature: "On-Time Delivery Guarantee",
    mingStar: { text: "50% off milestone if deadline is missed", good: true },
    agency: { text: "Zero accountability for delay excuses", good: false },
    cheapFreelancer: { text: "Disappears when project gets hard", good: false },
  },
];

export default function ComparisonTableSection() {
  return (
    <section id="comparison" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-slate-50 relative overflow-hidden">
      {/* Background Architectural Grid */}
      <div className="absolute inset-0 bg-graph-grid opacity-30 pointer-events-none" />
      <InteractiveNetworkBackground className="opacity-35" />

      {/* Ambient background glows */}
      <div className="absolute top-1/4 -right-32 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 -left-32 w-96 h-96 bg-sky-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Editorial Top Bar */}
        <FadeUp>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 sm:mb-16 pb-6 border-b border-slate-200/90 gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-900 border border-emerald-200/70 text-xs font-mono font-bold tracking-wider uppercase mb-3 sm:mb-4">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                04 // THE HONEST COMPARISON
              </div>
              <h2 className="font-display font-black text-3xl xs:text-4xl sm:text-5xl lg:text-6xl text-[#0A2540] tracking-tight leading-[1.08]">
                Why Smart Founders Hire Me.<br />
                <span className="text-amber-500">Compare The Real Differences.</span>
              </h2>
            </div>

            <p className="max-w-md text-slate-600 text-sm sm:text-base leading-relaxed font-sans">
              Compare my direct engineering model against typical \$10,000 agencies and cheap freelance marketplaces. See why business owners pick my focused sprints.
            </p>
          </div>
        </FadeUp>

        {/* The Comparison Table (Responsive with Mobile Horizontal Scroll Indicator) */}
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl overflow-hidden mb-8">
          
          <div className="overflow-x-auto no-scrollbar">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80">
                  <th className="p-4 sm:p-6 text-xs font-mono font-bold uppercase tracking-wider text-slate-500 w-1/4">
                    Key Deliverable
                  </th>
                  
                  {/* Ming Star Highlight Column */}
                  <th className="p-4 sm:p-6 text-xs font-mono font-bold uppercase tracking-wider bg-[#0A2540] text-amber-400 w-1/3 relative shadow-md">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-emerald-400" />
                      <span>MING STAR (Direct Dev)</span>
                    </div>
                    <div className="text-[10px] font-normal text-slate-300 tracking-normal mt-0.5 lowercase">
                      ★ recommended choice
                    </div>
                  </th>

                  <th className="p-4 sm:p-6 text-xs font-mono font-bold uppercase tracking-wider text-slate-600 w-1/5">
                    Traditional Agency
                    <div className="text-[10px] font-normal text-slate-400 tracking-normal mt-0.5">
                      ($8,000 - $15,000+)
                    </div>
                  </th>

                  <th className="p-4 sm:p-6 text-xs font-mono font-bold uppercase tracking-wider text-slate-600 w-1/5">
                    Cheap Freelancer
                    <div className="text-[10px] font-normal text-slate-400 tracking-normal mt-0.5">
                      (Upwork / Fiverr)
                    </div>
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100 text-xs sm:text-sm font-sans">
                {comparisonData.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                    {/* Feature Label */}
                    <td className="p-4 sm:p-6 font-semibold text-[#0A2540] font-sans">
                      {row.feature}
                    </td>

                    {/* Ming Star Column */}
                    <td className="p-4 sm:p-6 bg-amber-400/5 font-semibold text-[#0A2540] border-x border-amber-400/20">
                      <div className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5 stroke-[2.5]" />
                        <span>{row.mingStar.text}</span>
                      </div>
                    </td>

                    {/* Traditional Agency Column */}
                    <td className="p-4 sm:p-6 text-slate-600">
                      <div className="flex items-start gap-2.5">
                        {row.agency.good ? (
                          <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        ) : row.agency.neutral ? (
                          <Minus className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                        ) : (
                          <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5 stroke-[2.5]" />
                        )}
                        <span>{row.agency.text}</span>
                      </div>
                    </td>

                    {/* Cheap Freelancer Column */}
                    <td className="p-4 sm:p-6 text-slate-500">
                      <div className="flex items-start gap-2.5">
                        <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5 stroke-[2.5]" />
                        <span>{row.cheapFreelancer.text}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Table Footer Banner */}
          <div className="p-4 sm:p-6 bg-[#0A2540] text-white flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-xs sm:text-sm font-sans">
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>
                Want senior craftsmanship without agency bloat or cheap freelance headaches?
              </span>
            </div>
            <a
              href="#contact"
              className="px-6 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 text-[#0A2540] text-xs font-mono font-bold tracking-wider active:scale-95 transition-all shadow-md shrink-0"
            >
              BOOK DIRECT WITH MING STAR
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
