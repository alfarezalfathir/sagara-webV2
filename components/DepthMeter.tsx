"use client";

import { useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const DEPTH_ANCHORS = [
  { depth: 0, label: "SURFACE", href: "#mission" },
  { depth: 30, label: "3D ROV", href: "#rov-viewer" },
  { depth: 60, label: "INDEX", href: "#fleet-index" },
  { depth: 90, label: "ARCHIVE", href: "#gallery" },
];

function getOceanZone(meters: number): string {
  if (meters < 15) return "SURFACE ZONE";
  if (meters < 45) return "EPIPELAGIC";
  if (meters < 80) return "MESOPELAGIC";
  return "ABYSSAL FLOOR";
}

export function DepthMeter() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const depthMotion = useTransform(smoothProgress, [0, 1], [0, 100]);
  const barHeight = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);
  const [depthValue, setDepthValue] = useState(0);

  useMotionValueEvent(depthMotion, "change", (latest) => {
    setDepthValue(Math.max(0, Math.min(100, Math.round(latest * 10) / 10)));
  });

  const formattedDepth = depthValue.toFixed(1).padStart(4, "0");
  const zone = getOceanZone(depthValue);

  return (
    <>
      {/* Desktop Vertical Depth Rail */}
      <aside
        aria-label="Scroll Depth Meter"
        className="pointer-events-none fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 xl:flex"
      >
        <div className="pointer-events-auto flex flex-col items-end gap-3 border border-[#94D2EB]/15 bg-[#040B14]/85 px-3 py-4 backdrop-blur-md">
          <div className="text-right">
            <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#8EA8BD]">
              DEPTH METER
            </div>
            <div className="font-mono text-lg font-semibold tabular-nums text-[#FF5A1F]">
              {formattedDepth}M
            </div>
            <div className="font-mono text-[9px] tracking-[0.16em] text-[#22D3EE]">
              {zone}
            </div>
          </div>

          <div className="relative flex h-56 items-center gap-3 pr-1">
            {/* Section anchor ticks */}
            <div className="flex h-full flex-col justify-between text-right font-mono text-[9px] tracking-[0.14em]">
              {DEPTH_ANCHORS.map((anchor) => {
                const active = Math.abs(depthValue - anchor.depth) < 18;
                return (
                  <a
                    key={anchor.href}
                    href={anchor.href}
                    className={`transition-colors ${
                      active
                        ? "text-[#E6F1F8]"
                        : "text-[#8EA8BD]/60 hover:text-[#22D3EE]"
                    }`}
                  >
                    {String(anchor.depth).padStart(2, "0")}M // {anchor.label}
                  </a>
                );
              })}
              <span className="text-[#8EA8BD]/45">100M // TRENCH</span>
            </div>

            {/* Vertical Track + Ruler Ticks */}
            <div className="relative h-full w-2.5 bg-[#0C1D33]">
              <motion.div
                className="w-full bg-gradient-to-b from-[#22D3EE] to-[#FF5A1F]"
                style={{ height: barHeight }}
              />
              <div className="pointer-events-none absolute inset-0 flex flex-col justify-between py-0.5">
                {Array.from({ length: 11 }).map((_, idx) => (
                  <span
                    key={idx}
                    className="block h-[1px] w-full bg-[#040B14]/70"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile / Tablet Compact Depth Pill */}
      <div className="pointer-events-none fixed bottom-4 right-4 z-30 xl:hidden">
        <div className="flex items-center gap-2.5 border border-[#94D2EB]/20 bg-[#040B14]/90 px-3 py-1.5 font-mono text-[11px] backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-[#22D3EE]" />
          <span className="text-[#8EA8BD]">DEPTH</span>
          <span className="font-semibold tabular-nums text-[#FF5A1F]">
            {formattedDepth}M
          </span>
        </div>
      </div>
    </>
  );
}

