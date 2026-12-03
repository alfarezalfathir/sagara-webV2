"use client";

import { useId } from "react";
import { motion } from "framer-motion";

interface SagaraLogoProps {
  variant?: "white" | "teal";
  showWordmark?: boolean;
  animate?: boolean;
  className?: string;
}

export function SagaraLogo({
  variant = "white",
  showWordmark = false,
  animate = false,
  className = "h-10 w-auto",
}: SagaraLogoProps) {
  const gradId = useId();
  const isWhite = variant === "white";
  const strokeColor = isWhite ? "#FFFFFF" : `url(#${gradId})`;
  const textPrimary = isWhite ? "#FFFFFF" : "#042636";
  const textSecondary = isWhite ? "#5ED3D5" : "#329290";

  const pathTransition = animate
    ? { duration: 0.75, ease: [0.16, 1, 0.3, 1] as const }
    : { duration: 0 };

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        viewBox="0 0 180 170"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto shrink-0"
        aria-label="Logo Penyu Geometris Sagara Itenas"
      >
        <defs>
          <linearGradient id={gradId} x1="20" y1="10" x2="160" y2="160" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#329290" />
            <stop offset="55%" stopColor="#084E81" />
            <stop offset="100%" stopColor="#041B2D" />
          </linearGradient>
        </defs>

        {/* Diamond Sea-Turtle Head */}
        <motion.path
          d="M90 12 L106 30 L90 48 L74 30 Z"
          stroke={strokeColor}
          strokeWidth="5.5"
          strokeLinejoin="round"
          initial={animate ? { pathLength: 0, opacity: 0 } : false}
          animate={animate ? { pathLength: 1, opacity: 1 } : undefined}
          transition={pathTransition}
        />

        {/* Central Hexagonal Carapace & Tail Cross */}
        <motion.path
          d="M90 48 L128 96 L90 156 L52 96 Z"
          stroke={strokeColor}
          strokeWidth="5.5"
          strokeLinejoin="round"
          initial={animate ? { pathLength: 0, opacity: 0 } : false}
          animate={animate ? { pathLength: 1, opacity: 1 } : undefined}
          transition={{ ...pathTransition, delay: animate ? 0.08 : 0 }}
        />

        {/* Left & Right Arched Front Flippers */}
        <motion.path
          d="M90 48 C118 48 146 66 164 96 L128 96"
          stroke={strokeColor}
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={animate ? { pathLength: 0 } : false}
          animate={animate ? { pathLength: 1 } : undefined}
          transition={{ ...pathTransition, delay: animate ? 0.14 : 0 }}
        />
        <motion.path
          d="M90 48 C62 48 34 66 16 96 L52 96"
          stroke={strokeColor}
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={animate ? { pathLength: 0 } : false}
          animate={animate ? { pathLength: 1 } : undefined}
          transition={{ ...pathTransition, delay: animate ? 0.14 : 0 }}
        />

        {/* Rear Flippers */}
        <motion.path
          d="M118 112 L144 136 C126 144 106 138 90 126"
          stroke={strokeColor}
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={animate ? { pathLength: 0 } : false}
          animate={animate ? { pathLength: 1 } : undefined}
          transition={{ ...pathTransition, delay: animate ? 0.2 : 0 }}
        />
        <motion.path
          d="M62 112 L36 136 C54 144 74 138 90 126"
          stroke={strokeColor}
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={animate ? { pathLength: 0 } : false}
          animate={animate ? { pathLength: 1 } : undefined}
          transition={{ ...pathTransition, delay: animate ? 0.2 : 0 }}
        />

        {/* PCB Circuit Traces on Flippers */}
        <path
          d="M116 68 L130 80 L142 80 M128 88 L138 88"
          stroke={strokeColor}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="144" cy="80" r="2.8" fill={strokeColor} />
        <path
          d="M64 68 L50 80 L38 80 M52 88 L42 88"
          stroke={strokeColor}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="36" cy="80" r="2.8" fill={strokeColor} />

        {/* Central Engineering Gear + Internal Circuit */}
        <circle
          cx="90"
          cy="94"
          r="18"
          stroke={strokeColor}
          strokeWidth="4.5"
          strokeDasharray="9 5"
        />
        <path
          d="M90 105 V92 L97 86 M84 104 V95"
          stroke={strokeColor}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="97" cy="86" r="2.6" fill={isWhite ? "#5ED3D5" : "#329290"} />
        <circle cx="84" cy="95" r="2.4" fill={isWhite ? "#5ED3D5" : "#329290"} />

        {/* Ocean Wave Curve under Gear */}
        <path
          d="M72 116 Q82 110 90 115 T108 113"
          stroke={isWhite ? "#5ED3D5" : "#329290"}
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>

      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span
            className="font-display text-lg font-bold tracking-[0.24em]"
            style={{ color: textPrimary }}
          >
            SAGARA
          </span>
          <span
            className="mt-1 font-mono text-[9px] font-medium tracking-[0.28em]"
            style={{ color: textSecondary }}
          >
            ITENAS TEAM
          </span>
        </div>
      )}
    </div>
  );
}

