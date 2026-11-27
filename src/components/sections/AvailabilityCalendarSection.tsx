"use client";

import { useState } from "react";
import { 
  Calendar as CalendarIcon, 
  CheckCircle2, 
  Clock, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Lock,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { FadeUp, FadeLeft, FadeRight } from "@/components/common/ScrollReveal";
import InteractiveNetworkBackground from "@/components/canvas/InteractiveNetworkBackground";

interface CalendarDay {
  day: number;
  status: "booked" | "available" | "reserved" | "empty";
  note?: string;
}

export default function AvailabilityCalendarSection() {
  const [selectedMonth, setSelectedMonth] = useState<"nov" | "dec">("dec");
  const [selectedDate, setSelectedDate] = useState<{ day: number; month: string; status: string; note: string }>({
    day: 8,
    month: "December 2026",
    status: "Available for Project Kickoff",
    note: "Open slot for full-cycle web app, custom marketing redesign, or e-commerce build.",
  });

  // Calendar data for November 2026 (starts Sunday Nov 1)
  const novDays: CalendarDay[] = [
    { day: 1, status: "booked", note: "Client Sprint: Sompheareak Store Architecture" },
    { day: 2, status: "booked", note: "Client Sprint: Sompheareak Store Architecture" },
    { day: 3, status: "booked", note: "Client Sprint: Sompheareak Store Architecture" },
    { day: 4, status: "booked", note: "Client Sprint: Sompheareak Store Architecture" },
    { day: 5, status: "booked", note: "Client Sprint: Sompheareak Store Architecture" },
    { day: 6, status: "booked", note: "Client Sprint: Sompheareak Store Architecture" },
    { day: 7, status: "booked", note: "Client Sprint: Sompheareak Store Architecture" },
    { day: 8, status: "booked", note: "Client Sprint: Sompheareak Store Architecture" },
    { day: 9, status: "booked", note: "Client Sprint: Sompheareak Store Architecture" },
    { day: 10, status: "booked", note: "Client Sprint: Sompheareak Store Architecture" },
    { day: 11, status: "booked", note: "Client Sprint: Sompheareak Store Architecture" },
    { day: 12, status: "booked", note: "Client Sprint: Sompheareak Store Architecture" },
    { day: 13, status: "booked", note: "Client Sprint: Sompheareak Store Architecture" },
    { day: 14, status: "booked", note: "Client Sprint: Sompheareak Store Architecture" },
    { day: 15, status: "booked", note: "Client Sprint: Sompheareak Store Architecture" },
    { day: 16, status: "booked", note: "Client Sprint: Sompheareak Store Architecture" },
    { day: 17, status: "booked", note: "Client Sprint: Sompheareak Store Architecture" },
    { day: 18, status: "booked", note: "Client Sprint: Sompheareak Store Architecture" },
    { day: 19, status: "booked", note: "Client Sprint: Sompheareak Store Architecture" },
    { day: 20, status: "booked", note: "Telegram FastAlert Microservice Wiring" },
    { day: 21, status: "booked", note: "Telegram FastAlert Microservice Wiring" },
    { day: 22, status: "booked", note: "StarPhotobooth Camera App Sprint" },
    { day: 23, status: "booked", note: "StarPhotobooth Camera App Sprint" },
    { day: 24, status: "booked", note: "StarPhotobooth Camera App Sprint" },
    { day: 25, status: "booked", note: "StarPhotobooth Camera App Sprint" },
    { day: 26, status: "booked", note: "StarPhotobooth Camera App Sprint" },
    { day: 27, status: "booked", note: "Today • Production Quality & Client Onboarding" },
    { day: 28, status: "reserved", note: "Reserved for Client Sprint Handover" },
    { day: 29, status: "reserved", note: "Reserved for Client Sprint Handover" },
    { day: 30, status: "reserved", note: "Reserved for Client Sprint Handover" },
  ];

  // Calendar data for December 2026 (starts Tuesday Dec 1)
  const decDays: CalendarDay[] = [
    { day: 1, status: "reserved", note: "Q4 Wrap-up & Performance Audits" },
    { day: 2, status: "reserved", note: "Q4 Wrap-up & Performance Audits" },
    { day: 3, status: "reserved", note: "Q4 Wrap-up & Performance Audits" },
    { day: 4, status: "reserved", note: "Sprint Planning & Scoping Calls" },
    { day: 5, status: "reserved", note: "Sprint Planning & Scoping Calls" },
    { day: 6, status: "reserved", note: "Sprint Planning & Scoping Calls" },
    { day: 7, status: "reserved", note: "Sprint Planning & Scoping Calls" },
    // OPEN SPRINT SLOT 1
    { day: 8, status: "available", note: "🟢 OPEN SPRINT SLOT: Ready for project kickoff" },
    { day: 9, status: "available", note: "🟢 OPEN SPRINT SLOT: Ready for project kickoff" },
    { day: 10, status: "available", note: "🟢 OPEN SPRINT SLOT: Ready for project kickoff" },
    { day: 11, status: "available", note: "🟢 OPEN SPRINT SLOT: Ready for project kickoff" },
    { day: 12, status: "available", note: "🟢 OPEN SPRINT SLOT: Ready for project kickoff" },
    { day: 13, status: "available", note: "🟢 OPEN SPRINT SLOT: Ready for project kickoff" },
    { day: 14, status: "available", note: "🟢 OPEN SPRINT SLOT: Ready for project kickoff" },
    { day: 15, status: "available", note: "🟢 OPEN SPRINT SLOT: Ready for project kickoff" },
    { day: 16, status: "available", note: "🟢 OPEN SPRINT SLOT: Ready for project kickoff" },
    { day: 17, status: "available", note: "🟢 OPEN SPRINT SLOT: Ready for project kickoff" },
    { day: 18, status: "available", note: "🟢 OPEN SPRINT SLOT: Ready for project kickoff" },
    { day: 19, status: "available", note: "🟢 OPEN SPRINT SLOT: Ready for project kickoff" },
    { day: 20, status: "available", note: "🟢 OPEN SPRINT SLOT: Ready for project kickoff" },
    { day: 21, status: "available", note: "🟢 OPEN SPRINT SLOT: Ready for project kickoff" },
    { day: 22, status: "available", note: "🟢 OPEN SPRINT SLOT: Ready for project kickoff" },
    // SPRINT SLOT 2 (Late Dec / Early Jan)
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

  const currentMonthDays = selectedMonth === "nov" ? novDays : decDays;
  const monthName = selectedMonth === "nov" ? "November 2026" : "December 2026";
  const startDayOffset = selectedMonth === "nov" ? 0 : 2; // Dec 1 2026 was Tuesday (index 2)

  return (
    <section id="calendar" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-slate-50/80 relative overflow-hidden">
      {/* Background Architectural Grid Lines */}
      <div className="absolute inset-0 bg-graph-grid opacity-30 pointer-events-none" />
      <InteractiveNetworkBackground className="opacity-35" />

      {/* Ambient Lighting Accents */}
      <div className="absolute top-1/3 -right-32 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -left-32 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Editorial Top Bar */}
        <FadeUp>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 sm:mb-16 pb-6 border-b border-slate-200/90 gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-mono font-bold tracking-wider uppercase mb-3 sm:mb-4">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                02 // LIVE CLIENT CAPACITY & SCHEDULE
              </div>
              <h2 className="font-display font-black text-3xl xs:text-4xl sm:text-5xl lg:text-6xl text-[#0A2540] tracking-tight leading-[1.08]">
                Are We A Match?<br />
                <span className="text-amber-500">Check My Availability.</span>
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#0A2540] text-white text-xs font-mono font-bold">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>CURRENT CAPACITY: 1 SLOT OPEN FOR DEC</span>
              </div>
            </div>
          </div>
        </FadeUp>

        {/* Main Grid: Calendar on Left (7 cols), Slot Inspector & Reserve Card on Right (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Calendar Widget Card */}
          <FadeLeft className="lg:col-span-7 bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 border border-slate-200/90 shadow-xl relative overflow-hidden">
            
            {/* Calendar Header with Month Selector */}
            <div className="flex items-center justify-between pb-6 border-b border-slate-100 mb-6">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600">
                  <CalendarIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-black text-lg sm:text-xl text-[#0A2540]">
                    {monthName}
                  </h3>
                  <p className="text-xs font-mono text-slate-500">
                    Live client booking ledger &bull; Tap any day to inspect
                  </p>
                </div>
              </div>

              {/* Month Toggle Buttons */}
              <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 border border-slate-200">
                <button
                  onClick={() => setSelectedMonth("nov")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                    selectedMonth === "nov"
                      ? "bg-white text-[#0A2540] shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Nov &apos;26
                </button>
                <button
                  onClick={() => setSelectedMonth("dec")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                    selectedMonth === "dec"
                      ? "bg-white text-[#0A2540] shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Dec &apos;26 (Active)
                </button>
              </div>
            </div>

            {/* Legend Bar */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono mb-6 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span className="text-slate-700 font-semibold">Available For Booking</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                <span className="text-slate-500">Fully Booked / In Sprint</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span className="text-slate-500">Scoping & Handover</span>
              </div>
            </div>

            {/* Day of Week Headers */}
            <div className="grid grid-cols-7 gap-1.5 sm:gap-2 text-center text-xs font-mono font-bold text-slate-400 mb-2">
              <span>SUN</span>
              <span>MON</span>
              <span>TUE</span>
              <span>WED</span>
              <span>THU</span>
              <span>FRI</span>
              <span>SAT</span>
            </div>

            {/* Calendar Days Grid */}
            <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
              {/* Empty leading days for month alignment */}
              {Array.from({ length: startDayOffset }).map((_, i) => (
                <div key={`empty-${i}`} className="aspect-square rounded-xl bg-slate-50/50" />
              ))}

              {/* Real month days */}
              {currentMonthDays.map((d) => {
                const isSelected = selectedDate.day === d.day && selectedDate.month.startsWith(selectedMonth === "nov" ? "November" : "December");
                const isAvailable = d.status === "available";
                const isBooked = d.status === "booked";
                const isReserved = d.status === "reserved";

                let bgClass = "bg-slate-50 text-slate-700 hover:bg-slate-100";
                let dotClass = "bg-slate-300";

                if (isAvailable) {
                  bgClass = "bg-emerald-50/90 text-emerald-950 border border-emerald-300 hover:bg-emerald-100";
                  dotClass = "bg-emerald-500 animate-pulse";
                } else if (isBooked) {
                  bgClass = "bg-rose-50/70 text-rose-900/80 border border-rose-200/60";
                  dotClass = "bg-rose-400";
                } else if (isReserved) {
                  bgClass = "bg-amber-50/80 text-amber-900 border border-amber-200/80";
                  dotClass = "bg-amber-400";
                }

                if (isSelected) {
                  bgClass = "bg-[#0A2540] text-white border-2 border-amber-400 shadow-md ring-2 ring-amber-400/20";
                }

                return (
                  <button
                    key={`day-${d.day}`}
                    onClick={() => {
                      setSelectedDate({
                        day: d.day,
                        month: monthName,
                        status: isAvailable ? "Available For Project Start" : isBooked ? "Booked (Sprint Active)" : "Reserved / Scoping",
                        note: d.note || "",
                      });
                    }}
                    className={`aspect-square rounded-xl sm:rounded-2xl p-1.5 sm:p-2 flex flex-col items-center justify-between transition-all cursor-pointer active:scale-95 text-left relative ${bgClass}`}
                  >
                    <span className="font-mono text-xs sm:text-sm font-bold">
                      {d.day}
                    </span>
                    <span className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full ${isSelected ? "bg-amber-400" : dotClass}`} />
                  </button>
                );
              })}
            </div>

            {/* Calendar Footer Notice */}
            <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between text-xs font-mono text-slate-500 gap-2">
              <span className="flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-slate-400" />
                Strict cap: 2 clients max per month
              </span>
              <span className="text-emerald-700 font-semibold">
                Guarantees 100% daily focus & zero delays
              </span>
            </div>

          </FadeLeft>

          {/* Right Column: Date Inspector & Direct Slot Reservation */}
          <FadeRight className="lg:col-span-5 space-y-6">
            
            {/* Inspector Card */}
            <div className="bg-[#0A2540] text-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-36 h-36 bg-amber-400/10 rounded-full blur-2xl pointer-events-none" />

              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono text-amber-400 font-bold uppercase tracking-widest flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  SLOT STATUS INSPECTOR
                </span>
                <span className="px-2.5 py-1 rounded-full bg-white/10 text-[11px] font-mono text-slate-300">
                  {selectedDate.month}
                </span>
              </div>

              <div className="border-b border-slate-800 pb-5 mb-5">
                <div className="font-display font-black text-3xl sm:text-4xl text-white mb-1">
                  Day {selectedDate.day}
                </div>
                <div className="text-sm font-mono text-amber-300 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span>{selectedDate.status}</span>
                </div>
              </div>

              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-sans mb-6">
                {selectedDate.note}
              </p>

              {/* Turnaround & SLA Promises */}
              <div className="space-y-3 bg-slate-950/60 rounded-xl p-4 border border-slate-800/80 font-mono text-xs text-slate-300 mb-6">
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

              {/* High-Converting CTA */}
              <a
                href="#contact"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-amber-400 hover:bg-amber-300 text-[#0A2540] text-xs sm:text-sm font-bold font-mono tracking-wide shadow-lg shadow-amber-400/20 active:scale-95 transition-all cursor-pointer"
              >
                <span>RESERVE AN OPEN SPRINT SLOT</span>
                <ArrowRight className="w-4 h-4" />
              </a>

            </div>

            {/* Client Guarantee Assurance */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-sm flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="text-xs font-sans">
                <div className="font-bold text-[#0A2540] mb-0.5">
                  100% On-Time Delivery Guarantee
                </div>
                <p className="text-slate-600 leading-relaxed">
                  By capping active clients to 2 per month, I ensure your launch deadline is strictly protected. If I miss our agreed sprint date without your approval, your final milestone is 50% off.
                </p>
              </div>
            </div>

          </FadeRight>

        </div>

      </div>
    </section>
  );
}
