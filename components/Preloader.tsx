"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 760;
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
      setVisible(false);
    }, 880);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(hideTimer);
    };
  }, []);

  const simulatedDepth = ((100 - progress) * 0.12).toFixed(1).padStart(4, "0");

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="sagara-preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: -18,
            transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#040B14] px-6"
          aria-hidden={!visible}
        >
          <div className="sonar-grid pointer-events-none absolute inset-0 opacity-40" />

          <div className="relative w-full max-w-md border border-[#94D2EB]/20 bg-[#071324]/90 p-6 backdrop-blur-md">
            <div className="mb-4 flex items-center justify-between font-mono text-[11px] tracking-[0.22em] text-[#8EA8BD]">
              <span>SAGARA // ITENAS</span>
              <span className="text-[#22D3EE]">CALIBRATING {simulatedDepth}M</span>
            </div>

            <div className="mb-3 flex items-baseline justify-between">
              <span className="font-display text-xl font-semibold tracking-tight text-[#E6F1F8]">
                SUBSEA TELEMETRY LINK
              </span>
              <span className="font-mono text-sm font-medium text-[#FF5A1F]">
                {progress}%
              </span>
            </div>

            <div className="h-[3px] w-full overflow-hidden bg-[#0C1D33]">
              <motion.div
                className="h-full bg-gradient-to-r from-[#22D3EE] to-[#FF5A1F]"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="mt-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#8EA8BD]/80">
              <span>6-DOF THRUSTERS: READY</span>
              <span>BANDUNG // 6.89°S 107.63°E</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

