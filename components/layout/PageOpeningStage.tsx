"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown } from "lucide-react";
import { isPreloaderComplete } from "./Preloader";

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export interface PageOpeningStageProps {
  eyebrow: string;
  titleLead: string;
  titleItalic: string;
  description: string;
  metaLeft: { label: string; value: string };
  metaCenter: { label: string; value: string };
  scrollAnchor: { label: string; action: string; href: string };
  fadeToClass?: string;
}

export function PageOpeningStage({
  eyebrow,
  titleLead,
  titleItalic,
  description,
  metaLeft,
  metaCenter,
  scrollAnchor,
  fadeToClass = "to-[#031222]",
}: PageOpeningStageProps) {
  const stageRef = useRef<HTMLElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const stage = stageRef.current;
    const textWrap = heroTextRef.current;
    if (!stage || !textWrap) return;

    const ctx = gsap.context(() => {
      const enterDelay = isPreloaderComplete() ? 0.08 : 1.35;

      gsap.fromTo(
        ".opening-enter",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.08,
          delay: enterDelay,
          ease: "power3.out",
          clearProps: "transform",
        }
      );

      gsap.fromTo(
        ".opening-divider",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.75,
          delay: enterDelay + 0.14,
          ease: "power2.out",
          transformOrigin: "left center",
        }
      );

      gsap.fromTo(
        ".opening-meta",
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.07,
          delay: enterDelay + 0.2,
          ease: "power3.out",
          clearProps: "transform",
        }
      );

      gsap.fromTo(
        textWrap,
        { y: 0, opacity: 1 },
        {
          y: -36,
          opacity: 0.25,
          ease: "none",
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, stageRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={stageRef}
      className={`flex min-h-[100svh] flex-col justify-between bg-gradient-to-b from-transparent via-[#04182B]/20 ${fadeToClass} px-5 pt-28 pb-10 sm:px-8 sm:pt-32 sm:pb-14 lg:px-12`}
    >
      <div
        ref={heroTextRef}
        className="mx-auto my-auto w-full max-w-7xl py-8"
        style={{ willChange: "transform, opacity" }}
      >
        <div className="opening-enter font-mono text-[11px] uppercase tracking-[0.2em] text-[#5ED3D5]">
          {eyebrow}
        </div>
        <h1 className="opening-enter mt-4 font-display text-4xl font-extrabold tracking-tight text-[#EAF4F8] sm:text-6xl lg:text-7xl">
          {titleLead}{" "}
          <span className="font-serif font-normal italic text-[#5ED3D5]">
            {titleItalic}
          </span>
        </h1>
        <p className="opening-enter mt-5 max-w-2xl text-sm leading-relaxed text-[#EAF4F8]/85 sm:text-base lg:text-lg">
          {description}
        </p>
      </div>

      <div className="mx-auto w-full max-w-7xl">
        <div className="opening-divider h-px w-full bg-[#5ED3D5]/25" />

        <div className="grid gap-6 pt-6 sm:grid-cols-3">
          <div className="opening-meta">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7CAFDF]">
              {metaLeft.label}
            </div>
            <div className="mt-1.5 text-sm font-medium text-[#EAF4F8]">
              {metaLeft.value}
            </div>
          </div>

          <div className="opening-meta">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7CAFDF]">
              {metaCenter.label}
            </div>
            <div className="mt-1.5 text-sm font-medium text-[#EAF4F8]">
              {metaCenter.value}
            </div>
          </div>

          <div className="opening-meta flex items-end justify-between sm:justify-end">
            <a
              href={scrollAnchor.href}
              data-cursor="SCROLL"
              className="group inline-flex items-center gap-3 text-left sm:text-right"
            >
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5ED3D5]">
                  {scrollAnchor.label}
                </div>
                <div className="mt-1 text-sm font-medium text-[#EAF4F8] transition-colors group-hover:text-[#5ED3D5]">
                  {scrollAnchor.action}
                </div>
              </div>
              <ArrowDown className="h-4 w-4 text-[#FF5A1F] transition-transform duration-300 group-hover:translate-y-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

