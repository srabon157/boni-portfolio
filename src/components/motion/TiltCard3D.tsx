import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  useIsCoarsePointer,
  useReducedMotionPreference,
} from "../../hooks/useMotionPreferences";

interface TiltCard3DProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  onClick?: () => void;
}

export const TiltCard3D: React.FC<TiltCard3DProps> = ({
  children,
  className = "",
  maxTilt = 6,
  onClick,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotionPreference();
  const isCoarsePointer = useIsCoarsePointer();
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 24, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 24, mass: 0.5 });

  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);
  const glowX = useTransform(smoothX, [0, 1], ["0%", "100%"]);
  const glowY = useTransform(smoothY, [0, 1], ["0%", "100%"]);

  const disable3D = reducedMotion || isCoarsePointer;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disable3D || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
    const y = Math.min(Math.max((e.clientY - rect.top) / rect.height, 0), 1);
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div className="perspective-1200">
      <motion.div
        ref={cardRef}
        onClick={onClick}
        onMouseEnter={() => !disable3D && setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          disable3D
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
        }
        whileTap={isCoarsePointer && !reducedMotion ? { scale: 0.985 } : undefined}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
        className={`relative transition-shadow duration-300 ${
          hovered
            ? "shadow-[0_24px_48px_-14px_rgba(26,23,20,0.16),0_6px_16px_-4px_rgba(155,107,67,0.12)]"
            : "shadow-card"
        } ${className}`}
      >
        {/* Subtle cursor-following editorial sheen */}
        {!disable3D && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300"
            style={{
              opacity: hovered ? 1 : 0,
              background: useTransform(
                [glowX, glowY],
                ([gx, gy]) =>
                  `radial-gradient(360px circle at ${gx} ${gy}, rgba(180, 131, 86, 0.12), transparent 65%)`
              ),
            }}
          />
        )}
        <div className="relative z-10 h-full">{children}</div>
      </motion.div>
    </div>
  );
};
