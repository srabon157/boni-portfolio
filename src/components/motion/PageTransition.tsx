import React from "react";
import { motion } from "framer-motion";
import { useReducedMotionPreference } from "../../hooks/useMotionPreferences";

interface PageTransitionProps {
  children: React.ReactNode;
}

export const PageTransition: React.FC<PageTransitionProps> = ({ children }) => {
  const reduced = useReducedMotionPreference();

  return (
    <motion.div
      initial={reduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduced ? { opacity: 1 } : { opacity: 0, y: -10 }}
      transition={{
        duration: reduced ? 0.05 : 0.42,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="min-h-[calc(100vh-5rem)]"
    >
      {children}
    </motion.div>
  );
};
