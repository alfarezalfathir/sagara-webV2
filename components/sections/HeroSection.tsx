"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import type { HeroContent } from "@/lib/types";

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  hero: HeroContent;
}

export function HeroSection({ hero }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const waterlineRef = useRef<HTMLDivElement>(null);
  const horizonBandRef = useRef<HTMLDivElement>(null);
  const tintRef = useRef<HTMLDivElement>(null);
  const leftWordRef = useRef<HTMLDivElement>(null);
  const rightWordRef = useRef<HTMLDivElement>(null);
  const bottomStripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Timed smoothly right after ~1.9s cinematic Preloader curtain lift
      gsap.from(".hero-enter", {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        delay: 1.92,
        ease: "power3.out",
        clearProps: "transform",
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=115%",
          pin: true,
          scrub: 0.85,
          anticipatePin: 1,
        },
      });

      tl.to(
        waterlineRef.current,
        {
          yPercent: -24,
          scale: 1.12,
          opacity: 0.25,
          ease: "none",
        },
        0
      )
        .to(
          horizonBandRef.current,
          {
            yPercent: -52,
            scale: 1.08,
            ease: "none",
          },
          0
        )
        .to(
          tintRef.current,
          {
            opacity: 0.85,
            ease: "none",
          },
          0
        )
        .to(
          leftWordRef.current,
          {
            xPercent: -12,
            opacity: 0.25,
            ease: "none",
          },
          0
        )
        .to(
          rightWordRef.current,
          {
            xPercent: 12,
            opacity: 0.25,
            ease: "none",
          },
          0
        )
        .to(
          bottomStripRef.current,
          {
            y: -28,
            opacity: 0.18,
            ease: "none",
          },
          0
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const titleParts = hero.title.trim().split(/\s+/);
  const firstWord = titleParts[0] ?? "SAGARA";
  const restWords =
    titleParts.length > 1 ? titleParts.slice(1).join(" ") : "ITENAS";

  return (
    <section
      ref={sectionRef}
      id="mission"
      className="relative flex h-screen flex-col justify-between overflow-hidden pt-24 pb-8 sm:pt-28"
    >
      {/* Sunlit Underwater Surface Ceiling & God-Rays Backdrop */}
      <div
        ref={waterlineRef}
        className="pointer-events-none absolute inset-0"
        style={{ willChange: "transform, opacity" }}
      >
        <Image
          src="/images/ocean-surface-waterline.jpg"
          alt=""
          fill
          unoptimized
          priority
          sizes="100vw"
          className="object-cover object-top opacity-95"
        />
        {/* Lighter top gradient so sunlit ocean ceiling & god-rays shine vividly, dark bottom for crisp text legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#7CAFDF]/15 via-[#084E81]/30 to-[#030C16]/80" />
      </div>

      {/* Central Luminous Underwater Caustic Horizon */}
      <div
        ref={horizonBandRef}
        className="pointer-events-none absolute inset-x-0 top-[42%] z-0 overflow-hidden"
        style={{ willChange: "transform" }}
      >
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#5ED3D5] to-transparent opacity-75" />
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="animate-wave-slow -mt-4 h-16 w-[115%] text-[#5ED3D5]/28 sm:h-24"
          fill="currentColor"
        >
          <path d="M0,48 C240,95 480,5 720,48 C960,90 1200,15 1440,52 L1440,120 L0,120 Z" />
        </svg>
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="animate-wave-fast -mt-12 h-16 w-[115%] text-[#329290]/35 sm:h-24"
          fill="currentColor"
        >
          <path d="M0,62 C320,12 640,104 960,54 C1200,18 1340,74 1440,48 L1440,120 L0,120 Z" />
        </svg>
      </div>

      {/* Scroll-Driven Deep Ocean Submersion Wash */}
      <div
        ref={tintRef}
        style={{ opacity: 0.12 }}
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#084E81] via-[#052946] to-[#030C16]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-5 sm:px-8 lg:px-12">
        {/* Top Razor-Thin Maritime Coordinate Hairline */}
        <div className="hero-enter flex flex-wrap items-center justify-between gap-3 border-b border-[#EAF4F8]/30 pb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[#EAF4F8]">
          <span className="inline-flex items-center gap-2.5 drop-shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#FF5A1F]" />
            {hero.badge}
          </span>
          <span className="hidden text-[#EAF4F8]/90 md:inline">
            6.8975° S — 107.6358° E
          </span>
          <span className="text-[#5ED3D5]">00.0M OCEAN SURFACE</span>
        </div>

        {/* Center Split-Horizon Typography */}
        <div className="my-auto py-4">
          <div
            ref={leftWordRef}
            className="hero-enter"
            style={{ willChange: "transform, opacity" }}
          >
            <h1 className="font-display text-[clamp(3.6rem,13.5vw,11.2rem)] font-extrabold uppercase leading-[0.84] tracking-[-0.045em] text-[#EAF4F8] drop-shadow-[0_12px_36px_rgba(3,12,22,0.55)]">
              {firstWord}
            </h1>
          </div>

          <div
            ref={rightWordRef}
            className="hero-enter mt-2 flex items-baseline justify-between gap-4"
            style={{ willChange: "transform, opacity" }}
          >
            <span
              className="block font-display text-[clamp(3.6rem,13.5vw,11.2rem)] font-extrabold uppercase leading-[0.84] tracking-[-0.045em] text-transparent drop-shadow-[0_8px_28px_rgba(3,12,22,0.45)]"
              style={{ WebkitTextStroke: "1.5px rgba(234, 244, 248, 0.92)" }}
            >
              {restWords}
            </span>
            <span className="hidden font-serif text-2xl italic text-[#EAF4F8] drop-shadow-sm lg:block xl:text-3xl">
              “Menjelajah Kedalaman, Membangun Masa Depan”
            </span>
          </div>
        </div>

        {/* Bottom Unboxed 3-Column Architectural Strip */}
        <div
          ref={bottomStripRef}
          className="hero-enter grid gap-6 border-t border-[#5ED3D5]/30 pt-5 lg:grid-cols-12 lg:items-center"
          style={{ willChange: "transform, opacity" }}
        >
          <div className="lg:col-span-5">
            <p className="font-serif text-lg italic text-[#5ED3D5] sm:text-xl">
              {hero.subtitle}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#EAF4F8]/90 sm:text-sm">
              {hero.description}
            </p>
          </div>

          <div className="flex justify-start lg:col-span-3 lg:justify-center">
            <MagneticButton strength={0.3}>
              <a
                href="#philosophy"
                data-cursor="DIVE"
                className="group flex h-20 w-20 flex-col items-center justify-center rounded-full border border-[#5ED3D5]/55 bg-[#084E81]/50 font-mono text-[10px] uppercase tracking-[0.18em] text-[#EAF4F8] transition-colors hover:border-[#FF5A1F] hover:bg-[#FF5A1F] hover:text-[#030C16]"
              >
                <span>DIVE</span>
                <ArrowDown className="mt-1 h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
              </a>
            </MagneticButton>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 lg:col-span-4 lg:justify-end">
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7CAFDF]">
              <div>DEPTH RATING · 100M</div>
              <div className="mt-1 text-[#EAF4F8]">PROPULSION · 6-DOF</div>
            </div>

            <MagneticButton>
              <a
                href="#rov-viewer"
                data-cursor="INSPECT"
                className="inline-flex items-center gap-2 rounded-full bg-[#FF5A1F] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#030C16] transition-transform hover:scale-[1.03]"
              >
                <span>{hero.ctaPrimaryLabel}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
