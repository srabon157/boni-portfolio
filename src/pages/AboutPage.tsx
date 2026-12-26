import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { PROFILE } from "../data/portfolioData";
import { useReducedMotionPreference } from "../hooks/useMotionPreferences";
import { PageHeader } from "../components/layout/PageHeader";
import { PageSequenceBar } from "../components/layout/PageSequenceBar";
import { TiltCard3D } from "../components/motion/TiltCard3D";
import { Reveal, StaggerGrid, StaggerItem } from "../components/motion/Reveal";

gsap.registerPlugin(ScrollTrigger);

export const AboutPage: React.FC = () => {
  const reduced = useReducedMotionPreference();
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const photoWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced) return;

    const ctx = gsap.context(() => {
      if (lineRef.current && timelineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: timelineRef.current,
              start: "top 75%",
              end: "bottom 75%",
              scrub: true,
            },
          }
        );
      }

      if (photoWrapRef.current) {
        gsap.to(photoWrapRef.current, {
          y: -18,
          ease: "none",
          scrollTrigger: {
            trigger: photoWrapRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    });

    return () => ctx.revert();
  }, [reduced]);

  return (
    <article className="pb-8">
      <PageHeader
        index="02"
        eyebrow="Biography & Perspective"
        title="About Biva Akhter Boni"
        description="Academic inquiry rooted in material culture, historical architecture, ecological conservation, and living cultural heritage."
      />

      {/* Explicit Layout: Photo on the LEFT side, Narrative Text on the RIGHT side */}
      <section className="mx-auto mt-10 max-w-7xl px-4 sm:mt-14 sm:px-6 lg:px-10">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* LEFT SIDE: Second Uploaded Photo */}
          <div ref={photoWrapRef} className="lg:col-span-5">
            <motion.div
              initial={
                reduced
                  ? { opacity: 1 }
                  : { opacity: 0, clipPath: "inset(8% 0% 8% 0% round 1.75rem)" }
              }
              animate={{
                opacity: 1,
                clipPath: "inset(0% 0% 0% 0% round 1.75rem)",
              }}
              transition={{ duration: reduced ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-[2rem] border border-terracotta/30 bg-[#EFE8DC] p-3.5 shadow-editorial"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[1.5rem] bg-[#E3DACB]">
                <img
                  src={PROFILE.aboutPhoto}
                  alt={PROFILE.aboutPhotoAlt}
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[1.5rem] ring-1 ring-inset ring-obsidian/10"
                />
              </div>

              <div className="mt-3.5 flex items-center justify-between px-2 pb-1">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-terracotta">
                    Field &amp; Campus Portrait
                  </p>
                  <p className="mt-0.5 font-serif text-base font-medium text-obsidian">
                    {PROFILE.name}
                  </p>
                </div>
                <span className="rounded-full border border-terracotta/25 bg-[#F6F1E8] px-3 py-1 font-mono text-[10px] text-muted">
                  Authentic Photo
                </span>
              </div>
            </motion.div>
          </div>

          {/* RIGHT SIDE: Editorial Biography & Scholarly Narrative */}
          <div className="lg:col-span-7">
            <Reveal>
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-terracotta">
                Scholarly Profile
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold leading-snug text-obsidian sm:text-4xl">
                {PROFILE.aboutHeading}
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <blockquote className="mt-6 border-l-2 border-terracotta pl-5 font-serif text-xl italic leading-relaxed text-ink">
                “{PROFILE.aboutLead}”
              </blockquote>
            </Reveal>

            <div className="mt-7 space-y-5 text-base leading-[1.8] text-muted">
              {PROFILE.aboutParagraphs.map((para, idx) => (
                <Reveal key={idx} delay={0.12 + idx * 0.06}>
                  <p>{para}</p>
                </Reveal>
              ))}
            </div>

            {/* Scholarly Pillars */}
            <StaggerGrid className="mt-10 grid gap-4 sm:grid-cols-2">
              {PROFILE.aboutPillars.map((pillar) => (
                <StaggerItem key={pillar.code}>
                  <TiltCard3D className="h-full rounded-2xl border border-terracotta/20 bg-[#EFE8DC]/75 p-5">
                    <span className="font-mono text-xs text-terracotta">
                      Pillar {pillar.code}
                    </span>
                    <h3 className="mt-2 font-serif text-xl font-semibold text-obsidian">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {pillar.detail}
                    </p>
                  </TiltCard3D>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* GSAP Scroll-Animated Trajectory Timeline */}
      <section className="mx-auto mt-24 max-w-5xl px-6 lg:px-10">
        <Reveal>
          <div className="text-center">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-terracotta">
              Scholarly Trajectory
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-obsidian sm:text-4xl">
              Intellectual Progression
            </h2>
          </div>
        </Reveal>

        <div ref={timelineRef} className="relative mt-12 pl-8 sm:pl-12">
          {/* Static background guide rule */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-3 top-2 w-[2px] bg-terracotta/15 sm:left-5"
          />
          {/* GSAP Scrubbed animated timeline rule */}
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute bottom-2 left-3 top-2 w-[2px] origin-top bg-terracotta sm:left-5"
          />

          <div className="space-y-8">
            {PROFILE.aboutMilestones.map((item, idx) => (
              <Reveal key={item.phase} delay={idx * 0.05}>
                <div className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[25px] top-6 h-3.5 w-3.5 rounded-full border-2 border-parchment bg-terracotta sm:-left-[34px]"
                  />
                  <TiltCard3D className="rounded-2xl border border-terracotta/20 bg-[#F6F1E8] p-6">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta">
                      {item.phase}
                    </span>
                    <h3 className="mt-1.5 font-serif text-2xl font-semibold text-obsidian">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {item.note}
                    </p>
                  </TiltCard3D>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <PageSequenceBar currentPath="/about" />
    </article>
  );
};
