import React from "react";
import { motion } from "framer-motion";
import { useReducedMotionPreference } from "../../hooks/useMotionPreferences";

interface PageHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  index,
  eyebrow,
  title,
  description,
}) => {
  const reduced = useReducedMotionPreference();

  return (
    <header className="relative border-b border-[#9B6B43]/15 pb-10 pt-10 sm:pt-14">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center gap-3"
        >
          <span className="font-mono text-xs tracking-[0.22em] text-terracotta">
            {index}
          </span>
          <span className="h-[1px] w-8 bg-terracotta/40" />
          <span className="text-xs font-medium uppercase tracking-[0.22em] text-muted">
            {eyebrow}
          </span>
        </motion.div>

        <div className="mt-4 overflow-hidden">
          <motion.h1
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduced ? 0 : 0.68,
              delay: reduced ? 0 : 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="text-depth-editorial font-serif text-4xl font-semibold tracking-tight text-obsidian sm:text-5xl lg:text-6xl"
          >
            {title}
          </motion.h1>
        </div>

        <motion.p
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduced ? 0 : 0.6,
            delay: reduced ? 0 : 0.16,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
        >
          {description}
        </motion.p>
      </div>
    </header>
  );
};
