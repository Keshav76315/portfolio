import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useTheme } from "@/context/ThemeContext";

/**
 * Preserved backup of the original full-bleed continuous scrolling hero marquee.
 * Detached from HeroDeckScene.tsx while experimenting with the 3D orbital text ring.
 * Re-attach inside HeroDeckScene's hero composition container if needed.
 */
export const HeroMarqueeBackup: React.FC = () => {
  const { scrollY } = useScroll();
  const marqueeX = useTransform(scrollY, [0, 1000], [0, -400]);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className="hidden sm:flex absolute inset-0 items-center justify-center select-none pointer-events-none z-0 overflow-hidden">
      <motion.div style={{ x: marqueeX }} className="w-full overflow-hidden">
        <div className="flex w-max animate-marquee-infinite">
          <h1
            className={`font-sans font-extrabold text-[14vw] uppercase tracking-tighter leading-none whitespace-nowrap transition-colors duration-400 ${
              isDark ? "text-[#F4F4F3]/90" : "text-[#1C1D20]/90"
            }`}
          >
            Keshav Ghai — Software &amp; Machine Learning Engineer —&nbsp;
          </h1>
          <h1
            className={`font-sans font-extrabold text-[14vw] uppercase tracking-tighter leading-none whitespace-nowrap transition-colors duration-400 ${
              isDark ? "text-[#F4F4F3]/90" : "text-[#1C1D20]/90"
            }`}
          >
            Keshav Ghai — Software &amp; Machine Learning Engineer —&nbsp;
          </h1>
        </div>
      </motion.div>
    </div>
  );
};

export default HeroMarqueeBackup;
