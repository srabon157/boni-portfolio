import React, { Suspense, lazy, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  Compass,
  Landmark,
  Layers,
  Leaf,
  Anchor,
  Sparkles,
} from "lucide-react";
import { PROFILE, NAV_ITEMS } from "../data/portfolioData";
import { hasWebGLSupport } from "../utils/webgl";
import {
  useIsCoarsePointer,
  useReducedMotionPreference,
} from "../hooks/useMotionPreferences";
import { WebGLErrorBoundary } from "../components/common/WebGLErrorBoundary";
import { FallbackBackdrop } from "../components/three/FallbackBackdrop";
import { TiltCard3D } from "../components/motion/TiltCard3D";
import { Reveal, StaggerGrid, StaggerItem } from "../components/motion/Reveal";

const HeroScene3D = lazy(() => import("../components/three/HeroScene3D"));

const PILLARS = [
  {
    icon: Layers,
    title: "Archaeological Excavation",
    note: "Stratigraphic horizons & non-invasive landscape analysis.",
    to: "/research",
  },
  {
    icon: Landmark,
    title: "Historical Architecture",
    note: "Terracotta craftsmanship, vaults, and structural resilience.",
    to: "/research",
  },
  {
    icon: Sparkles,
    title: "Cultural Heritage",
    note: "Material memory, museum curation & community custody.",
    to: "/about",
  },
  {
    icon: Leaf,
    title: "Environmental Conservation",
    note: "Climate-adaptive buffers protecting historic precincts.",
    to: "/research",
  },
  {
    icon: Anchor,
    title: "Maritime Archaeology",
    note: "Riverine corridors & coastal heritage exchange.",
    to: "/research",
  },
];

export const HomePage: React.FC = () => {
  const reduced = useReducedMotionPreference();
  const isCoarse = useIsCoarsePointer();
  const [webglReady, setWebglReady] = useState(false);
  const heroSectionRef = useRef<HTMLElement>(null);

  // Subtle mouse-responsive parallax for the hero portrait frame
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 20 });
  const frameX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const frameY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);
  const badgeX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const badgeY = useTransform(smoothY, [-0.5, 0.5], [10, -10]);

  useEffect(() => {
    setWebglReady(hasWebGLSupport());
  }, []);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduced || isCoarse || !heroSectionRef.current) return;
    const rect = heroSectionRef.current.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const nameParts = PROFILE.name.split(" ");

  return (
    <div>
      {/* Hero Section with lazy-loaded Three.js 3D background */}
      <section
        ref={heroSectionRef}
        onMouseMove={handleHeroMouseMove}
        className="relative min-h-[calc(100vh-5rem)] overflow-hidden border-b border-terracotta/15"
      >
        {/* 3D Background Canvas / Graceful Fallback */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-85"
        >
          {webglReady ? (
            <WebGLErrorBoundary fallback={<FallbackBackdrop variant="hero" />}>
              <Suspense fallback={<FallbackBackdrop variant="hero" />}>
                <HeroScene3D reducedMotion={reduced} />
              </Suspense>
            </WebGLErrorBoundary>
          ) : (
            <FallbackBackdrop variant="hero" />
          )}
        </div>

        {/* Soft gradient veil preserving contrast and readability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#F6F1E8]/95 via-[#F6F1E8]/80 to-[#F6F1E8]/30 lg:via-[#F6F1E8]/75"
        />

        <div className="relative z-10 mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl items-center gap-10 px-4 py-10 sm:gap-12 sm:px-6 sm:py-12 lg:grid-cols-12 lg:px-10 lg:py-16">
          {/* Left: Editorial Typography & CTAs */}
          <div className="lg:col-span-7">
            <motion.div
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduced ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-terracotta/25 bg-[#EFE8DC]/90 px-4 py-1.5 backdrop-blur-sm"
            >
              <Compass className="h-3.5 w-3.5 text-terracotta" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink">
                {PROFILE.role}
              </span>
            </motion.div>

            {/* Staggered Name Entrance */}
            <h1 className="text-depth-editorial mt-7 font-serif text-4xl font-semibold leading-[1.06] tracking-tight text-obsidian sm:text-6xl sm:leading-[1.02] lg:text-[4.6rem]">
              {nameParts.map((word, idx) => (
                <span key={word} className="mr-3 inline-block overflow-hidden align-bottom">
                  <motion.span
                    className="inline-block"
                    initial={
                      reduced
                        ? { opacity: 1 }
                        : { opacity: 0, y: "105%", rotateX: 22 }
                    }
                    animate={{ opacity: 1, y: "0%", rotateX: 0 }}
                    transition={{
                      duration: reduced ? 0 : 0.72,
                      delay: reduced ? 0 : 0.12 + idx * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* Smooth Text Reveal */}
            <motion.p
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduced ? 0 : 0.65,
                delay: reduced ? 0 : 0.42,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 max-w-2xl font-serif text-xl italic leading-relaxed text-ink/90 sm:text-2xl"
            >
              “{PROFILE.tagline}”
            </motion.p>

            <motion.p
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduced ? 0 : 0.65,
                delay: reduced ? 0 : 0.54,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-4 max-w-xl text-base leading-relaxed text-muted"
            >
              {PROFILE.heroSummary}
            </motion.p>

            {/* Animated CTA Buttons */}
            <motion.div
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduced ? 0 : 0.65,
                delay: reduced ? 0 : 0.66,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <motion.div
                whileHover={reduced ? undefined : { y: -2 }}
                whileTap={reduced ? undefined : { scale: 0.98 }}
              >
                <Link
                  to="/research"
                  className="group inline-flex items-center gap-3 rounded-full bg-obsidian px-7 py-3.5 text-sm font-medium text-parchment shadow-editorial transition-colors duration-300 hover:bg-[#2F2924]"
                >
                  <span>Explore Research</span>
                  <ArrowRight className="h-4 w-4 text-bronze transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </motion.div>

              <motion.div
                whileHover={reduced ? undefined : { y: -2 }}
                whileTap={reduced ? undefined : { scale: 0.98 }}
              >
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-full border border-terracotta/35 bg-[#EFE8DC]/85 px-6 py-3.5 text-sm font-medium text-obsidian backdrop-blur-sm transition-colors duration-300 hover:border-terracotta hover:bg-[#E7DDD0]"
                >
                  <span>About &amp; Biography</span>
                </Link>
              </motion.div>

              <motion.div
                whileHover={reduced ? undefined : { y: -2 }}
                whileTap={reduced ? undefined : { scale: 0.98 }}
              >
                <Link
                  to="/creative"
                  className="inline-flex items-center gap-2 px-3 py-3 text-sm font-medium text-terracotta underline-offset-4 transition-colors hover:text-obsidian hover:underline"
                >
                  <span>Creative Studies</span>
                </Link>
              </motion.div>
            </motion.div>
          </div>

          {/* Right: Authentic Studio Portrait Reveal with Parallax Depth */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              style={
                reduced || isCoarse ? undefined : { x: frameX, y: frameY }
              }
              className="relative w-full max-w-[390px]"
            >
              {/* Soft architectural glow behind frame */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[2.25rem] bg-gradient-to-br from-bronze/25 via-transparent to-sage/20 blur-xl"
              />

              {/* Outer fine architectural border */}
              <motion.div
                initial={
                  reduced
                    ? { opacity: 1 }
                    : { opacity: 0, scale: 0.95, y: 24 }
                }
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{
                  duration: reduced ? 0 : 0.85,
                  delay: reduced ? 0 : 0.28,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative rounded-[2rem] border border-terracotta/30 bg-[#EFE8DC] p-3 shadow-editorial"
              >
                {/* Portrait Reveal Container preserving authentic studio photo */}
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[1.5rem] bg-[#E5DDD0]">
                  <motion.img
                    src={PROFILE.homePhoto}
                    alt={PROFILE.homePhotoAlt}
                    initial={
                      reduced
                        ? { opacity: 1 }
                        : { scale: 1.06, opacity: 0.85 }
                    }
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{
                      duration: reduced ? 0 : 1.05,
                      delay: reduced ? 0 : 0.32,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="h-full w-full object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-obsidian/10 rounded-[1.5rem]"
                  />
                </div>

                <div className="mt-3 flex items-center justify-between px-2 pb-1">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                    Portrait · {PROFILE.monogram}
                  </span>
                  <span className="font-serif text-sm italic text-terracotta">
                    Heritage &amp; Inquiry
                  </span>
                </div>
              </motion.div>

              {/* Floating parallax archival index tag */}
              <motion.div
                style={
                  reduced || isCoarse ? undefined : { x: badgeX, y: badgeY }
                }
                initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reduced ? 0 : 0.7,
                  delay: reduced ? 0 : 0.58,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:-left-6 rounded-2xl border border-terracotta/25 bg-[#F6F1E8]/95 px-4 py-3 shadow-card backdrop-blur-md"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-terracotta">
                  Academic Focus
                </p>
                <p className="mt-0.5 font-serif text-base font-semibold text-obsidian">
                  Archaeology &amp; Cultural Heritage
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Five Interdisciplinary Heritage Pillars */}
      <section className="mx-auto max-w-7xl px-6 pt-20 lg:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 border-b border-terracotta/15 pb-6 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-terracotta">
                Interdisciplinary Lenses
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-obsidian sm:text-4xl">
                Domains of Inquiry &amp; Stewardship
              </h2>
            </div>
            <Link
              to="/research"
              className="inline-flex items-center gap-2 text-sm font-medium text-terracotta transition-colors hover:text-obsidian"
            >
              <span>Inspect 3D Heritage Models</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <StaggerGrid className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <StaggerItem key={pillar.title}>
                <Link to={pillar.to} className="block h-full">
                  <TiltCard3D className="h-full rounded-2xl border border-terracotta/20 bg-[#EFE8DC]/75 p-5 hover:border-terracotta/45">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-terracotta/25 bg-[#F6F1E8] text-terracotta">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-serif text-xl font-semibold text-obsidian">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted">
                      {pillar.note}
                    </p>
                  </TiltCard3D>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </section>

      {/* Dedicated Pages Index */}
      <section className="mx-auto max-w-7xl px-6 pt-20 lg:px-10">
        <Reveal>
          <div className="mb-8 flex items-end justify-between">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-terracotta">
                Portfolio Directory
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-obsidian sm:text-4xl">
                Explore Every Chapter
              </h2>
            </div>
          </div>
        </Reveal>

        <StaggerGrid className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {NAV_ITEMS.filter((item) => item.path !== "/").map((item) => (
            <StaggerItem key={item.path}>
              <Link to={item.path} className="block h-full">
                <TiltCard3D className="group h-full rounded-2xl border border-terracotta/20 bg-[#F6F1E8] p-6 transition-colors hover:border-terracotta/45 hover:bg-[#EFE8DC]/60">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-terracotta">
                      {item.index}
                    </span>
                    <ArrowRight className="h-4 w-4 text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-terracotta" />
                  </div>
                  <h3 className="mt-4 font-serif text-2xl font-semibold text-obsidian">
                    {item.label}
                  </h3>
                  <p className="mt-1 text-xs text-muted">{item.subtitle}</p>
                </TiltCard3D>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>
    </div>
  );
};
