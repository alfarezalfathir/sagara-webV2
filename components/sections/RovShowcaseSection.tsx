"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RovViewer } from "@/components/rov/RovViewer";
import { RevealText } from "@/components/ui/RevealText";

gsap.registerPlugin(ScrollTrigger);

export function RovShowcaseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const chamberRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!chamberRef.current) return;
      gsap.fromTo(
        chamberRef.current,
        { scale: 0.96, y: 28, opacity: 0.65 },
        {
          scale: 1,
          y: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            end: "top 30%",
            scrub: 0.8,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="rov-viewer"
      className="relative py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 pb-10 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#5ED3D5]">
              03 · MESOPELAGIC CHAMBER (50M)
            </div>
            <RevealText className="mt-2">
              <h2 className="font-display text-4xl font-bold tracking-tight text-[#EAF4F8] sm:text-5xl lg:text-6xl">
                SAGARA{" "}
                <span className="font-serif font-normal italic text-[#5ED3D5]">
                  Digital Twin
                </span>
              </h2>
            </RevealText>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#9BC2D6]">
            Inspeksi penuh model 3D ROV twin-pontoon Sagara Itenas — pilih
            subsistem di panel kiri atau klik pin langsung pada model.
          </p>
        </div>
      </div>

      <div ref={chamberRef} style={{ willChange: "transform, opacity" }}>
        <RovViewer />
      </div>
    </section>
  );
}
