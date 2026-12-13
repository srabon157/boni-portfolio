import React from "react";
import { Award, BookmarkCheck, Sparkles } from "lucide-react";
import { ACHIEVEMENTS_ITEMS } from "../data/portfolioData";
import { PageHeader } from "../components/layout/PageHeader";
import { PageSequenceBar } from "../components/layout/PageSequenceBar";
import { TiltCard3D } from "../components/motion/TiltCard3D";
import { Reveal, StaggerGrid, StaggerItem } from "../components/motion/Reveal";

export const AchievementsPage: React.FC = () => {
  return (
    <article className="pb-8">
      <PageHeader
        index="06"
        eyebrow="Honors & Recognition"
        title="Achievements & Scholarly Distinctions"
        description="Academic commendations, symposium contributions, leadership recognition, and editorial heritage presentations."
      />

      {/* Editorial Quote Strip */}
      <section className="mx-auto mt-12 max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 rounded-3xl border border-bronze/25 bg-[#1B1815] p-8 text-parchment sm:flex-row sm:items-center lg:p-10">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-bronze">
                <Sparkles className="h-4 w-4" />
                <span className="font-mono text-[11px] uppercase tracking-[0.22em]">
                  Academic Ethos
                </span>
              </div>
              <p className="mt-3 font-serif text-2xl italic leading-relaxed text-parchment/95 sm:text-3xl">
                “Recognition in heritage scholarship carries responsibility—to
                document carefully, communicate honestly, and preserve for future
                stewards.”
              </p>
            </div>
            <div className="shrink-0 rounded-2xl border border-bronze/30 bg-parchment/[0.05] px-6 py-4 text-center">
              <span className="block font-serif text-4xl font-semibold text-bronze">
                0{ACHIEVEMENTS_ITEMS.length}
              </span>
              <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.2em] text-parchment/65">
                Featured Distinctions
              </span>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Achievement 3D Cards Grid */}
      <section className="mx-auto mt-14 max-w-7xl px-6 lg:px-10">
        <StaggerGrid className="grid gap-6 md:grid-cols-2">
          {ACHIEVEMENTS_ITEMS.map((item, idx) => (
            <StaggerItem key={item.id}>
              <TiltCard3D className="h-full rounded-3xl border border-terracotta/25 bg-[#F6F1E8] p-7 sm:p-8">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-terracotta/25 bg-[#EFE8DC] text-terracotta">
                      <Award className="h-5 w-5" />
                    </span>
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-terracotta">
                        0{idx + 1} · {item.category}
                      </span>
                      <span className="text-xs text-muted">{item.year}</span>
                    </div>
                  </div>
                  <BookmarkCheck className="h-4 w-4 text-terracotta/70" />
                </div>

                <h2 className="mt-5 font-serif text-2xl font-semibold leading-snug text-obsidian">
                  {item.title}
                </h2>
                <p className="mt-1.5 font-mono text-xs text-terracotta">
                  {item.context}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </TiltCard3D>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      <PageSequenceBar currentPath="/achievements" />
    </article>
  );
};
