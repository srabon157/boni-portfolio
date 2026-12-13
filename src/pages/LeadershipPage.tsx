import React from "react";
import { Users, Building2, ArrowUpRight } from "lucide-react";
import {
  LEADERSHIP_ROLES,
  ORGANISATION_PROFILES,
} from "../data/portfolioData";
import { PageHeader } from "../components/layout/PageHeader";
import { PageSequenceBar } from "../components/layout/PageSequenceBar";
import { TiltCard3D } from "../components/motion/TiltCard3D";
import { Reveal, StaggerGrid, StaggerItem } from "../components/motion/Reveal";

export const LeadershipPage: React.FC = () => {
  return (
    <article className="pb-8">
      <PageHeader
        index="05"
        eyebrow="Service & Organisations"
        title="Leadership & Organisational Profiles"
        description="Collaborative peer stewardship, environmental-heritage outreach, and active engagement across scholarly collectives."
      />

      {/* Leadership Cards Section */}
      <section className="mx-auto mt-14 max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="flex items-center gap-3 border-b border-terracotta/15 pb-4">
            <Users className="h-5 w-5 text-terracotta" />
            <h2 className="font-serif text-3xl font-semibold text-obsidian">
              Leadership Responsibilities
            </h2>
          </div>
        </Reveal>

        <StaggerGrid className="mt-8 grid gap-6 lg:grid-cols-3">
          {LEADERSHIP_ROLES.map((entry, idx) => (
            <StaggerItem key={entry.id}>
              <TiltCard3D className="flex h-full flex-col justify-between rounded-3xl border border-terracotta/25 bg-[#EFE8DC]/75 p-7">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-terracotta">
                      0{idx + 1} · {entry.period}
                    </span>
                    <span className="rounded-full border border-terracotta/25 bg-[#F6F1E8] px-3 py-1 font-mono text-[10px] text-muted">
                      {entry.scope}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-2xl font-semibold leading-snug text-obsidian">
                    {entry.role}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {entry.summary}
                  </p>
                </div>

                <ul className="mt-6 space-y-2.5 border-t border-terracotta/15 pt-5">
                  {entry.initiatives.map((init) => (
                    <li
                      key={init}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-ink"
                    >
                      <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-terracotta" />
                      <span>{init}</span>
                    </li>
                  ))}
                </ul>
              </TiltCard3D>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* Organisation Profiles Section */}
      <section className="mx-auto mt-20 max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="flex items-center gap-3 border-b border-terracotta/15 pb-4">
            <Building2 className="h-5 w-5 text-terracotta" />
            <h2 className="font-serif text-3xl font-semibold text-obsidian">
              Organisation Profiles
            </h2>
          </div>
        </Reveal>

        <StaggerGrid className="mt-8 grid gap-6 md:grid-cols-3">
          {ORGANISATION_PROFILES.map((org) => (
            <StaggerItem key={org.id}>
              <TiltCard3D className="h-full rounded-3xl border border-terracotta/25 bg-[#F6F1E8] p-7">
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-terracotta/30 bg-[#1A1714] font-mono text-xs font-semibold tracking-wider text-bronze">
                    {org.shortCode}
                  </span>
                  <span className="rounded-full border border-sage/30 bg-sage/10 px-3 py-1 font-mono text-[10px] font-medium text-sage">
                    {org.standing}
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-2xl font-semibold text-obsidian">
                  {org.name}
                </h3>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-terracotta">
                  {org.domain}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {org.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-terracotta/15 pt-4">
                  {org.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-full border border-terracotta/20 bg-[#EFE8DC] px-3 py-1 text-xs text-ink"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </TiltCard3D>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      <PageSequenceBar currentPath="/leadership" />
    </article>
  );
};
