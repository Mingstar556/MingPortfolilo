"use client";

import { useState } from "react";
import { 
  Calendar as CalendarIcon, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Lock 
} from "lucide-react";
import { FadeUp, FadeLeft, FadeRight } from "@/components/common/ScrollReveal";
import InteractiveNetworkBackground from "@/components/canvas/InteractiveNetworkBackground";

interface CalendarDay {
  day: number;
  status: "booked" | "available" | "reserved";
  note: string;
}

const decDays: CalendarDay[] = [
  { day: 1, status: "reserved", note: "Client Sprint Handover & Performance QA" },
  { day: 2, status: "reserved", note: "Client Sprint Handover & Performance QA" },
  { day: 3, status: "reserved", note: "Client Sprint Handover & Performance QA" },
  { day: 4, status: "reserved", note: "Scoping & Architecture Planning" },
  { day: 5, status: "reserved", note: "Scoping & Architecture Planning" },
  { day: 6, status: "reserved", note: "Scoping & Architecture Planning" },
  { day: 7, status: "reserved", note: "Scoping & Architecture Planning" },
  // Open Sprint Slot 1
  { day: 8, status: "available", note: "🟢 OPEN CLIENT SPRINT: Ready for project kickoff" },
  { day: 9, status: "available", note: "🟢 OPEN CLIENT SPRINT: Ready for project kickoff" },
  { day: 10, status: "available", note: "🟢 OPEN CLIENT SPRINT: Ready for project kickoff" },
  { day: 11, status: "available", note: "🟢 OPEN CLIENT SPRINT: Ready for project kickoff" },
  { day: 12, status: "available", note: "🟢 OPEN CLIENT SPRINT: Ready for project kickoff" },
  { day: 13, status: "available", note: "🟢 OPEN CLIENT SPRINT: Ready for project kickoff" },
  { day: 14, status: "available", note: "🟢 OPEN CLIENT SPRINT: Ready for project kickoff" },
  { day: 15, status: "available", note: "🟢 OPEN CLIENT SPRINT: Ready for project kickoff" },
  { day: 16, status: "available", note: "🟢 OPEN CLIENT SPRINT: Ready for project kickoff" },
  { day: 17, status: "available", note: "🟢 OPEN CLIENT SPRINT: Ready for project kickoff" },
  { day: 18, status: "available", note: "🟢 OPEN CLIENT SPRINT: Ready for project kickoff" },
  { day: 19, status: "available", note: "🟢 OPEN CLIENT SPRINT: Ready for project kickoff" },
  { day: 20, status: "available", note: "🟢 OPEN CLIENT SPRINT: Ready for project kickoff" },
  { day: 21, status: "available", note: "🟢 OPEN CLIENT SPRINT: Ready for project kickoff" },
  { day: 22, status: "available", note: "🟢 OPEN CLIENT SPRINT: Ready for project kickoff" },
  // Holiday Sprint
  { day: 23, status: "available", note: "🟢 HOLIDAY SPRINT: Available for fast MVP launch" },
  { day: 24, status: "available", note: "🟢 HOLIDAY SPRINT: Available for fast MVP launch" },
  { day: 25, status: "available", note: "🟢 HOLIDAY SPRINT: Available for fast MVP launch" },
  { day: 26, status: "available", note: "🟢 HOLIDAY SPRINT: Available for fast MVP launch" },
  { day: 27, status: "available", note: "🟢 HOLIDAY SPRINT: Available for fast MVP launch" },
  { day: 28, status: "available", note: "🟢 HOLIDAY SPRINT: Available for fast MVP launch" },
  { day: 29, status: "available", note: "🟢 HOLIDAY SPRINT: Available for fast MVP launch" },
  { day: 30, status: "available", note: "🟢 HOLIDAY SPRINT: Available for fast MVP launch" },
  { day: 31, status: "available", note: "🟢 HOLIDAY SPRINT: Available for fast MVP launch" },
];

export default function AvailabilityCalendarSection() {
  const [selectedDate, setSelectedDate] = useState<CalendarDay>({
    day: 8,
    status: "available",
    note: "Open slot for full-cycle web app, custom marketing redesign, or e-commerce build.",
  });

  // Dec 1, 2026 starts on Tuesday (offset 2)
  const startDayOffset = 2;

  return (
    <section id="calendar" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 relative overflow-hidden">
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
                03 // SCHEDULE &amp; CAPACITY
              </div>
              <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#0A2540] tracking-tight leading-[1.1]">
                Are We A Match?<br />
                <span className="text-amber-500">Check My Availability.</span>
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#0A2540] text-white text-xs font-mono font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>CAPACITY: 1 CLIENT SLOT OPEN FOR DECEMBER</span>
              </div>
            </div>
          </div>
        </FadeUp>

        {/* Calendar Grid + Inspector (No Tabs, Direct Clarity) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Calendar Widget Card (7 cols) */}
          <FadeLeft className="lg:col-span-7 bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg">
            
            {/* Calendar Title & Month Badge */}
            <div className="flex items-center justify-between pb-6 border-b border-slate-100 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600">
                  <CalendarIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-[#0A2540]">
                    December 2026
                  </h3>
                  <p className="text-xs font-mono text-slate-500 mt-0.5">
                    Live client booking ledger &bull; Tap any day to inspect
                  </p>
                </div>
              </div>

              <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-mono font-bold">
                BOOKING ACTIVE
              </span>
            </div>

            {/* Legend Bar with Optimal Contrast */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono mb-6 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-emerald-500" />
                <span className="text-slate-800 font-semibold">Available For Booking</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-amber-400" />
                <span className="text-slate-600">Reserved / Scoping</span>
              </div>
            </div>

            {/* Day of Week Headers */}
            <div className="grid grid-cols-7 gap-2 text-center text-xs font-mono font-bold text-slate-500 mb-2">
              <span>SUN</span>
              <span>MON</span>
              <span>TUE</span>
              <span>WED</span>
              <span>THU</span>
              <span>FRI</span>
              <span>SAT</span>
            </div>

            {/* Calendar Days Grid with 48px Minimum Touch Targets */}
            <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
              {/* Empty leading days */}
              {Array.from({ length: startDayOffset }).map((_, i) => (
                <div key={`empty-${i}`} className="min-h-[48px] sm:min-h-[56px] rounded-xl bg-slate-50/50" />
              ))}

              {/* Month days */}
              {decDays.map((d) => {
                const isSelected = selectedDate.day === d.day;
                const isAvailable = d.status === "available";

                let bgClass = "bg-amber-50/80 text-amber-900 border border-amber-200/80";
                let dotClass = "bg-amber-400";

                if (isAvailable) {
                  bgClass = "bg-emerald-50 text-emerald-950 border border-emerald-300 hover:bg-emerald-100";
                  dotClass = "bg-emerald-500";
                }

                if (isSelected) {
                  bgClass = "bg-[#0A2540] text-white border-2 border-amber-400 shadow-md ring-2 ring-amber-400/20";
                }

                return (
                  <button
                    key={`day-${d.day}`}
                    onClick={() => setSelectedDate(d)}
                    className={`min-h-[48px] sm:min-h-[56px] rounded-xl sm:rounded-2xl p-2 flex flex-col items-center justify-between transition-all cursor-pointer active:scale-95 text-left relative ${bgClass}`}
                  >
                    <span className="font-mono text-xs sm:text-sm font-bold">
                      {d.day}
                    </span>
                    <span className={`w-2 h-2 rounded-full ${isSelected ? "bg-amber-400" : dotClass}`} />
                  </button>
                );
              })}
            </div>

            {/* Calendar Footer Rule */}
            <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between text-xs font-mono text-slate-600 gap-2">
              <span className="flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-slate-500" />
                Strict cap: 2 clients max per month
              </span>
              <span className="text-emerald-700 font-bold">
                100% daily focus guaranteed
              </span>
            </div>

          </FadeLeft>

          {/* Right Column: Date Inspector & Direct Slot Reservation (5 cols) */}
          <FadeRight className="lg:col-span-5 space-y-6">
            
            {/* Inspector Card with High Contrast Navy & Amber */}
            <div className="bg-[#0A2540] text-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono text-amber-400 font-bold uppercase tracking-widest flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  SLOT STATUS INSPECTOR
                </span>
                <span className="px-2.5 py-1 rounded-full bg-white/10 text-[11px] font-mono text-slate-200">
                  December 2026
                </span>
              </div>

              <div className="border-b border-slate-800 pb-5 mb-5">
                <div className="font-display font-black text-3xl sm:text-4xl text-white mb-1">
                  Day {selectedDate.day}
                </div>
                <div className="text-sm font-mono text-emerald-400 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span>
                    {selectedDate.status === "available" ? "Available For Project Start" : "Reserved Sprint Handover"}
                  </span>
                </div>
              </div>

              <p className="text-slate-300 text-sm leading-relaxed font-sans mb-6">
                {selectedDate.note}
              </p>

              {/* Turnaround & SLA Promises */}
              <div className="space-y-3 bg-slate-950/70 rounded-xl p-4 border border-slate-800 font-mono text-xs text-slate-300 mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Typical Sprint:</span>
                  <span className="text-white font-bold">2 - 3 Weeks</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Daily Updates:</span>
                  <span className="text-emerald-400 font-bold">Loom + Telegram</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Code IP Handover:</span>
                  <span className="text-white font-bold">100% Full Ownership</span>
                </div>
              </div>

              {/* 48px Optimal Touch Target CTA */}
              <a
                href="#contact"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-full bg-amber-400 hover:bg-amber-300 text-[#0A2540] text-xs sm:text-sm font-bold font-mono tracking-wide shadow-md active:scale-95 transition-all cursor-pointer"
              >
                <span>RESERVE AN OPEN SPRINT SLOT</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* On-Time Delivery Guarantee Badge */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="text-xs font-sans">
                <div className="font-bold text-[#0A2540] text-sm mb-0.5">
                  100% On-Time Delivery Guarantee
                </div>
                <p className="text-slate-600 leading-relaxed">
                  If I miss our agreed sprint date without your approval, your final milestone is 50% off. Your launch date is strictly protected.
                </p>
              </div>
            </div>

          </FadeRight>

        </div>

      </div>
    </section>
  );
}
