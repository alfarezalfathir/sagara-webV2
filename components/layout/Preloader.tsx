"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SagaraLogo } from "@/components/brand/SagaraLogo";
import { prefetchPublicData } from "@/lib/supabase/data";

let preloaderCompleted = false;

export function isPreloaderComplete(): boolean {
  return preloaderCompleted;
}

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const minDuration = 1150;
    const maxWaitDuration = 2600;
    const start = performance.now();
    let rafId = 0;
    let hideTimer = 0;
    let dataReady = false;
    let finished = false;

    const finishPreloader = () => {
      if (finished) return;
      finished = true;
      cancelAnimationFrame(rafId);
      setProgress(100);
      hideTimer = window.setTimeout(() => {
        preloaderCompleted = true;
        setVisible(false);
      }, 200);
    };

    void prefetchPublicData().finally(() => {
      dataReady = true;
      if (performance.now() - start >= minDuration) {
        finishPreloader();
      }
    });

    const safetyTimer = window.setTimeout(() => {
      dataReady = true;
      if (performance.now() - start >= minDuration) {
        finishPreloader();
      }
    }, maxWaitDuration);

    const tick = (now: number) => {
      const elapsed = now - start;
      if (elapsed >= minDuration && dataReady) {
        finishPreloader();
        return;
      }

      if (elapsed < minDuration) {
        const ratio = elapsed / minDuration;
        const eased = 1 - Math.pow(1 - ratio, 3);
        const cap = dataReady ? 100 : 92;
        setProgress(Math.round(eased * cap));
      } else {
        const extraRatio = Math.min(
          1,
          (elapsed - minDuration) / Math.max(1, maxWaitDuration - minDuration)
        );
        setProgress(Math.round(92 + extraRatio * 6));
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      finished = true;
      cancelAnimationFrame(rafId);
      window.clearTimeout(safetyTimer);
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
