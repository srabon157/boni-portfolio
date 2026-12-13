import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUp, Compass } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "../../data/portfolioData";
import { useReducedMotionPreference } from "../../hooks/useMotionPreferences";

export const Footer: React.FC = () => {
  const reduced = useReducedMotionPreference();
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(Math.max(window.scrollY / docHeight, 0), 1));
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  const radius = 19;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - scrollProgress);

  return (
    <footer className="relative mt-24 overflow-hidden border-t border-bronze/20 bg-[#181512] text-parchment">
      {/* Subtle moving ambient surface shimmer */}
      <motion.div
        aria-hidden="true"
        animate={
          reduced
            ? undefined
            : {
                backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
              }
        }
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "linear",
        }}
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 25%, rgba(180,131,86,0.18), transparent 45%), radial-gradient(circle at 80% 75%, rgba(74,94,84,0.18), transparent 48%)",
          backgroundSize: "150% 150%",
        }}
      />

      <motion.div
        initial={reduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: reduced ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto max-w-7xl px-6 py-16 lg:px-10"
      >
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Editorial Identity */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 text-bronze">
              <Compass className="h-4 w-4" />
              <span className="font-mono text-xs uppercase tracking-[0.24em]">
                Scholarly Archive
              </span>
            </div>
            <h2 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-parchment sm:text-4xl">
              {PROFILE.name}
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-parchment/70">
              {PROFILE.role} — Dedicated to thoughtful research in archaeological
              excavation, historical architecture, cultural heritage,
              environmental conservation, and maritime memory.
            </p>
          </div>

          {/* Navigation Index */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-bronze">
              Navigation
            </p>
            <div className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2.5">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="group flex items-center gap-2 text-sm text-parchment/75 transition-colors duration-200 hover:text-parchment"
                >
                  <span className="font-mono text-[10px] text-bronze/75 transition-transform duration-200 group-hover:translate-x-0.5">
                    {item.index}
                  </span>
                  <span className="relative">
                    {item.label}
                    <span className="absolute -bottom-0.5 left-0 h-[1px] w-full origin-left scale-x-0 bg-bronze transition-transform duration-300 group-hover:scale-x-100" />
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Animated Back to Top */}
          <div className="flex flex-col items-start justify-between lg:col-span-2 lg:items-end">
            <motion.button
              type="button"
              onClick={handleBackToTop}
              whileHover={reduced ? undefined : { y: -3 }}
              whileTap={reduced ? undefined : { scale: 0.96 }}
              aria-label="Scroll back to top"
              className="group inline-flex items-center gap-3 rounded-full border border-bronze/35 bg-parchment/[0.04] px-4 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-parchment transition-colors hover:border-bronze hover:bg-parchment/[0.09]"
            >
              <span>Back to top</span>
              <span className="relative flex h-11 w-11 items-center justify-center">
                <svg
                  className="absolute inset-0 h-11 w-11 -rotate-90"
                  viewBox="0 0 44 44"
                  aria-hidden="true"
                >
                  <circle
                    cx="22"
                    cy="22"
                    r={radius}
                    fill="none"
                    stroke="rgba(246,241,232,0.14)"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="22"
                    cy="22"
                    r={radius}
                    fill="none"
                    stroke="#B48356"
                    strokeWidth="1.8"
                    strokeDasharray={circumference}
                    strokeDashoffset={dashOffset}
                    strokeLinecap="round"
                  />
                </svg>
                <ArrowUp className="h-4 w-4 text-bronze transition-transform duration-300 group-hover:-translate-y-0.5" />
              </span>
            </motion.button>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-parchment/10 pt-6 text-xs text-parchment/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}. Academic &amp; Cultural
            Heritage Portfolio.
          </p>
          <p className="font-mono text-[11px] tracking-wider text-parchment/45">
            AUTHENTIC PHOTOGRAPHY PRESERVED · CONCEPTUAL 3D STUDIES
          </p>
        </div>
      </motion.div>
    </footer>
  );
};
