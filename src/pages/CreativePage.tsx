import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  Info,
} from "lucide-react";
import { CREATIVE_GALLERY, CreativeWork } from "../data/portfolioData";
import { useReducedMotionPreference } from "../hooks/useMotionPreferences";
import { PageHeader } from "../components/layout/PageHeader";
import { PageSequenceBar } from "../components/layout/PageSequenceBar";
import { TiltCard3D } from "../components/motion/TiltCard3D";
import { Reveal } from "../components/motion/Reveal";

const CATEGORIES = [
  "All",
  "Architectural Studies",
  "Heritage Illustrations",
  "Conservation Concepts",
  "Maritime Forms",
] as const;

type FilterCategory = (typeof CATEGORIES)[number];

export const CreativePage: React.FC = () => {
  const reduced = useReducedMotionPreference();
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("All");
  const [selectedWork, setSelectedWork] = useState<CreativeWork | null>(null);

  const filteredWorks = useMemo(() => {
    if (activeCategory === "All") return CREATIVE_GALLERY;
    return CREATIVE_GALLERY.filter((work) => work.category === activeCategory);
  }, [activeCategory]);

  // Keyboard navigation inside image viewing modal
  useEffect(() => {
    if (!selectedWork) return;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedWork(null);
      } else if (e.key === "ArrowRight") {
        const idx = filteredWorks.findIndex((w) => w.id === selectedWork.id);
        if (idx !== -1 && filteredWorks.length > 1) {
          setSelectedWork(filteredWorks[(idx + 1) % filteredWorks.length]);
        }
      } else if (e.key === "ArrowLeft") {
        const idx = filteredWorks.findIndex((w) => w.id === selectedWork.id);
        if (idx !== -1 && filteredWorks.length > 1) {
          setSelectedWork(
            filteredWorks[
              (idx - 1 + filteredWorks.length) % filteredWorks.length
            ]
          );
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedWork, filteredWorks]);

  const navigateModal = (dir: 1 | -1) => {
    if (!selectedWork || filteredWorks.length <= 1) return;
    const idx = filteredWorks.findIndex((w) => w.id === selectedWork.id);
    if (idx === -1) return;
    setSelectedWork(
      filteredWorks[(idx + dir + filteredWorks.length) % filteredWorks.length]
    );
  };

  return (
    <article className="pb-8">
      <PageHeader
        index="07"
        eyebrow="Creative Portfolio"
        title="Visual Studies & Heritage Plates"
        description="Editorial illustrations and spatial form studies preserving authentic image proportions—bridging architectural aesthetics and archaeological sensibility."
      />

      {/* Category Filter Bar */}
      <section className="mx-auto mt-10 max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col gap-4 border-b border-terracotta/15 pb-6 md:flex-row md:items-center md:justify-between">
            <div
              role="tablist"
              aria-label="Creative portfolio categories"
              className="flex flex-wrap gap-2"
            >
              {CATEGORIES.map((category) => {
                const isSelected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(category)}
                    className={`relative rounded-full px-4 py-2 text-xs font-medium transition-colors duration-200 ${
                      isSelected
                        ? "text-parchment"
                        : "border border-terracotta/25 bg-[#EFE8DC]/75 text-ink hover:border-terracotta/50"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="creative-filter-pill"
                        transition={
                          reduced
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 360, damping: 28 }
                        }
                        className="absolute inset-0 rounded-full bg-obsidian"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 text-xs text-muted">
              <Info className="h-3.5 w-3.5 text-terracotta" />
              <span>Original aspect ratios preserved · Click any plate to inspect</span>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Masonry-Style Editorial Grid Preserving Original Proportions */}
      <section className="mx-auto mt-10 max-w-7xl px-6 lg:px-10">
        <motion.div
          layout={!reduced}
          className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredWorks.map((work, idx) => (
              <motion.div
                key={work.id}
                layout={!reduced}
                initial={
                  reduced
                    ? { opacity: 1 }
                    : { opacity: 0, y: 20, scale: 0.97 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={
                  reduced
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.95 }
                }
                transition={{
                  duration: reduced ? 0.05 : 0.45,
                  delay: reduced ? 0 : idx * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="break-inside-avoid"
              >
                <TiltCard3D
                  maxTilt={5}
                  className="group overflow-hidden rounded-3xl border border-terracotta/25 bg-[#EFE8DC]/75 p-3.5"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedWork(work)}
                    className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
                  >
                    {/* Container explicitly preserves original aspect ratio */}
                    <div
                      style={{
                        aspectRatio: `${work.width} / ${work.height}`,
                      }}
                      className="relative w-full overflow-hidden rounded-2xl bg-[#E5DCCD]"
                    >
                      <img
                        src={work.src}
                        alt={work.title}
                        width={work.width}
                        height={work.height}
                        loading="lazy"
                        className="h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                      />
                      <div className="pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-obsidian/35 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-parchment/95 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-obsidian shadow-sm">
                          <Maximize2 className="h-3 w-3" />
                          Inspect
                        </span>
                      </div>
                    </div>

                    <div className="px-1.5 pb-1 pt-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-terracotta">
                          {work.category}
                        </span>
                        <span className="font-mono text-[10px] text-muted">
                          {work.year}
                        </span>
                      </div>
                      <h2 className="mt-1.5 font-serif text-xl font-semibold text-obsidian">
                        {work.title}
                      </h2>
                      <p className="mt-1 text-xs text-muted">{work.medium}</p>
                    </div>
                  </button>
                </TiltCard3D>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Lightbox Image Viewing Modal */}
      <AnimatePresence>
        {selectedWork && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0.05 : 0.25 }}
            onClick={() => setSelectedWork(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedWork.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/90 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              initial={
                reduced ? { opacity: 1 } : { opacity: 0, scale: 0.94, y: 12 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                reduced ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 8 }
              }
              transition={{ duration: reduced ? 0.05 : 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid max-h-[92vh] w-full max-w-5xl overflow-hidden rounded-3xl border border-bronze/25 bg-[#F6F1E8] shadow-2xl lg:grid-cols-12"
            >
              {/* Close button */}
              <button
                type="button"
                onClick={() => setSelectedWork(null)}
                aria-label="Close modal"
                className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-terracotta/25 bg-[#F6F1E8]/90 text-obsidian transition-colors hover:bg-obsidian hover:text-parchment"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Original Proportions Image Stage */}
              <div className="relative flex items-center justify-center bg-[#181512] p-6 lg:col-span-7">
                <img
                  src={selectedWork.src}
                  alt={selectedWork.title}
                  className="max-h-[62vh] w-auto max-w-full rounded-xl object-contain lg:max-h-[78vh]"
                />

                {filteredWorks.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => navigateModal(-1)}
                      aria-label="Previous plate"
                      className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-parchment/20 bg-obsidian/70 p-2.5 text-parchment transition-colors hover:bg-bronze hover:text-obsidian"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateModal(1)}
                      aria-label="Next plate"
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-parchment/20 bg-obsidian/70 p-2.5 text-parchment transition-colors hover:bg-bronze hover:text-obsidian"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Metadata & Study Notes */}
              <div className="flex flex-col justify-between overflow-y-auto p-7 lg:col-span-5 lg:p-9">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-terracotta">
                    {selectedWork.category} · {selectedWork.year}
                  </span>
                  <h3 className="mt-2 font-serif text-3xl font-semibold text-obsidian">
                    {selectedWork.title}
                  </h3>
                  <p className="mt-2 font-mono text-xs text-muted">
                    {selectedWork.medium} · {selectedWork.width}×{selectedWork.height}
                  </p>
                  <p className="mt-5 text-sm leading-relaxed text-ink">
                    {selectedWork.description}
                  </p>
                </div>

                <div className="mt-8 rounded-2xl border border-terracotta/20 bg-[#EFE8DC]/85 p-4 text-xs leading-relaxed text-muted">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-terracotta">
                    Integrity &amp; Proportions
                  </span>
                  <p className="mt-1">{selectedWork.studyNote}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <PageSequenceBar currentPath="/creative" />
    </article>
  );
};
