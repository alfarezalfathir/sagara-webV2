"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const DEPTH_POINTS = [
  { depth: 0, label: "SURFACE", href: "#mission" },
  { depth: 25, label: "FILOSOFI", href: "#philosophy" },
  { depth: 50, label: "3D ROV", href: "#rov-viewer" },
  { depth: 75, label: "INDEX", href: "#fleet-index" },
  { depth: 95, label: "ARCHIVE", href: "#gallery" },
];

export function DepthMeter() {
  const barRef = useRef<HTMLDivElement>(null);
  const desktopTextRef = useRef<HTMLSpanElement>(null);
  const mobileTextRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: document.documentElement,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        const pct = Math.max(0, Math.min(1, self.progress));
        const meters = (pct * 100).toFixed(1).padStart(4, "0");

        if (barRef.current) {
          barRef.current.style.height = `${(pct * 100).toFixed(2)}%`;
        }
        if (desktopTextRef.current) {
          desktopTextRef.current.textContent = meters;
        }
        if (mobileTextRef.current) {
          mobileTextRef.current.textContent = meters;
        }
      },
    });

    return () => {
      st.kill();
    };
  }, []);

  return (
    <>
      {/* Minimalist Vertical Hairline Rail (Desktop, 0 React re-renders on scroll) */}
      <aside
        aria-label="Scroll Depth Meter"
        className="pointer-events-none fixed right-6 top-1/2 z-30 hidden -translate-y-1/2 xl:flex flex-col items-end gap-4"
      >
        <div className="font-mono text-[11px] font-medium tabular-nums tracking-[0.16em] text-[#5ED3D5]">
          <span ref={desktopTextRef} className="text-[#FF5A1F]">
            00.0
          </span>
          M
        </div>

        <div className="pointer-events-auto relative flex h-52 items-center gap-3">
          <div className="flex h-full flex-col justify-between py-0.5 text-right">
            {DEPTH_POINTS.map((point) => (
              <a
                key={point.href}
                href={point.href}
                data-cursor={point.label}
                className="group flex items-center justify-end gap-2"
              >
                <span className="font-mono text-[9px] tracking-[0.18em] text-[#6CA1B4] opacity-0 transition-opacity group-hover:text-[#EAF4F8] group-hover:opacity-100">
                  {point.label}
                </span>
                <span className="block h-1.5 w-1.5 rounded-full bg-[#5ED3D5]/55 transition-all group-hover:scale-125 group-hover:bg-[#FF5A1F]" />
              </a>
            ))}
          </div>

          <div className="relative h-full w-[2px] overflow-hidden rounded-full bg-[#5ED3D5]/20">
            <div
              ref={barRef}
              style={{ height: "0%" }}
              className="w-full rounded-full bg-gradient-to-b from-[#5ED3D5] via-[#329290] to-[#FF5A1F]"
            />
          </div>
        </div>

        <div className="font-mono text-[9px] tracking-[0.2em] text-[#6CA1B4]">
          100M
        </div>
      </aside>

      {/* Mobile Compact Liquid Glass Depth Pill */}
      <div className="pointer-events-none fixed bottom-12 right-3 z-30 sm:bottom-4 sm:right-4 xl:hidden">
        <div className="liquid-glass-pill flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[11px]">
          <span className="relative z-10 h-1.5 w-1.5 rounded-full bg-[#5ED3D5]" />
          <span className="relative z-10 tabular-nums text-[#EAF4F8]">
            <span ref={mobileTextRef} className="text-[#FF5A1F]">
              00.0
            </span>
            M
          </span>
        </div>
      </div>
    </>
  );
}
