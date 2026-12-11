"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const DEPTH_POINTS = [
  { depth: 0, label: "HOME", href: "/" },
  { depth: 25, label: "ABOUT US", href: "/about" },
  { depth: 50, label: "3D ROV", href: "/garage/rov-3d" },
  { depth: 75, label: "OUR TEAM", href: "/team" },
  { depth: 95, label: "ACTIVITIES", href: "/activities" },
];

export function DepthMeter() {
  const pathname = usePathname();
  const barRef = useRef<HTMLDivElement>(null);
  const desktopTextRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (barRef.current) barRef.current.style.height = "0%";
    if (desktopTextRef.current) desktopTextRef.current.textContent = "00.0";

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
      },
    });

    return () => {
      st.kill();
    };
  }, [pathname]);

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
              <Link
                key={point.href}
                href={point.href}
                data-cursor={point.label}
                className="group flex items-center justify-end gap-2"
              >
                <span className="font-mono text-[9px] tracking-[0.18em] text-[#6CA1B4] opacity-0 transition-opacity group-hover:text-[#EAF4F8] group-hover:opacity-100">
                  {point.label}
                </span>
                <span
                  className={`block h-1.5 w-1.5 rounded-full transition-all group-hover:scale-125 group-hover:bg-[#FF5A1F] ${
                    pathname === point.href
                      ? "scale-125 bg-[#FF5A1F]"
                      : "bg-[#5ED3D5]/55"
                  }`}
                />
              </Link>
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
    </>
  );
}
