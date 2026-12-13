import React from "react";

interface FallbackBackdropProps {
  variant?: "hero" | "heritage";
  className?: string;
}

export const FallbackBackdrop: React.FC<FallbackBackdropProps> = ({
  variant = "hero",
  className = "",
}) => {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative h-full w-full overflow-hidden ${className}`}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            variant === "hero"
              ? "radial-gradient(circle at 68% 36%, rgba(180,131,86,0.16), transparent 52%), radial-gradient(circle at 22% 78%, rgba(74,94,84,0.10), transparent 48%)"
              : "radial-gradient(circle at 50% 45%, rgba(155,107,67,0.18), rgba(26,23,20,0.04) 65%)",
        }}
      />
      <svg
        viewBox="0 0 800 600"
        className="absolute inset-0 h-full w-full opacity-35"
        preserveAspectRatio="xMidYMid slice"
      >
        <g fill="none" stroke="#9B6B43" strokeWidth="1">
          <circle cx="520" cy="270" r="190" strokeOpacity="0.28" />
          <circle
            cx="520"
            cy="270"
            r="140"
            strokeDasharray="6 8"
            strokeOpacity="0.4"
          />
          <circle cx="520" cy="270" r="88" strokeOpacity="0.24" />
          <ellipse
            cx="520"
            cy="270"
            rx="240"
            ry="82"
            transform="rotate(-14 520 270)"
            strokeOpacity="0.25"
          />
        </g>
      </svg>
    </div>
  );
};
