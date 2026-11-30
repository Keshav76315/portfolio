import React from "react";
import { Globe, ArrowDownRight, ArrowRight } from "lucide-react";
import Magnetic from "@/components/Magnetic";
import CyberneticGlobeCanvas from "@/components/CyberneticGlobeCanvas";
import { useTheme } from "@/context/ThemeContext";
// Detached full-bleed marquee safely preserved at "@/components/HeroMarqueeBackup"

export const HeroDeckScene: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section
      id="hero"
      className={`relative w-full min-h-[100svh] transition-colors duration-400 overflow-hidden flex flex-col justify-between pt-20 sm:pt-24 pb-8 sm:pb-12 ${
        isDark ? "bg-[#141416] text-[#F4F4F3]" : "bg-[#F4F4F3] text-[#1C1D20]"
      }`}
    >
      {/* Accessible H1 for SEO & screen readers (visual title revolves on the 3D planet ring) */}
      <h1 className="sr-only">
        Keshav Ghai — Software &amp; Machine Learning Engineer
      </h1>

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* 1. TOP AVAILABILITY & LOCATION BADGES                           */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-16 w-full relative z-20 flex items-center justify-between gap-2">
        
        {/* Open To Work Telemetry Badge */}
        <Magnetic strength={0.25}>
          <a
            href="#contact"
            className="flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 hover:bg-emerald-500/20 transition-all font-mono text-xs cursor-pointer shadow-md"
            title="Actively looking for work — Get in touch"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.9)] shrink-0" />
            <span className="text-emerald-500 font-bold uppercase tracking-wider text-[10px] sm:text-[11px] whitespace-nowrap">
              Open for Work
            </span>
          </a>
        </Magnetic>

        {/* Floating Magnetic Location Globe Badge (Punjab, India) */}
        <Magnetic strength={0.35}>
          <div
            className={`flex items-center gap-2 sm:gap-3 px-3 py-1.5 sm:px-5 sm:py-2.5 rounded-full shadow-xl cursor-pointer hover:bg-[#455CE9] transition-colors duration-300 ${
              isDark ? "bg-[#27272A] text-white border border-white/10" : "bg-[#1C1D20] text-white"
            }`}
          >
            <div className="flex flex-col text-[10px] sm:text-[11px] font-mono leading-tight">
              <span className="text-white/70 hidden sm:inline">Located in</span>
              <span className="font-bold text-white whitespace-nowrap">
                Punjab, <span className="sm:hidden">IN</span>
                <span className="hidden sm:inline">India</span>
              </span>
            </div>
            <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0">
              <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white animate-spin-slow" />
            </div>
          </div>
        </Magnetic>

      </div>

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* 2. HERO COMPOSITION: ENLARGED 3D PLANET + REVOLVING TEXT RING   */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <div className="relative w-full my-auto flex flex-col items-center justify-center min-h-[430px] sm:min-h-[560px] lg:min-h-[660px] py-2 sm:py-0">
        
        {/* Enlarged 3D Cybernetic Planet with 3D Revolving Orbital Text Ring */}
        <div className="relative z-10 w-[340px] sm:w-[540px] lg:w-[640px] xl:w-[700px] h-[340px] sm:h-[540px] lg:h-[640px] xl:h-[700px] flex items-center justify-center pointer-events-none">
          <CyberneticGlobeCanvas />
        </div>

        {/* Asymmetric Floating Headline Descriptor (Desktop) */}
        <div className="absolute right-6 sm:right-12 xl:right-16 bottom-8 z-20 hidden lg:flex flex-col items-start space-y-2.5 max-w-xs text-left">
          <ArrowDownRight className={`w-6 h-6 ${isDark ? "text-[#F4F4F3]" : "text-[#1C1D20]"}`} />
          <p className={`font-serif italic text-2xl leading-tight ${isDark ? "text-[#F4F4F3]" : "text-[#1C1D20]"}`}>
            Software &amp; Machine Learning Engineer
          </p>
          <span className={`font-mono text-xs uppercase tracking-widest font-semibold ${isDark ? "text-[#A1A1AA]" : "text-[#1C1D20]/70"}`}>
            BS Data Science @ IIT Madras
          </span>
          <p className={`font-mono text-[11px] leading-relaxed pt-1 border-t ${
            isDark ? "text-[#A1A1AA] border-white/10" : "text-[#1C1D20]/75 border-black/10"
          }`}>
            <span className="text-[#455CE9] font-bold">Target Roles:</span> Backend / Full-Stack &amp; Machine Learning Engineer — Open to Remote &amp; Relocation (India / Global)
          </p>
        </div>

        {/* Mobile / Tablet Descriptor */}
        <div className="lg:hidden relative z-20 px-4 text-center max-w-md space-y-1.5 mt-1">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#455CE9] font-bold block sm:hidden">
            BS Data Science @ IIT Madras
          </span>
          <p className={`font-serif italic text-xl sm:text-2xl leading-tight ${isDark ? "text-[#F4F4F3]" : "text-[#1C1D20]"}`}>
            Software &amp; Machine Learning Engineer
          </p>
          <p className={`font-mono text-[11px] leading-relaxed ${isDark ? "text-[#A1A1AA]" : "text-[#1C1D20]/75"}`}>
            <span className="text-[#455CE9] font-bold">Target Roles:</span> Backend / Full-Stack &amp; ML Engineer — Remote or Relocation
          </p>
        </div>

      </div>

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* 3. HERO FOOTER CTA & EXPLORE LINK                               */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <div
        className={`max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-16 w-full relative z-20 flex items-center justify-between gap-3 font-mono text-[11px] sm:text-xs border-t pt-4 sm:pt-6 transition-colors duration-400 ${
          isDark ? "text-[#A1A1AA] border-white/15" : "text-[#1C1D20]/80 border-[#1C1D20]/15"
        }`}
      >
        <span>
          SCROLL<span className="hidden sm:inline"> TO EXPLORE WORK</span>
        </span>

        <Magnetic strength={0.3}>
          <a
            href="#work"
            className={`inline-flex items-center gap-2 sm:gap-3 px-5 py-2.5 sm:px-7 sm:py-3.5 rounded-full shadow-xl hover:bg-[#455CE9] transition-colors duration-300 font-bold uppercase tracking-wider ${
              isDark ? "bg-[#27272A] text-white border border-white/10" : "bg-[#1C1D20] text-white"
            }`}
          >
            <span>Explore Work</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </Magnetic>
      </div>

    </section>
  );
};

export default HeroDeckScene;
