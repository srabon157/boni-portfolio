import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BookOpen, GraduationCap, MapPin, CheckCircle2 } from "lucide-react";
import { EDUCATION_ITEMS } from "../data/portfolioData";
import { useReducedMotionPreference } from "../hooks/useMotionPreferences";
import { PageHeader } from "../components/layout/PageHeader";
import { PageSequenceBar } from "../components/layout/PageSequenceBar";
import { TiltCard3D } from "../components/motion/TiltCard3D";
import { Reveal, StaggerGrid, StaggerItem } from "../components/motion/Reveal";

gsap.registerPlugin(ScrollTrigger);

export const EducationPage: React.FC = () => {
  const reduced = useReducedMotionPreference();
  const trackRef = useRef<HTMLDivElement>(null);
  const axisRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      if (axisRef.current && trackRef.current) {
        gsap.fromTo(
          axisRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: trackRef.current,
              start: "top 75%",
              end: "bottom 80%",
              scrub: true,
            },
          }
        );
      }
    });
    return () => ctx.revert();
  }, [reduced]);

  return (
    <article className="pb-8">
      <PageHeader
        index="03"
        eyebrow="Academic Formation"
        title="Education & Field Training"
        description="Structured academic grounding across archaeological method, historical architecture, museum studies, and environmental heritage conservation."
      />

      {/* Core Academic Summary Banner */}
      <section className="mx-auto mt-12 max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="grid gap-6 rounded-3xl border border-terracotta/25 bg-[#EFE8DC]/85 p-7 sm:grid-cols-3 lg:p-9">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F6F1E8] text-terracotta shadow-sm">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  Primary Discipline
                </p>
                <p className="mt-1 font-serif text-xl font-semibold text-obsidian">
                  Archaeology &amp; Cultural Heritage
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F6F1E8] text-terracotta shadow-sm">
                <BookOpen className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  Methodological Focus
                </p>
                <p className="mt-1 font-serif text-xl font-semibold text-obsidian">
                  Survey, Architecture &amp; Conservation
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F6F1E8] text-terracotta shadow-sm">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  Regional Horizon
                </p>
                <p className="mt-1 font-serif text-xl font-semibold text-obsidian">
                  South Asian &amp; Maritime Heritage
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* GSAP Scroll-Animated Timeline + 3D Education Cards */}
      <section className="mx-auto mt-16 max-w-7xl px-6 lg:px-10">
        <div ref={trackRef} className="relative pl-6 sm:pl-12">
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-2 top-4 w-[2px] bg-terracotta/15 sm:left-4"
          />
          <div
            ref={axisRef}
            aria-hidden="true"
            className="absolute bottom-4 left-2 top-4 w-[2px] origin-top bg-terracotta sm:left-4"
          />

          <StaggerGrid className="space-y-8">
            {EDUCATION_ITEMS.map((edu, idx) => (
              <StaggerItem key={edu.id}>
                <div className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[21px] top-8 flex h-4 w-4 items-center justify-center rounded-full border-2 border-parchment bg-terracotta sm:-left-[39px]"
                  />
                  <TiltCard3D className="rounded-3xl border border-terracotta/25 bg-[#F6F1E8] p-7 sm:p-9">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-terracotta/15 pb-5">
                      <div>
                        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-terracotta">
                          0{idx + 1} · {edu.level}
                        </span>
                        <h2 className="mt-1.5 font-serif text-2xl font-semibold text-obsidian sm:text-3xl">
                          {edu.title}
                        </h2>
                        <p className="mt-1 text-sm font-medium text-ink">
                          {edu.institution}
                        </p>
                      </div>

                      <div className="text-left sm:text-right">
                        <span className="inline-block rounded-full border border-terracotta/25 bg-[#EFE8DC] px-3.5 py-1 font-mono text-xs text-ink">
                          {edu.period}
                        </span>
                        <p className="mt-1.5 text-xs text-muted">{edu.location}</p>
                      </div>
                    </div>

                    <p className="mt-5 text-base leading-relaxed text-muted">
                      {edu.summary}
                    </p>

                    {/* Focus areas */}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {edu.focus.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-terracotta/20 bg-[#EFE8DC]/80 px-3 py-1 text-xs font-medium text-ink"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Key academic highlights */}
                    <ul className="mt-6 space-y-2.5 border-t border-terracotta/15 pt-5">
                      {edu.highlights.map((hl) => (
                        <li
                          key={hl}
                          className="flex items-start gap-3 text-sm leading-relaxed text-muted"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </TiltCard3D>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <PageSequenceBar currentPath="/education" />
    </article>
  );
};
