import React, { Suspense, lazy, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Compass,
  Eye,
  Info,
  Layers,
  Landmark,
  Sparkles,
  Leaf,
  Anchor,
} from "lucide-react";
import {
  HERITAGE_3D_THEMES,
  HeritageSceneMode,
  RESEARCH_PROJECTS,
} from "../data/portfolioData";
import { hasWebGLSupport } from "../utils/webgl";
import { useReducedMotionPreference } from "../hooks/useMotionPreferences";
import { PageHeader } from "../components/layout/PageHeader";
import { PageSequenceBar } from "../components/layout/PageSequenceBar";
import { WebGLErrorBoundary } from "../components/common/WebGLErrorBoundary";
import { FallbackBackdrop } from "../components/three/FallbackBackdrop";
import { TiltCard3D } from "../components/motion/TiltCard3D";
import { Reveal, StaggerGrid, StaggerItem } from "../components/motion/Reveal";

const HeritageScene3D = lazy(() => import("../components/three/HeritageScene3D"));

const MODE_ICON: Record<HeritageSceneMode, React.FC<{ className?: string }>> = {
  excavation: Layers,
  architecture: Landmark,
  heritage: Sparkles,
  conservation: Leaf,
  maritime: Anchor,
};

export const ResearchPage: React.FC = () => {
  const reduced = useReducedMotionPreference();
  const [activeMode, setActiveMode] = useState<HeritageSceneMode>("excavation");
  const [webglReady, setWebglReady] = useState(false);
  const stageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setWebglReady(hasWebGLSupport());
  }, []);

  const currentTheme =
    HERITAGE_3D_THEMES.find((t) => t.mode === activeMode) ||
    HERITAGE_3D_THEMES[0];

  const handleSelectTheme = (mode: HeritageSceneMode, scrollToStage = false) => {
    setActiveMode(mode);
    if (scrollToStage && stageRef.current) {
      stageRef.current.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "center",
      });
    }
  };

  return (
    <article className="pb-8">
      <PageHeader
        index="04"
        eyebrow="Research & Heritage Visuals"
        title="Research Themes & Conceptual Studies"
        description="Methodological inquiry across archaeological excavation, historical architecture, cultural heritage custody, ecological conservation, and maritime memory."
      />

      {/* Interactive 3D Heritage Storytelling Stage */}
      <section ref={stageRef} className="mx-auto mt-12 max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="overflow-hidden rounded-[2rem] border border-bronze/25 bg-[#191613] text-parchment shadow-editorial">
            <div className="grid lg:grid-cols-12">
              {/* Interactive Theme Selector Sidebar */}
              <div className="border-b border-parchment/10 p-7 lg:col-span-5 lg:border-b-0 lg:border-r lg:p-9">
                <div className="flex items-center gap-2.5 text-bronze">
                  <Compass className="h-4 w-4" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em]">
                    3D Heritage Storytelling
                  </span>
                </div>
                <h2 className="mt-3 font-serif text-3xl font-semibold text-parchment">
                  Sculptural Domain Explorer
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-parchment/70">
                  Select a research lens below to inspect an abstract sculptural
                  form inspired by the geometry of each heritage discipline.
                </p>

                <div className="mt-6 space-y-2.5">
                  {HERITAGE_3D_THEMES.map((theme) => {
                    const Icon = MODE_ICON[theme.mode];
                    const selected = theme.mode === activeMode;
                    return (
                      <button
                        key={theme.mode}
                        type="button"
                        onClick={() => handleSelectTheme(theme.mode)}
                        className={`flex w-full items-center gap-3.5 rounded-2xl border px-4 py-3 text-left transition-all duration-200 ${
                          selected
                            ? "border-bronze bg-parchment/10 text-parchment"
                            : "border-parchment/10 bg-parchment/[0.02] text-parchment/70 hover:border-bronze/40 hover:bg-parchment/[0.06]"
                        }`}
                      >
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                            selected
                              ? "bg-bronze text-obsidian"
                              : "bg-parchment/10 text-bronze"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <div>
                          <span className="block font-serif text-lg font-medium">
                            {theme.label}
                          </span>
                          <span className="block font-mono text-[10px] uppercase tracking-wider text-parchment/55">
                            {theme.subtitle}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Honest Distinction Notice */}
                <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-parchment/15 bg-parchment/[0.04] p-3.5 text-xs leading-relaxed text-parchment/70">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-bronze" />
                  <span>
                    Abstract 3D forms serve purely as artistic and thematic visual
                    metaphors—not as representations of real archaeological
                    discoveries or site excavation records.
                  </span>
                </div>
              </div>

              {/* Live 3D Viewport */}
              <div className="relative flex min-h-[380px] flex-col justify-between bg-[radial-gradient(circle_at_50%_42%,rgba(180,131,86,0.18),rgba(20,18,16,0.95))] p-6 lg:col-span-7 lg:min-h-[500px]">
                <div className="flex items-center justify-between text-xs text-parchment/60">
                  <span className="font-mono uppercase tracking-[0.2em] text-bronze">
                    Interactive 3D Study · Drag to Rotate
                  </span>
                  <span className="rounded-full border border-parchment/15 px-3 py-1 font-mono text-[10px]">
                    {currentTheme.subtitle}
                  </span>
                </div>

                <div className="relative my-2 h-[300px] w-full sm:h-[360px]">
                  {webglReady ? (
                    <WebGLErrorBoundary
                      fallback={<FallbackBackdrop variant="heritage" />}
                    >
                      <Suspense fallback={<FallbackBackdrop variant="heritage" />}>
                        <HeritageScene3D
                          mode={activeMode}
                          reducedMotion={reduced}
                        />
                      </Suspense>
                    </WebGLErrorBoundary>
                  ) : (
                    <FallbackBackdrop variant="heritage" />
                  )}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentTheme.mode}
                    initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
                    transition={{ duration: reduced ? 0 : 0.25 }}
                    className="rounded-2xl border border-parchment/10 bg-[#14110F]/80 px-5 py-3.5 backdrop-blur-sm"
                  >
                    <p className="font-serif text-lg font-medium text-parchment">
                      {currentTheme.label}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-parchment/70">
                      {currentTheme.caption}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Research Project Cards */}
      <section className="mx-auto mt-20 max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="border-b border-terracotta/15 pb-5">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-terracotta">
              Thematic Dossiers
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-obsidian sm:text-4xl">
              Research Inquiries &amp; Methodology
            </h2>
          </div>
        </Reveal>

        <StaggerGrid className="mt-8 grid gap-6 md:grid-cols-2">
          {RESEARCH_PROJECTS.map((project) => {
            const Icon = MODE_ICON[project.mode];
            const isActive = activeMode === project.mode;
            return (
              <StaggerItem key={project.id}>
                <TiltCard3D
                  className={`h-full rounded-3xl border p-7 transition-colors ${
                    isActive
                      ? "border-terracotta bg-[#EFE8DC]"
                      : "border-terracotta/20 bg-[#F6F1E8]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-terracotta/25 bg-[#F6F1E8] text-terracotta">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-terracotta">
                          {project.code} · {project.scope}
                        </span>
                        <p className="text-xs font-medium text-muted">
                          {project.pillar}
                        </p>
                      </div>
                    </div>
                  </div>

                  <h3 className="mt-5 font-serif text-2xl font-semibold leading-snug text-obsidian">
                    {project.title}
                  </h3>

                  <p className="mt-2 font-mono text-[11px] text-terracotta">
                    Methodology: {project.methodology}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {project.summary}
                  </p>

                  <div className="mt-5 border-t border-terracotta/15 pt-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                      Study Outputs
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {project.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-xs text-ink"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-terracotta" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectTheme(project.mode, true)}
                    className="mt-6 inline-flex items-center gap-2 rounded-full border border-terracotta/30 bg-[#EFE8DC] px-4 py-2 text-xs font-medium text-obsidian transition-colors hover:border-terracotta hover:bg-obsidian hover:text-parchment"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>Preview 3D Concept Model</span>
                  </button>
                </TiltCard3D>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </section>

      <PageSequenceBar currentPath="/research" />
    </article>
  );
};
