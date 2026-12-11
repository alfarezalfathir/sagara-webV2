"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SagaraLogo } from "@/components/brand/SagaraLogo";

let preloaderCompleted = false;

export function isPreloaderComplete(): boolean {
  return preloaderCompleted;
}

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 1250;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);

    const hideTimer = window.setTimeout(() => {
      preloaderCompleted = true;
      setVisible(false);
    }, 1480);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(hideTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="sagara-preloader"
          initial={{ y: "0%" }}
          exit={{
            y: "-100%",
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#020A14] px-6"
          aria-hidden={!visible}
        >
          {/* Single soft central underwater light glow */}
          <div className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(8,78,129,0.42)_0%,rgba(50,146,144,0.14)_45%,transparent_72%)]" />

          <div className="relative flex flex-col items-center text-center">
            <SagaraLogo
              variant="white"
              animate
              className="h-20 w-auto sm:h-24"
            />

            <span className="mt-5 font-display text-sm font-bold tracking-[0.34em] text-[#EAF4F8]">
              SAGARA
            </span>

            {/* Minimal thin water progress hairline */}
            <div className="mt-5 h-[2px] w-44 overflow-hidden rounded-full bg-[#084E81]/45">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#5ED3D5] via-[#329290] to-[#FF5A1F]"
                style={{ width: `${progress}%` }}
              />
            </div>

            <span className="mt-3 font-mono text-[11px] tabular-nums tracking-[0.26em] text-[#5ED3D5]">
              {String(progress).padStart(2, "0")}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

