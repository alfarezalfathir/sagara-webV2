"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SagaraLogo } from "@/components/brand/SagaraLogo";

const PRELOADER_STAGES = [
  { threshold: 0, label: "CALIBRATING SONAR ARRAY" },
  { threshold: 30, label: "PRESSURIZING ACRYLIC DOME" },
  { threshold: 65, label: "ENGAGING 6-DOF THRUSTERS" },
  { threshold: 95, label: "SURFACE CLEAR · READY TO DIVE" },
];

function getStageLabel(progress: number): string {
  let current = PRELOADER_STAGES[0].label;
  for (const stage of PRELOADER_STAGES) {
    if (progress >= stage.threshold) {
      current = stage.label;
    }
  }
  return current;
}

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 1550;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / duration);
      // Smooth cubic ease-out
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);

    const hideTimer = window.setTimeout(() => {
      setVisible(false);
    }, 1880);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(hideTimer);
    };
  }, []);

  const stageLabel = getStageLabel(progress);
  const simulatedDepth = ((progress / 100) * 1.2).toFixed(1).padStart(4, "0");

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="sagara-preloader"
          initial={{ y: "0%" }}
          exit={{
            y: "-100%",
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-hidden bg-[radial-gradient(ellipse_at_top,#084E81_0%,#041C32_45%,#030C16_100%)] p-6 sm:p-10"
          aria-hidden={!visible}
        >
          {/* Ambient rising sonar rings */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <motion.div
              animate={{ scale: [0.85, 1.45], opacity: [0.35, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
              className="h-64 w-64 rounded-full border border-[#5ED3D5]/30"
            />
            <motion.div
              animate={{ scale: [0.75, 1.6], opacity: [0.25, 0] }}
              transition={{
                duration: 1.8,
                delay: 0.6,
                repeat: Infinity,
                ease: "easeOut",
              }}
              className="absolute h-64 w-64 rounded-full border border-[#329290]/30"
            />
          </div>

          {/* Top Telemetry Strip */}
          <div className="relative flex items-center justify-between border-b border-[#5ED3D5]/20 pb-4 font-mono text-[11px] uppercase tracking-[0.22em] text-[#7CAFDF]">
            <span>ITENAS BANDUNG · TIM ROV</span>
            <span className="text-[#5ED3D5]">WATERLINE {simulatedDepth}M</span>
          </div>

          {/* Center Animated Emblem + Motto */}
          <div className="relative flex flex-col items-center text-center">
            <SagaraLogo
              variant="white"
              animate
              className="h-24 w-auto sm:h-28"
            />
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3 }}
              className="mt-6"
            >
              <div className="font-display text-2xl font-extrabold tracking-[0.28em] text-[#EAF4F8] sm:text-3xl">
                SAGARA ITENAS
              </div>
              <p className="mt-2 font-serif text-lg italic tracking-wide text-[#5ED3D5] sm:text-2xl">
                “Menjelajah Kedalaman, Membangun Masa Depan”
              </p>
            </motion.div>
          </div>

          {/* Bottom Oversized Progress */}
          <div className="relative">
            <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
              <div className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#5ED3D5]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF5A1F]" />
                <span>{stageLabel}</span>
              </div>
              <span className="font-display text-5xl font-extrabold leading-none tabular-nums text-[#EAF4F8] sm:text-7xl">
                {String(progress).padStart(2, "0")}
                <span className="text-2xl text-[#FF5A1F] sm:text-3xl">%</span>
              </span>
            </div>
            <div className="h-[2px] w-full overflow-hidden bg-[#084E81]/45">
              <div
                className="h-full bg-gradient-to-r from-[#7CAFDF] via-[#5ED3D5] to-[#FF5A1F]"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
