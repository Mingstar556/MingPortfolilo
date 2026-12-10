"use client";

import { useRef, useState } from "react";
import { Play, Pause, Volume2, VolumeX, ShieldCheck, ArrowRight } from "lucide-react";
import { FadeUp } from "@/components/common/ScrollReveal";
import InteractiveNetworkBackground from "@/components/canvas/InteractiveNetworkBackground";

export default function IntroVideoSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play();
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  return (
    <section
      id="intro-video"
      className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#07192C] text-white relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-graph-grid opacity-15 pointer-events-none" />
      <InteractiveNetworkBackground className="opacity-30" />

      <div className="max-w-6xl mx-auto relative z-10">
        <FadeUp>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left: Short Talking Intro Video Player */}
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden border-2 border-amber-400/50 bg-slate-950 shadow-2xl">
                <div className="relative aspect-video w-full bg-slate-950">
                  <video
                    ref={videoRef}
                    poster="/assets/fresh-looking-me.webp"
                    playsInline
                    preload="metadata"
                    onEnded={() => setIsPlaying(false)}
                    className="w-full h-full object-cover"
                  >
                    <source src="/assets/videos/ming-intro.mp4" type="video/mp4" />
                    <source src="/assets/videos/reel-1.mp4" type="video/mp4" />
                  </video>

                  {/* Center Play Overlay when paused */}
                  {!isPlaying && (
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label="Play Ming Star intro video"
                      className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/35 hover:bg-slate-950/25 transition-colors cursor-pointer group"
                    >
                      <span className="w-16 h-16 rounded-full bg-amber-400 text-[#0A2540] flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                        <Play className="w-7 h-7 fill-current ml-0.5" />
                      </span>
                      <span className="mt-3 px-3 py-1 rounded-full bg-[#0A2540]/90 border border-white/15 text-[11px] font-mono font-bold text-white tracking-wider">
                        WATCH 15S INTRO • MEET MING STAR
                      </span>
                    </button>
                  )}

                  {/* Bottom Controls Bar */}
                  <div className="absolute bottom-3 inset-x-3 flex items-center justify-between pointer-events-none">
                    <button
                      type="button"
                      onClick={togglePlay}
                      className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0A2540]/90 hover:bg-[#0A2540] text-white text-[11px] font-mono font-bold border border-white/15 cursor-pointer"
                    >
                      {isPlaying ? <Pause className="w-3.5 h-3.5 text-amber-400" /> : <Play className="w-3.5 h-3.5 text-amber-400" />}
                      <span>{isPlaying ? "PAUSE" : "PLAY"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={toggleMute}
                      aria-label={isMuted ? "Unmute video" : "Mute video"}
                      className="pointer-events-auto p-2 rounded-full bg-[#0A2540]/90 hover:bg-[#0A2540] text-white border border-white/15 cursor-pointer"
                    >
                      {isMuted ? <VolumeX className="w-3.5 h-3.5 text-slate-400" /> : <Volume2 className="w-3.5 h-3.5 text-emerald-400" />}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Business-Owner Trust Narrative */}
            <div className="lg:col-span-6 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-mono font-bold uppercase tracking-wider mb-3">
                <ShieldCheck className="w-3.5 h-3.5" />
                WHO YOU&apos;RE HIRING
              </div>

              <h2 className="font-display font-black text-2xl sm:text-4xl text-white tracking-tight leading-tight mb-3">
                I Don&apos;t Just Ship Code &amp; Disappear.
              </h2>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-5 font-sans">
                Hi, I&apos;m <strong className="text-amber-400">Ming Star</strong>. When you hire me, you get a dedicated freelance partner for your business—someone who builds your brand credibility, launches fast on mobile, and stays reachable after launch.
              </p>

              <div className="flex flex-wrap gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-amber-400 hover:bg-amber-300 text-[#0A2540] text-xs font-mono font-bold tracking-wider active:scale-95 transition-all"
                >
                  <span>SEE MY WORK</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 hover:bg-white/15 text-white border border-white/20 text-xs font-mono font-bold tracking-wider active:scale-95 transition-all"
                >
                  <span>BOOK A QUICK CALL</span>
                </a>
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
