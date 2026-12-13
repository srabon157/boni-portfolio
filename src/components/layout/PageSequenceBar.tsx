import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { NAV_ITEMS } from "../../data/portfolioData";

interface PageSequenceBarProps {
  currentPath: string;
}

export const PageSequenceBar: React.FC<PageSequenceBarProps> = ({
  currentPath,
}) => {
  const currentIdx = NAV_ITEMS.findIndex((item) => item.path === currentPath);
  if (currentIdx === -1) return null;

  const prev = currentIdx > 0 ? NAV_ITEMS[currentIdx - 1] : null;
  const next =
    currentIdx < NAV_ITEMS.length - 1 ? NAV_ITEMS[currentIdx + 1] : null;

  return (
    <section className="mx-auto mt-20 max-w-7xl px-6 lg:px-10">
      <div className="grid gap-4 border-t border-terracotta/20 pt-10 sm:grid-cols-2">
        <div>
          {prev && (
            <Link
              to={prev.path}
              className="group inline-flex items-center gap-4 rounded-2xl border border-terracotta/20 bg-[#EFE8DC]/70 px-5 py-4 transition-all duration-300 hover:border-terracotta/50 hover:bg-[#EAE1D2]"
            >
              <ArrowLeft className="h-4 w-4 text-terracotta transition-transform duration-300 group-hover:-translate-x-1" />
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  Previous · {prev.index}
                </span>
                <span className="font-serif text-xl font-semibold text-obsidian">
                  {prev.label}
                </span>
              </div>
            </Link>
          )}
        </div>

        <div className="sm:text-right">
          {next && (
            <Link
              to={next.path}
              className="group inline-flex items-center gap-4 rounded-2xl border border-terracotta/25 bg-[#1A1714] px-6 py-4 text-parchment transition-all duration-300 hover:bg-[#2A2520]"
            >
              <div className="text-left sm:text-right">
                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-bronze">
                  Continue · {next.index}
                </span>
                <span className="font-serif text-xl font-semibold">
                  {next.label}
                </span>
              </div>
              <ArrowRight className="h-4 w-4 text-bronze transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
};
