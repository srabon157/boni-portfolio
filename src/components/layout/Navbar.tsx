import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "../../data/portfolioData";
import { useReducedMotionPreference } from "../../hooks/useMotionPreferences";

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const reduced = useReducedMotionPreference();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "border-b border-[#9B6B43]/15 bg-[#F6F1E8]/90 backdrop-blur-md shadow-[0_6px_28px_-14px_rgba(26,23,20,0.12)]"
            : "border-b border-transparent bg-[#F6F1E8]/70 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
          {/* Editorial Brand Wordmark */}
          <Link
            to="/"
            className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/50 rounded-lg py-1"
          >
            <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-terracotta/35 bg-[#EFE8DC] font-serif text-sm font-semibold tracking-wider text-obsidian transition-transform duration-300 group-hover:scale-105">
              {PROFILE.monogram}
            </span>
            <div className="leading-tight">
              <span className="block font-serif text-xl font-semibold tracking-tight text-obsidian">
                {PROFILE.name}
              </span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                Archaeology &amp; Heritage
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className="group relative px-3.5 py-2 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/50 rounded-md"
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={
                        reduced
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 360, damping: 30 }
                      }
                      className="absolute inset-0 rounded-full bg-[#EAE1D2]/90"
                    />
                  )}

                  <span
                    className={`relative z-10 flex items-center gap-1.5 transition-colors duration-200 ${
                      isActive
                        ? "text-obsidian font-semibold"
                        : "text-muted group-hover:text-obsidian"
                    }`}
                  >
                    <span className="font-mono text-[10px] text-terracotta/75">
                      {item.index}
                    </span>
                    <span>{item.label}</span>
                  </span>

                  {/* Active underline */}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={
                        reduced
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 32 }
                      }
                      className="absolute bottom-0.5 left-3.5 right-3.5 h-[2px] rounded-full bg-terracotta"
                    />
                  ) : (
                    <span className="absolute bottom-0.5 left-3.5 right-3.5 h-[1.5px] origin-left scale-x-0 rounded-full bg-terracotta/50 transition-transform duration-300 group-hover:scale-x-100" />
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-terracotta/25 bg-[#EFE8DC]/85 text-obsidian transition-colors hover:bg-[#E7DDD0] focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/50 lg:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -60, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 60, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="h-5 w-5" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ rotate: 60, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -60, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu className="h-5 w-5" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0.05 : 0.25 }}
            className="fixed inset-0 z-50 flex flex-col bg-[#F6F1E8] text-obsidian lg:hidden"
          >
            <div className="flex h-20 items-center justify-between border-b border-terracotta/20 bg-[#EFE8DC] px-6">
              <div>
                <p className="font-serif text-xl font-semibold text-obsidian">
                  {PROFILE.name}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-terracotta">
                  Portfolio Index
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-terracotta/30 bg-[#F6F1E8] text-obsidian transition-colors hover:bg-[#E7DDD0]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav
              aria-label="Mobile navigation"
              className="flex-1 overflow-y-auto px-6 py-8"
            >
              <ul className="space-y-2.5">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <motion.li
                      key={item.path}
                      initial={reduced ? { opacity: 1 } : { opacity: 0, x: -18 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={reduced ? { opacity: 0 } : { opacity: 0, x: 12 }}
                      transition={{
                        duration: reduced ? 0 : 0.35,
                        delay: reduced ? 0 : idx * 0.04,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <Link
                        to={item.path}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center justify-between rounded-2xl border px-5 py-4 transition-all ${
                          isActive
                            ? "border-terracotta bg-[#EAE1D2] text-obsidian shadow-sm"
                            : "border-terracotta/20 bg-[#EFE8DC]/75 text-obsidian hover:border-terracotta/50 hover:bg-[#EAE1D2]"
                        }`}
                      >
                        <div className="flex items-baseline gap-4">
                          <span className="font-mono text-xs font-medium text-terracotta">
                            {item.index}
                          </span>
                          <div>
                            <span className="block font-serif text-2xl font-semibold text-obsidian">
                              {item.label}
                            </span>
                            <span className="block text-xs text-ink">
                              {item.subtitle}
                            </span>
                          </div>
                        </div>
                        <ArrowUpRight className="h-4 w-4 text-terracotta" />
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <div className="border-t border-terracotta/20 bg-[#EFE8DC] px-6 py-5 text-xs font-medium text-ink">
              Archaeology &amp; Cultural Heritage Portfolio
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
