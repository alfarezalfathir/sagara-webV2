"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RovViewer } from "@/components/rov/RovViewer";

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function RovShowcaseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const chamberRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    const chamber = chamberRef.current;
    if (!section || !chamber) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        chamber,
        { scale: 0.9, borderRadius: "24px", y: 36, opacity: 0.6 },
        {
          scale: 1,
          borderRadius: "0px",
          y: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 86%",
            end: "top 22%",
            scrub: 0.75,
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
      className="relative bg-[#020A14] py-14 sm:py-20"
    >
      <div
        ref={chamberRef}
        className="overflow-hidden"
        style={{ willChange: "transform, opacity, border-radius" }}
      >
        <RovViewer />
      </div>
    </section>
  );
}
