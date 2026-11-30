import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { X, Menu, FileText, Briefcase } from "lucide-react";
import Magnetic from "@/components/Magnetic";
import ThemeToggle from "@/components/ThemeToggle";
import { useTheme } from "@/context/ThemeContext";
import { sound } from "@/utils/sound";

interface HeaderNavigationProps {
  hrMode?: boolean;
  onToggleHrMode?: () => void;
  onNavigateSection?: (href: string) => void;
}

interface NavItem {
  title: string;
  href: string;
  isExternal?: boolean;
}

const navItems: NavItem[] = [
  { title: "Home", href: "#hero" },
  { title: "Work", href: "#work" },
  { title: "Capabilities", href: "#capabilities" },
  { title: "About", href: "#about" },
  { title: "Contact", href: "#contact" },
  { title: "Resume ↗", href: "/resume_f.pdf", isExternal: true },
];

function isDarkColorString(bg: string): boolean | null {
  const match = bg.match(/rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:[\s,/]+([\d.]+))?\s*\)/i);
  if (!match) return null;
  const r = Number(match[1]);
  const g = Number(match[2]);
  const b = Number(match[3]);
  const a = match[4] !== undefined ? Number(match[4]) : 1;
  if (a < 0.25) return null;
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.5;
}

export const HeaderNavigation: React.FC<HeaderNavigationProps> = ({
  hrMode = false,
  onToggleHrMode,
  onNavigateSection,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showFloatingButton, setShowFloatingButton] = useState(false);
  const [isOverDarkSurface, setIsOverDarkSurface] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const brandRef = useRef<HTMLAnchorElement>(null);
  const { scrollY } = useScroll();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const handleAnchorClick = (href: string) => {
    setIsOpen(false);
    if (hrMode && onNavigateSection) {
      onNavigateSection(href);
    }
  };

  const handleHrClick = () => {
    sound.playClick();
    setIsOpen(false);
    onToggleHrMode?.();
  };

  const updateSurfaceContrast = useCallback(() => {
    const brandEl = brandRef.current;
    if (!brandEl) return;
    const rect = brandEl.getBoundingClientRect();
    const x = Math.min(window.innerWidth - 1, Math.max(0, rect.left + rect.width / 2));
    const y = Math.min(window.innerHeight - 1, Math.max(0, rect.top + rect.height / 2));

    const stack = document.elementsFromPoint(x, y);
    for (const el of stack) {
      if (headerRef.current?.contains(el)) continue;
      if (el instanceof HTMLElement && el.dataset.scrollProgress) continue;
      const bg = window.getComputedStyle(el).backgroundColor;
      const darkCheck = isDarkColorString(bg);
      if (darkCheck !== null) {
        setIsOverDarkSurface(darkCheck);
        return;
      }
    }
    setIsOverDarkSurface(isDark);
  }, [isDark]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setShowFloatingButton(latest > 300);
    updateSurfaceContrast();
  });

  useEffect(() => {
    updateSurfaceContrast();
    let rafId = 0;
    const onScrollOrResize = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateSurfaceContrast);
    };
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [updateSurfaceContrast]);

  const useLightText = isDark || isOverDarkSurface;

  return (
    <>
      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* 1. TOP HEADER (Visible at top of page)                         */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <header
        ref={headerRef}
        className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-12 py-5 sm:py-8 flex items-center justify-between pointer-events-none transition-colors duration-400"
      >
        
        {/* Brand Logo / Copyright (Dynamically adapts to surface luminance) */}
        <div className="pointer-events-auto">
          <Magnetic strength={0.2}>
            <a
              ref={brandRef}
              href="#hero"
              onClick={(e) => {
                if (hrMode && onNavigateSection) {
                  e.preventDefault();
                  handleAnchorClick("#hero");
                }
              }}
              className={`flex items-center gap-2 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-widest transition-colors duration-300 ${
                useLightText ? "text-[#F4F4F3] hover:opacity-70" : "text-[#1C1D20] hover:opacity-70"
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#455CE9] animate-pulse shrink-0" />
              <span>
                © <span className="hidden sm:inline">Code by </span>Keshav Ghai
              </span>
            </a>
          </Magnetic>
        </div>

        {/* Mobile Top Actions (Visible at top of page on < md) */}
        <div
          aria-hidden={showFloatingButton || isOpen}
          className={`pointer-events-auto flex md:hidden items-center gap-1.5 transition-opacity duration-300 ${
            showFloatingButton || isOpen
              ? "opacity-0 pointer-events-none invisible"
              : "opacity-100 visible"
          }`}
        >
          {onToggleHrMode && (
            <button
              type="button"
              onClick={handleHrClick}
              className={`px-2.5 py-1.5 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 transition-all duration-300 border cursor-pointer ${
                hrMode
                  ? "bg-emerald-500 text-[#0D0D0E] border-emerald-400"
                  : isDark
                  ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/35"
                  : "bg-emerald-500/15 text-emerald-700 border-emerald-600/30"
              }`}
              title={hrMode ? "Switch to Full Portfolio" : "25s Recruiter Brief"}
            >
              <Briefcase className="w-3 h-3" />
              <span>{hrMode ? "Full" : "HR"}</span>
            </button>
          )}
          <ThemeToggle variant="compact" />
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className={`w-9 h-9 rounded-full flex items-center justify-center shadow-lg border cursor-pointer transition-colors ${
              isDark ? "bg-[#27272A] text-white border-white/15" : "bg-[#1C1D20] text-white border-black/10"
            }`}
            aria-label="Open Navigation Drawer"
          >
            <Menu className="w-4 h-4" />
          </button>
        </div>

        {/* Top Header Navigation Links (Fades out when floating button pops in) */}
        <nav
          aria-hidden={showFloatingButton}
          className={`pointer-events-auto hidden md:flex items-center gap-5 font-mono text-xs font-semibold uppercase tracking-wider transition-opacity duration-300 ${
            showFloatingButton
              ? "opacity-0 pointer-events-none invisible"
              : "opacity-100 visible"
          } ${isDark ? "text-[#F4F4F3]" : "text-[#1C1D20]"}`}
        >
          <Magnetic strength={0.25}>
            <a
              href="#work"
              onClick={(e) => {
                if (hrMode && onNavigateSection) {
                  e.preventDefault();
                  handleAnchorClick("#work");
                }
              }}
              className="hover:text-[#455CE9] transition-colors py-2 px-1"
            >
              Work
            </a>
          </Magnetic>
          <Magnetic strength={0.25}>
            <a
              href="#about"
              onClick={(e) => {
                if (hrMode && onNavigateSection) {
                  e.preventDefault();
                  handleAnchorClick("#about");
                }
              }}
              className="hover:text-[#455CE9] transition-colors py-2 px-1"
            >
              About
            </a>
          </Magnetic>
          <Magnetic strength={0.25}>
            <a
              href="#contact"
              onClick={(e) => {
                if (hrMode && onNavigateSection) {
                  e.preventDefault();
                  handleAnchorClick("#contact");
                }
              }}
              className="hover:text-[#455CE9] transition-colors py-2 px-1"
            >
              Contact
            </a>
          </Magnetic>

          {/* HR Mode Toggle Pill */}
          {onToggleHrMode && (
            <Magnetic strength={0.3}>
              <button
                type="button"
                onClick={handleHrClick}
                className={`px-3.5 py-2 rounded-full transition-all duration-300 inline-flex items-center gap-1.5 font-bold border cursor-pointer shadow-sm ${
                  hrMode
                    ? "bg-emerald-500 text-[#0D0D0E] border-emerald-400 hover:bg-emerald-400"
                    : isDark
                    ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/35 hover:bg-emerald-500 hover:text-[#0D0D0E]"
                    : "bg-emerald-500/15 text-emerald-800 border-emerald-600/30 hover:bg-emerald-600 hover:text-white"
                }`}
                title={hrMode ? "Return to Full Portfolio" : "Switch to 25-Second HR Brief"}
              >
                <Briefcase className="w-3.5 h-3.5" />
                <span>{hrMode ? "Full View" : "HR Mode"}</span>
              </button>
            </Magnetic>
          )}
          
          {/* Prominent Resume Button */}
          <Magnetic strength={0.35}>
            <a
              href="/resume_f.pdf"
              target="_blank"
              rel="noreferrer"
              className={`px-4 py-2 rounded-full transition-colors duration-300 inline-flex items-center gap-1.5 font-bold shadow-lg ${
                isDark ? "bg-[#27272A] text-white hover:bg-[#455CE9] border border-white/10" : "bg-[#1C1D20] text-white hover:bg-[#455CE9]"
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume ↗</span>
            </a>
          </Magnetic>

          {/* Dennis Snellenberg Magnetic Theme Toggle */}
          <ThemeToggle variant="pill" />
        </nav>

      </header>

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* 2. FLOATING MENU TRIGGER BUTTON (Scales in when scrolling down) */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {(showFloatingButton || isOpen) && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="fixed top-4 right-4 sm:top-8 sm:right-10 z-[70] pointer-events-auto flex items-center gap-2 sm:gap-3"
          >
            {/* Quick Floating HR Mode Pill */}
            {!isOpen && onToggleHrMode && (
              <Magnetic strength={0.3}>
                <button
                  type="button"
                  onClick={handleHrClick}
                  className={`px-3 sm:px-4 py-2 sm:py-2.5 rounded-full font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider shadow-xl transition-colors border inline-flex items-center gap-1.5 cursor-pointer ${
                    hrMode
                      ? "bg-emerald-500 text-[#0D0D0E] border-emerald-400"
                      : isDark
                      ? "bg-[#27272A] text-emerald-400 hover:bg-emerald-500 hover:text-[#0D0D0E] border-emerald-500/35"
                      : "bg-[#1C1D20] text-emerald-400 hover:bg-emerald-600 hover:text-white border-white/10"
                  }`}
                  title={hrMode ? "Return to Full Portfolio" : "Switch to 25s HR Brief"}
                >
                  <Briefcase className="w-3.5 h-3.5" />
                  <span>{hrMode ? "Full" : "HR Mode"}</span>
                </button>
              </Magnetic>
            )}

            {/* Quick Floating Theme Toggle */}
            {!isOpen && <ThemeToggle variant="circle" className="!w-10 !h-10 sm:!w-12 sm:!h-12" />}

            {/* Quick Floating Resume Pill */}
            {!isOpen && (
              <Magnetic strength={0.3}>
                <a
                  href="/resume_f.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className={`px-4 py-2.5 rounded-full font-mono text-xs font-bold uppercase tracking-wider shadow-xl transition-colors border hidden sm:inline-flex items-center gap-1.5 ${
                    isDark ? "bg-[#27272A] text-white hover:bg-[#455CE9] border-white/15" : "bg-[#1C1D20] text-white hover:bg-[#455CE9] border-white/10"
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Resume ↗</span>
                </a>
              </Magnetic>
            )}

            <Magnetic strength={0.4}>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className={`w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300 border group cursor-pointer ${
                  isDark ? "bg-[#27272A] text-white border-white/15" : "bg-[#1C1D20] text-white border-white/10"
                }`}
                aria-label="Toggle Navigation Drawer"
              >
                {isOpen ? (
                  <X className="w-5 h-5 sm:w-6 sm:h-6 text-white group-hover:rotate-90 transition-transform duration-300" />
                ) : (
                  <Menu className="w-5 h-5 sm:w-6 sm:h-6 text-white group-hover:scale-110 transition-transform duration-300" />
                )}
              </button>
            </Magnetic>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* 3. SLIDE-IN CURVED NAVIGATION DRAWER (Dennis Snellenberg Style)*/}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <AnimatePresence mode="wait">
        {isOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: "0%" }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className={`fixed inset-y-0 right-0 w-full sm:w-[480px] z-[65] flex flex-col justify-between p-6 sm:p-14 shadow-[-20px_0_60px_rgba(0,0,0,0.5)] transition-colors duration-400 overflow-y-auto ${
              isDark ? "bg-[#0D0D0E] text-[#F4F4F3]" : "bg-[#1C1D20] text-[#F4F4F3]"
            }`}
          >
            <div className="space-y-8 sm:space-y-12 my-auto pt-14 sm:pt-12">
              <div className="border-b border-[#383735] pb-4 font-mono text-[11px] text-[#888680] uppercase tracking-widest flex items-center justify-between gap-2">
                <span>NAVIGATION // KESHAV GHAI</span>
                <div className="flex items-center gap-2">
                  {onToggleHrMode && (
                    <button
                      type="button"
                      onClick={handleHrClick}
                      className={`px-2.5 py-1.5 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 border cursor-pointer ${
                        hrMode
                          ? "bg-emerald-500 text-[#0D0D0E] border-emerald-400"
                          : "bg-emerald-500/15 text-emerald-400 border-emerald-500/35"
                      }`}
                    >
                      <Briefcase className="w-3 h-3" />
                      <span>{hrMode ? "Full View" : "HR Mode"}</span>
                    </button>
                  )}
                  <ThemeToggle variant="compact" />
                </div>
              </div>

              <div className="space-y-4 sm:space-y-6">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ x: 80, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.1 + index * 0.08, duration: 0.5 }}
                  >
                    <Magnetic strength={0.25}>
                      <a
                        href={item.href}
                        target={item.isExternal ? "_blank" : "_self"}
                        rel={item.isExternal ? "noreferrer" : undefined}
                        onClick={(e) => {
                          if (!item.isExternal && hrMode && onNavigateSection) {
                            e.preventDefault();
                            handleAnchorClick(item.href);
                          } else {
                            setIsOpen(false);
                          }
                        }}
                        className="group flex items-center gap-3 sm:gap-4 font-sans font-bold text-3xl sm:text-5xl uppercase tracking-tight text-[#F4F4F3] hover:text-[#455CE9] transition-colors duration-300"
                      >
                        <span className="w-2.5 h-2.5 rounded-full bg-[#455CE9] opacity-0 group-hover:opacity-100 transition-opacity" />
                        <span>{item.title}</span>
                      </a>
                    </Magnetic>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="space-y-4 border-t border-[#383735] pt-6 font-mono text-xs text-[#AAA8A1]">
              <span className="text-[#888680] uppercase tracking-wider block font-bold text-[10px]">
                // DIRECT COMMUNICATIONS &amp; RESUME
              </span>
              <div className="flex flex-wrap gap-4 items-center">
                <a href="/resume_f.pdf" target="_blank" rel="noreferrer" className="text-[#455CE9] hover:underline font-bold flex items-center gap-1">
                  <FileText className="w-3.5 h-3.5" />
                  <span>Download Resume (PDF) ↗</span>
                </a>
                <a href="mailto:ghaikeshav55@gmail.com" className="hover:text-white transition-colors">
                  ghaikeshav55@gmail.com
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default HeaderNavigation;
