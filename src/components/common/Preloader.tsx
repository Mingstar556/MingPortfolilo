"use client";

import { useEffect, useState } from "react";
import { StarLogoIcon } from "@/components/common/BrandIcons";

export default function Preloader({ onComplete }: { onComplete?: () => void }) {
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isRemoved, setIsRemoved] = useState(false);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      (window.location.search.includes("nopreload") ||
        window.location.hash.includes("nopreload") ||
        sessionStorage.getItem("has_seen_preloader") ||
        navigator.webdriver)
    ) {
      const timer = setTimeout(() => {
        setIsLoaded(true);
        setIsRemoved(true);
        if (onComplete) onComplete();
      }, 0);
      return () => clearTimeout(timer);
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          try {
            sessionStorage.setItem("has_seen_preloader", "true");
          } catch {}
          setTimeout(() => {
            setIsLoaded(true);
            setTimeout(() => {
              setIsRemoved(true);
              if (onComplete) onComplete();
            }, 650);
          }, 120);
          return 100;
        }
        const increment = Math.max(4, Math.floor(Math.random() * 10) + 6);
        return Math.min(100, prev + increment);
      });
    }, 22);

    return () => clearInterval(interval);
  }, [onComplete]);

  if (isRemoved) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#07192C] text-white transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        isLoaded ? "translate-y-full opacity-95 pointer-events-none" : "translate-y-0 opacity-100"
      }`}
    >
      {/* Background Subtle Grid Texture */}
      <div className="absolute inset-0 bg-graph-grid opacity-15 pointer-events-none" />

      {/* Top melt-wave accent when sliding to bottom */}
      <div className="absolute -top-8 inset-x-0 h-10 bg-[#07192C] rounded-t-[100%] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center max-w-sm px-6 text-center">
        {/* Star Logo Melting Into Screen */}
        <div className="relative w-20 h-20 mb-7 flex items-center justify-center">
          <div
            className="absolute inset-0 rounded-full bg-amber-400/25 blur-xl animate-pulse"
            aria-hidden="true"
          />
          <div className="relative w-16 h-16 rounded-2xl bg-[#0A2540] border border-amber-400/40 flex items-center justify-center shadow-2xl shadow-amber-500/20 animate-[starMeltIn_0.75s_cubic-bezier(0.16,1,0.3,1)_both]">
            <StarLogoIcon className="w-10 h-10 text-amber-400 drop-shadow-[0_0_12px_rgba(245,158,11,0.6)]" />
          </div>
        </div>

        {/* Brand Title */}
        <div className="text-xs uppercase tracking-[0.3em] font-semibold text-slate-400 mb-2">
          MING STAR • FREELANCE WEB DEV
        </div>
        <div className="font-display text-2xl font-bold tracking-tight text-white mb-6">
          Building Trust &amp; Digital Craft
        </div>

        {/* Progress bar container */}
        <div className="w-64 h-1.5 bg-slate-800 rounded-full overflow-hidden p-0.5">
          <div
            className="h-full bg-gradient-to-r from-[#F59E0B] via-amber-300 to-[#10B981] rounded-full transition-all duration-75 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Percentage Counter */}
        <div className="mt-4 font-mono text-sm tracking-widest text-amber-400 font-semibold">
          {progress < 10 ? `0${progress}` : progress}%
        </div>
      </div>
    </div>
  );
}
