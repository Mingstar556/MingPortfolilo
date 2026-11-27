"use client";

import { useEffect, useState } from "react";
import { MessageSquare, Calendar, Zap, ArrowUpRight } from "lucide-react";
import { TelegramIcon } from "@/components/common/BrandIcons";

export default function MobileQuickActionBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show action bar after scrolling down 120px, hide near footer or contact form
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const windowHeight = window.innerHeight;
      const scrollBottom = docHeight - (scrollY + windowHeight);

      if (scrollY > 120 && scrollBottom > 350) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <aside
      aria-label="Quick mobile contact actions"
      className={`fixed bottom-0 inset-x-0 z-40 md:hidden transition-all duration-300 transform pointer-events-none ${
        visible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
      }`}
    >
      <div className="max-w-md mx-auto px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2">
        <div className="bg-[#07192C]/90 backdrop-blur-2xl border border-white/15 rounded-2xl p-2 shadow-2xl flex items-center justify-between gap-2 pointer-events-auto">
          
          {/* Availability Status Pill */}
          <a
            href="#calendar"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white text-[11px] font-mono shrink-0 transition-colors"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="font-semibold text-emerald-400">1 Slot Dec</span>
          </a>

          {/* Quick Telegram Button */}
          <a
            href="https://t.me/mingstar01"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-white text-xs font-bold font-mono tracking-wider shadow-md active:scale-95 transition-all"
          >
            <TelegramIcon className="w-3.5 h-3.5 fill-current" />
            <span>TELEGRAM</span>
          </a>

          {/* Quick Quote Button */}
          <a
            href="#contact"
            className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0A2540] text-xs font-bold font-mono tracking-wider shadow-md active:scale-95 transition-all"
          >
            <span>GET QUOTE</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

        </div>
      </div>
    </aside>
  );
}
