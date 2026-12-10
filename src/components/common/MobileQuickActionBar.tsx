"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { StarLogoIcon } from "@/components/common/BrandIcons";

export default function MobileQuickActionBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const showTimer = setTimeout(() => {
      setVisible(true);
    }, 1200);

    const hideTimer = setTimeout(() => {
      setVisible(false);
    }, 6200); // Visible for 5 seconds, then auto-dismisses

    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <aside
      aria-label="Mobile quick quote notification"
      className="fixed top-3 inset-x-3 z-50 md:hidden animate-in fade-in slide-in-from-top-4 duration-300 pointer-events-none"
    >
      <div className="max-w-md mx-auto bg-[#07192C]/95 backdrop-blur-xl border border-amber-400/40 rounded-2xl p-3 shadow-2xl flex items-center justify-between gap-2.5 pointer-events-auto">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center shrink-0">
            <StarLogoIcon className="w-4 h-4 text-amber-400" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>1 SLOT OPEN FOR DEC</span>
            </div>
            <p className="text-xs font-sans text-white truncate">
              Need a trusted brand site? Get a free quote.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <a
            href="#contact"
            onClick={() => setVisible(false)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0A2540] text-[11px] font-bold font-mono tracking-wider active:scale-95 transition-all"
          >
            <span>QUOTE</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
          <button
            type="button"
            onClick={() => setVisible(false)}
            aria-label="Dismiss notification"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
}
