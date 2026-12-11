"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { isPreloaderComplete } from "@/components/layout/Preloader";
import { MagneticButton } from "@/components/ui/MagneticButton";
import type { HeroContent } from "@/lib/types";

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

interface HeroSectionProps {
  hero: HeroContent;
}

export function HeroSection({ hero }: HeroSectionProps) {
  const pinRef = useRef<HTMLDivElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const tintRef = useRef<HTMLDivElement>(null);
  const leftScrollRef = useRef<HTMLDivElement>(null);
  const rightScrollRef = useRef<HTMLDivElement>(null);
  const metaScrollRef = useRef<HTMLDivElement>(null);
  const footerScrollRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const pinEl = pinRef.current;
    if (!pinEl) return;

    const ctx = gsap.context(() => {
      // 1. Entrance animation targets ONLY inner `.hero-enter` children (never the scroll-scrubbed wrappers)
      gsap.fromTo(
        ".hero-enter",
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.78,
          stagger: 0.08,
          delay: isPreloaderComplete() ? 0.12 : 1.5,
          ease: "power3.out",
          clearProps: "transform",
        }
      );

      // 2. Pinned underwater dive ScrollTrigger runs on BOTH mobile and desktop
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinEl,
          start: "top top",
          end: () => (window.innerWidth < 768 ? "+=65%" : "+=85%"),
          pin: true,
          scrub: 0.75,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 2,
        },
      });

      tl.fromTo(
        bgLayerRef.current,
        { yPercent: 0, scale: 1 },
        { yPercent: -10, scale: 1.1, ease: "none" },
        0
      )
        .fromTo(
          tintRef.current,
          { opacity: 0.25 },
          { opacity: 0.88, ease: "none" },
          0
        )
        .fromTo(
          metaScrollRef.current,
          { y: 0, opacity: 1 },
          { y: -18, opacity: 0.15, ease: "none" },
          0
        )
        .fromTo(
          leftScrollRef.current,
          { xPercent: 0, opacity: 1 },
          { xPercent: -9, opacity: 0.22, ease: "none" },
          0
        )
        .fromTo(
          rightScrollRef.current,
          { xPercent: 0, opacity: 1 },
          { xPercent: 9, opacity: 0.22, ease: "none" },
          0
        )
        .fromTo(
          footerScrollRef.current,
          { y: 0, opacity: 1 },
          { y: -24, opacity: 0.15, ease: "none" },
          0
        );
    }, pinRef);

    return () => {
      ctx.revert();
    };
  }, []);

  const titleParts = hero.title.trim().split(/\s+/);
  const firstWord = titleParts[0] ?? "SAGARA";
  const restWords =
    titleParts.length > 1 ? titleParts.slice(1).join(" ") : "ITENAS";

  return (
    <section id="mission" className="relative">
      <div
        ref={pinRef}
        className="relative flex h-[100svh] flex-col justify-between overflow-hidden pt-20 pb-14 sm:h-screen sm:pt-28 sm:pb-8"
      >
        {/* Pure Sunlit Underwater Surface Backdrop */}
        <div
          ref={bgLayerRef}
          className="pointer-events-none absolute inset-0"
          style={{ willChange: "transform" }}
        >
          <Image
            src="/images/ocean-surface-waterline.jpg"
            alt=""
            fill
            unoptimized
            loading="eager"
            sizes="100vw"
            className="object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#030C16]/15 via-[#041D34]/28 to-[#020A14]/90" />
        </div>

        {/* Scroll-Driven Underwater Depth Transition Wash */}
        <div
          ref={tintRef}
          style={{ opacity: 0.25, willChange: "opacity" }}
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#084E81]/60 via-[#041D34]/80 to-[#020A14]"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-5 sm:px-8 lg:px-12">
          {/* Top Minimal Coordinate Line */}
          <div ref={metaScrollRef} style={{ willChange: "transform, opacity" }}>
            <div className="hero-enter flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-3 pt-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#EAF4F8]/90 sm:tracking-[0.2em]">
                {hero.badge}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5ED3D5]">
                Itenas Bandung
              </span>
            </div>
          </div>

          {/* Center Clean Display Headline & Subtitle */}
          <div className="my-auto py-4">
            <div ref={leftScrollRef} style={{ willChange: "transform, opacity" }}>
              <h1 className="hero-enter break-words font-display text-[clamp(2.25rem,10.4vw,9.2rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.04em] text-[#EAF4F8] drop-shadow-[0_12px_36px_rgba(2,10,20,0.45)] sm:leading-[0.86]">
                {firstWord}
              </h1>
            </div>

            <div
              ref={rightScrollRef}
              style={{ willChange: "transform, opacity" }}
            >
              <span
                className="hero-enter mt-1 block break-words font-display text-[clamp(2.25rem,10.4vw,9.2rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.04em] text-transparent sm:leading-[0.86]"
                style={{ WebkitTextStroke: "1.5px rgba(234, 244, 248, 0.9)" }}
              >
                {restWords}
              </span>
            </div>

            <div className="hero-enter mt-4 max-w-2xl sm:mt-6">
              <p className="font-serif text-xl italic text-[#5ED3D5] sm:text-2xl">
                “Menjelajah Kedalaman, Membangun Masa Depan”
              </p>
              <p className="mt-2 text-sm font-medium text-[#EAF4F8] sm:text-base">
                {hero.subtitle}
              </p>
              <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-[#EAF4F8]/78 sm:text-sm">
                {hero.description}
              </p>
            </div>
          </div>

          {/* Bottom Clean Action & Telemetry Strip */}
          <div ref={footerScrollRef} style={{ willChange: "transform, opacity" }}>
            <div className="hero-enter flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <MagneticButton>
                  <Link
                    href="/garage/rov-3d"
                    data-cursor="INSPECT"
                    className="inline-flex items-center gap-2 rounded-full bg-[#FF5A1F] px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#030C16] transition-transform hover:scale-[1.03] sm:px-5 sm:py-3 sm:text-xs sm:tracking-[0.16em]"
                  >
                    <span>{hero.ctaPrimaryLabel}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </MagneticButton>

                <MagneticButton strength={0.2}>
                  <Link
                    href="/about"
                    data-cursor="ABOUT"
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#030F1D]/55 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#EAF4F8] backdrop-blur-md transition-colors hover:border-[#5ED3D5] hover:text-[#5ED3D5] sm:px-5 sm:py-3 sm:text-xs sm:tracking-[0.16em]"
                  >
                    <span>{hero.ctaSecondaryLabel}</span>
                    <ArrowDown className="h-3.5 w-3.5" />
                  </Link>
                </MagneticButton>
              </div>

              <div className="hidden items-center gap-6 font-mono text-[10px] uppercase tracking-[0.18em] text-[#9BC2D6] sm:flex">
                <span>100m Depth Rating</span>
                <span>6-DOF Vectored ROV</span>
                <span className="text-[#5ED3D5]">Bandung</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

