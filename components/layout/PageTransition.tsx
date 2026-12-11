"use client";

import { useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "/";
  const prefersReducedMotion = useReducedMotion();

  const [lastPath, setLastPath] = useState(pathname);
  const [navCount, setNavCount] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);

  if (pathname !== lastPath) {
    setLastPath(pathname);
    setNavCount((prev) => prev + 1);
  }

  const shouldAnimate = !prefersReducedMotion;
  const showTransitionFx = shouldAnimate && navCount > completedCount;

  return (
    <>
      {showTransitionFx && (
        <>
          {/* Top Waterline Progress Shimmer */}
          <motion.div
            key={`bar-${navCount}`}
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: [0, 1, 1], opacity: [0, 1, 0] }}
            transition={{
              duration: 0.58,
              times: [0, 0.65, 1],
              ease: [0.22, 1, 0.36, 1],
            }}
            className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#5ED3D5] via-[#7CAFDF] to-[#FF5A1F]"
          />

          {/* Soft Underwater Caustic Refraction Wash */}
          <motion.div
            key={`wash-${navCount}`}
            aria-hidden="true"
            initial={{ opacity: 0, y: "-6%" }}
            animate={{ opacity: [0, 1, 0], y: ["-6%", "0%", "4%"] }}
            transition={{
              duration: 0.62,
              ease: "easeInOut",
            }}
            onAnimationComplete={() =>
              setCompletedCount((prev) => Math.max(prev, navCount))
            }
            style={{
              background:
                "radial-gradient(ellipse 80% 55% at 50% 0%, rgba(94, 211, 213, 0.22), rgba(8, 78, 129, 0.1) 45%, transparent 75%)",
            }}
            className="pointer-events-none fixed inset-0 z-[35]"
          />
        </>
      )}

      {/* Strictly opacity-only transition so GSAP ScrollTrigger pin: true never breaks */}
      <motion.div
        key={pathname}
        initial={navCount > 0 && shouldAnimate ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={{
          duration: 0.42,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.div>
    </>
  );
}
