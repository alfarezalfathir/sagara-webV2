"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ITEMS = [
  "KEDALAMAN",
  "SOLIDARITAS",
  "INOVASI",
  "SAGARA ITENAS",
  "6-DOF ROV",
  "BANDUNG MARITIME LAB",
];

export function MarqueeBand() {
  const bandRef = useRef<HTMLDivElement>(null);
  const shiftRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!shiftRef.current) return;
      gsap.fromTo(
        shiftRef.current,
        { xPercent: -5 },
        {
          xPercent: 5,
          ease: "none",
          scrollTrigger: {
            trigger: bandRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );
    }, bandRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={bandRef}
      className="relative overflow-hidden border-y border-[#5ED3D5]/20 bg-[#041423]/75 py-6"
    >
      <div ref={shiftRef} style={{ willChange: "transform" }}>
        <div className="animate-marquee select-none items-center gap-10">
          {[...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-10">
              <span
                className={`font-display text-3xl font-bold tracking-tight sm:text-5xl ${
                  idx % 2 === 0 ? "text-[#EAF4F8]/95" : "text-transparent"
                }`}
                style={
                  idx % 2 !== 0
                    ? { WebkitTextStroke: "1px rgba(94, 211, 213, 0.55)" }
                    : undefined
                }
              >
                {item}
              </span>
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF5A1F]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
