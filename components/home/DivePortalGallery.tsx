"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { useLanguage } from "@/lib/i18n/useLanguage";
import type { GalleryPost } from "@/lib/types";

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

interface DivePortalGalleryProps {
  posts: GalleryPost[];
}

const ROW_LETTERS = ["D", "I", "V", "E"] as const;
const COLS = 11;

interface ChamberBubble {
  x: number;
  y: number;
  r: number;
  vy: number;
  sway: number;
  phase: number;
  alpha: number;
}

export function DivePortalGallery({ posts }: DivePortalGalleryProps) {
  const { t } = useLanguage();
  const stageRef = useRef<HTMLDivElement>(null);
  const portalCurtainRef = useRef<HTMLDivElement>(null);
  const portalCapsuleRef = useRef<HTMLDivElement>(null);
  const portalLettersRef = useRef<HTMLDivElement>(null);
  const cylinderWrapRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<Array<HTMLDivElement | null>>([]);
  const galleryTrackRef = useRef<HTMLDivElement>(null);
  const depthReadoutRef = useRef<HTMLSpanElement>(null);
  const underwaterCanvasRef = useRef<HTMLCanvasElement>(null);

  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedPost, setSelectedPost] = useState<GalleryPost | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(posts.map((p) => p.category).filter(Boolean))
    );
    return ["All", ...unique];
  }, [posts]);

  const filteredPosts = useMemo(() => {
    if (activeCategory === "All") return posts;
    return posts.filter((p) => p.category === activeCategory);
  }, [posts, activeCategory]);

  // 1. Living Underwater Atmosphere inside the DIVE Chamber (Caustics, God-Rays, Bubbles)
  useEffect(() => {
    const stage = stageRef.current;
    const canvas = underwaterCanvasRef.current;
    if (!stage || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let isMobile = window.innerWidth < 768;
    let scale = isMobile ? 0.5 : 0.75;
    let width = (canvas.width = Math.round((stage.clientWidth || window.innerWidth) * scale));
    let height = (canvas.height = Math.round((stage.clientHeight || window.innerHeight) * scale));
    let isVisible = false;

    const handleResize = () => {
      if (!stage || !canvas) return;
      isMobile = window.innerWidth < 768;
      scale = isMobile ? 0.5 : 0.75;
      width = canvas.width = Math.round((stage.clientWidth || window.innerWidth) * scale);
      height = canvas.height = Math.round((stage.clientHeight || window.innerHeight) * scale);
    };
    window.addEventListener("resize", handleResize);

    const bubbles: ChamberBubble[] = Array.from(
      { length: isMobile ? 18 : 36 },
      (_, i) => ({
        x: ((i * 73) % 100) * 0.01 * width,
        y: ((i * 41) % 100) * 0.01 * height,
        r: 1.2 + (i % 4) * 1.0,
        vy: 0.4 + (i % 4) * 0.3,
        sway: 0.25 + (i % 3) * 0.2,
        phase: i * 0.7,
        alpha: 0.22 + (i % 4) * 0.11,
      })
    );

    let pointerX = -9999;
    let pointerY = -9999;
    let lastScrollY = window.scrollY;
    let scrollSurge = 0;

    const onPointer = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = (e.clientX - rect.left) * scale;
      pointerY = (e.clientY - rect.top) * scale;
    };

    const onScroll = () => {
      const cur = window.scrollY;
      scrollSurge = Math.max(-18, Math.min(18, scrollSurge + (cur - lastScrollY) * 0.14));
      lastScrollY = cur;
    };

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (finePointer) {
      window.addEventListener("pointermove", onPointer, { passive: true });
    }
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) isVisible = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    observer.observe(stage);

    let tick = 0;
    let frameParity = 0;
    let rafId = 0;
    const render = () => {
      if (isVisible && !document.hidden) {
        frameParity += 1;
        if (!isMobile || frameParity % 2 === 1) {
          tick += isMobile ? 1.85 : 1;
          scrollSurge *= 0.91;
          ctx.clearRect(0, 0, width, height);

          // Soft underwater caustic light shafts from upper surface
          for (let r = 0; r < 3; r += 1) {
            const sway = Math.sin(tick * 0.008 + r * 2.1) * 60;
            const xTop = width * (0.2 + r * 0.3) + sway * 0.4;
            const xBot = xTop + sway * 1.3 - 40;

            const grad = ctx.createLinearGradient(xTop, 0, xBot, height);
            grad.addColorStop(0, "rgba(94, 211, 213, 0.11)");
            grad.addColorStop(0.5, "rgba(50, 146, 144, 0.05)");
            grad.addColorStop(1, "rgba(2, 10, 20, 0)");

            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.moveTo(xTop - 55, 0);
            ctx.lineTo(xTop + 55, 0);
            ctx.lineTo(xBot + 170, height);
            ctx.lineTo(xBot - 170, height);
            ctx.closePath();
            ctx.fill();
          }

          // Subtle animated deep-sea caustic shimmer wave lines
          ctx.strokeStyle = "rgba(94, 211, 213, 0.09)";
          ctx.lineWidth = 1.4;
          for (let w = 0; w < 2; w += 1) {
            const base = 110 + w * 95 + Math.sin(tick * 0.015 + w) * 14;
            ctx.beginPath();
            ctx.moveTo(0, base);
            ctx.quadraticCurveTo(
              width * 0.35,
              base + Math.cos(tick * 0.018 + w) * 28,
              width * 0.7,
              base - Math.sin(tick * 0.016 + w) * 24
            );
            ctx.lineTo(width, base + Math.sin(tick * 0.012 + w) * 18);
            ctx.stroke();
          }

          // Specular bubbles reacting to cursor & scroll velocity
          for (const b of bubbles) {
            b.y -= b.vy + scrollSurge * 0.28;
            b.x += Math.sin(tick * 0.015 + b.phase) * b.sway;

            const dx = b.x - pointerX;
            const dy = b.y - pointerY;
            const d2 = dx * dx + dy * dy;
            if (d2 > 1 && d2 < 12000) {
              const dist = Math.sqrt(d2);
              const push = ((110 - dist) / 110) * 1.5;
              b.x += (dx / dist) * push;
              b.y += (dy / dist) * push;
            }

            if (b.y < -12) b.y = height + 12;
            if (b.y > height + 12) b.y = -12;
            if (b.x < -12) b.x = width + 12;
            if (b.x > width + 12) b.x = -12;

            ctx.strokeStyle = `rgba(94, 211, 213, ${b.alpha})`;
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
            ctx.stroke();

            if (b.r > 3.2) {
              ctx.fillStyle = `rgba(234, 244, 248, ${Math.min(0.8, b.alpha * 1.5)})`;
              ctx.beginPath();
              ctx.arc(b.x - b.r * 0.35, b.y - b.r * 0.35, b.r * 0.26, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      if (finePointer) {
        window.removeEventListener("pointermove", onPointer);
      }
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // 2. Unified GSAP ScrollTrigger Pin (Active on BOTH Mobile & Desktop)
  useIsomorphicLayoutEffect(() => {
    const stage = stageRef.current;
    const curtain = portalCurtainRef.current;
    const capsule = portalCapsuleRef.current;
    const portalLetters = portalLettersRef.current;
    const cylWrap = cylinderWrapRef.current;
    const track = galleryTrackRef.current;

    if (!stage || !curtain || !capsule || !cylWrap || !track) return;

    const ctx = gsap.context(() => {
      const isMobile = window.innerWidth < 768;
      const trackWidth = Math.max(window.innerWidth * 0.85, track.scrollWidth);
      const totalScrollPx = Math.round(
        trackWidth + window.innerHeight * (isMobile ? 1.35 : 2.1)
      );

      gsap.set(curtain, { opacity: 1 });
      gsap.set(capsule, { scale: 1 });
      if (portalLetters) gsap.set(portalLetters, { scaleX: 1, opacity: 1 });
      gsap.set(cylWrap, { scale: 0.78, opacity: 0.35 });
      gsap.set(track, { x: window.innerWidth * (isMobile ? 0.96 : 0.92) });
      rowRefs.current.forEach((row, idx) => {
        if (row) gsap.set(row, { xPercent: idx % 2 === 0 ? 3 : -3 });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: () => `+=${totalScrollPx}`,
          pin: true,
          scrub: 0.85,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 1,
          onUpdate: (self) => {
            if (depthReadoutRef.current) {
              const m = (85 + self.progress * 13).toFixed(1);
              depthReadoutRef.current.textContent = `${m}M`;
            }
          },
        },
      });

      if (portalLetters) {
        tl.to(
          portalLetters,
          { scaleX: 3.6, opacity: 0, duration: 0.09, ease: "power2.in" },
          0
        );
      }
      tl.to(
        capsule,
        { scale: isMobile ? 9 : 10.5, duration: 0.14, ease: "power2.in" },
        0
      )
        .to(curtain, { opacity: 0, duration: 0.04, ease: "none" }, 0.11)
        .to(
          cylWrap,
          { scale: 1, opacity: 1, duration: 0.14, ease: "power2.out" },
          0.02
        );

      tl.to(
        track,
        {
          x: () => -(track.scrollWidth + (isMobile ? 80 : 120)),
          duration: 0.76,
          ease: "none",
        },
        0.12
      );

      rowRefs.current.forEach((row, idx) => {
        if (!row) return;
        tl.to(
          row,
          {
            xPercent: idx % 2 === 0 ? -3 : 3,
            duration: 0.76,
            ease: "none",
          },
          0.12
        );
      });

      tl.to(
        cylWrap,
        { scale: 0.78, opacity: 0.35, duration: 0.14, ease: "power2.in" },
        0.86
      )
        .to(curtain, { opacity: 1, duration: 0.04, ease: "none" }, 0.87)
        .to(
          capsule,
          { scale: 1, duration: 0.13, ease: "power2.out" },
          0.87
        );

      if (portalLetters) {
        tl.to(
          portalLetters,
          { scaleX: 1, opacity: 1, duration: 0.09, ease: "power2.out" },
          0.91
        );
      }
    }, stageRef);

    const refreshRaf = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(refreshRaf);
      ctx.revert();
    };
  }, [filteredPosts.length]);

  useEffect(() => {
    if (!selectedPost) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedPost(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedPost]);

  return (
    <section id="gallery" className="relative">
      {/* Dedicated Single-Child Pin Wrapper (Isolates GSAP pin-spacer from React Activity & AnimatePresence) */}
      <div className="relative">
        <div
          ref={stageRef}
          className="relative h-[100svh] w-full overflow-hidden bg-[#020A14] md:h-screen"
        >
          {/* Underwater Caustics, Light Shafts & Specular Bubbles Canvas */}
          <canvas
            ref={underwaterCanvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[15] h-full w-full"
          />

          {/* Top Floating Chamber HUD & Category Filter */}
          <div className="pointer-events-none absolute inset-x-0 top-16 z-30 mx-auto flex max-w-7xl flex-col items-start gap-2.5 px-4 sm:top-20 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5">
              <span
                ref={depthReadoutRef}
                className="border border-[#FF5A1F]/40 bg-[#030F1D]/80 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.16em] text-[#FF5A1F] sm:px-3"
              >
                85.0m
              </span>
              <h2 className="font-display text-sm font-bold tracking-tight text-[#EAF4F8] sm:text-base">
                {t.home.galleryTitle}
              </h2>
              <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-[#5ED3D5] sm:inline">
                {t.home.galleryArchiveTag}
              </span>
              <Link
                href="/activities"
                data-cursor="LOGS"
                className="pointer-events-auto inline-flex items-center gap-1 border border-white/15 bg-[#030F1D]/75 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-[#EAF4F8] transition-colors hover:border-[#5ED3D5] hover:text-[#5ED3D5] sm:text-[10px]"
              >
                <span>{t.home.allActivities}</span>
                <ArrowUpRight className="h-3 w-3 text-[#FF5A1F]" />
              </Link>
            </div>

            <div className="no-scrollbar pointer-events-auto flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-full border border-white/15 bg-[#030F1D]/80 p-1 backdrop-blur-md sm:flex-wrap sm:gap-1.5 sm:p-1.5">
              {categories.map((category) => {
                const isActive = category === activeCategory;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`relative shrink-0 rounded-full px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] transition-colors sm:px-3.5 sm:text-[10px] sm:tracking-[0.14em] ${
                      isActive
                        ? "font-semibold text-[#030C16]"
                        : "text-[#9BC2D6] hover:text-[#EAF4F8]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="diveGalleryCat"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#FF5A1F]"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* LAYER 1 (z-10): Full-Height Tall Condensed 3D Cylindrical D-I-V-E Matrix */}
          <div
            className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center overflow-hidden"
            style={{ perspective: "960px" }}
          >
            <div
              ref={cylinderWrapRef}
              className="flex h-[84svh] w-[108vw] flex-col justify-between py-2 md:h-[94vh]"
              style={{
                transformStyle: "preserve-3d",
                willChange: "transform, opacity",
              }}
            >
              {ROW_LETTERS.map((letter, rowIdx) => (
                <div
                  key={letter}
                  ref={(el) => {
                    rowRefs.current[rowIdx] = el;
                  }}
                  className="grid grid-cols-5 items-center md:grid-cols-11"
                  style={{ transformStyle: "preserve-3d", willChange: "transform" }}
                >
                  {Array.from({ length: COLS }).map((_, colIdx) => {
                    const centerOffset = colIdx - (COLS - 1) / 2;
                    const norm = Math.abs(centerOffset) / 5;
                    const rotY = centerOffset * -7.5;
                    const transZ = -(centerOffset * centerOffset) * 4.5;
                    const scaleY = 1 + norm * 0.22;
                    const opacity = 0.58 + norm * 0.42;
                    const mobileHiddenClass =
                      colIdx < 3 || colIdx > 7 ? "hidden md:block" : "";

                    return (
                      <div
                        key={`${rowIdx}-${colIdx}`}
                        style={{
                          transform: `rotateY(${rotY}deg) translateZ(${transZ}px) scaleY(${scaleY})`,
                          opacity,
                        }}
                        className={`${mobileHiddenClass} select-none text-center font-condensed text-[clamp(4.4rem,19vh,14.5rem)] uppercase leading-[0.82] tracking-[-0.02em] md:text-[clamp(5.4rem,20.5vh,14.5rem)]`}
                      >
                        <span
                          className={
                            rowIdx === 2 && colIdx === 5
                              ? "text-[#FF5A1F]"
                              : norm >= 0.4
                                ? "text-[#5ED3D5]"
                                : "text-[#329290]"
                          }
                        >
                          {letter}
                        </span>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* LAYER 2 (z-20): Horizontal Scroll-Scrubbed Staggered Gallery Parade */}
          <div className="relative z-20 flex h-full items-center overflow-hidden pt-16 sm:pt-12">
            {filteredPosts.length === 0 ? (
              <div className="mx-auto rounded-full border border-[#5ED3D5]/25 bg-[#030C16]/85 px-6 py-3 font-mono text-xs uppercase tracking-[0.18em] text-[#7CAFDF]">
                {t.home.emptyCategory}
              </div>
            ) : (
              <div
                ref={galleryTrackRef}
                className="flex items-center gap-[8vw] pr-[18vw] md:gap-[10vw]"
                style={{ willChange: "transform" }}
              >
                {filteredPosts.map((post, idx) => {
                  const staggerClass =
                    idx % 2 === 0
                      ? "-translate-y-7 md:-translate-y-14"
                      : "translate-y-8 md:translate-y-16";
                  const overlapLetter = ROW_LETTERS[idx % ROW_LETTERS.length];

                  return (
                    <article
                      key={post.id}
                      className={`relative w-[78vw] max-w-[340px] shrink-0 md:w-[42vw] md:max-w-[580px] ${staggerClass}`}
                    >
                      <button
                        type="button"
                        data-cursor="VIEW"
                        onClick={() => setSelectedPost(post)}
                        className="group relative block w-full text-left"
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#5ED3D5]/55 bg-[#04182B] shadow-[0_28px_80px_rgba(2,10,20,0.92)] transition-all duration-300 group-hover:scale-[1.03] group-hover:border-[#FF5A1F]">
                          <Image
                            src={post.imageUrl}
                            alt={post.title}
                            fill
                            unoptimized
                            sizes="(max-width: 768px) 82vw, 46vw"
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#020A14]/85 text-[#5ED3D5] transition-colors group-hover:bg-[#FF5A1F] group-hover:text-[#020A14]">
                            <ArrowUpRight className="h-4 w-4" />
                          </span>
                        </div>

                        {/* Signature 3D Depth-Interleaved Foreground Condensed Letter */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -bottom-5 -right-2 select-none font-condensed text-6xl leading-none text-[#5ED3D5] drop-shadow-[0_12px_24px_rgba(2,10,20,0.9)] transition-colors group-hover:text-[#FF5A1F] md:-bottom-8 md:-right-4 md:text-8xl"
                        >
                          {overlapLetter}
                        </span>

                        <div className="mt-3 flex items-baseline justify-between gap-3 rounded-lg bg-[#020A14]/92 px-3 py-1.5">
                          <h3 className="truncate font-display text-sm font-bold text-[#EAF4F8] transition-colors group-hover:text-[#FF5A1F] md:text-base">
                            {post.title}
                          </h3>
                          <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.14em] text-[#5ED3D5] md:text-[10px] md:tracking-[0.16em]">
                            {post.category} / {String(idx + 1).padStart(2, "0")}
                          </span>
                        </div>
                      </button>
                    </article>
                  );
                })}
              </div>
            )}
          </div>

          {/* LAYER 3 (z-40): Seamless Deep-Ocean Portal Entry & Exit Morph */}
          <div
            ref={portalCurtainRef}
            className="pointer-events-none absolute inset-0 z-40 flex items-center justify-center bg-[#020A14]"
            style={{ willChange: "opacity" }}
          >
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 68% 60% at 50% 50%, rgba(8, 78, 129, 0.58) 0%, rgba(50, 146, 144, 0.2) 38%, rgba(2, 10, 20, 0.96) 76%, #020A14 100%)",
              }}
            />

            <div className="pointer-events-none absolute h-[58vh] w-[58vh] rounded-full border border-[#5ED3D5]/12 sm:h-[74vh] sm:w-[74vh]" />
            <div className="pointer-events-none absolute h-[76vh] w-[76vh] rounded-full border border-[#7CAFDF]/10 sm:h-[92vh] sm:w-[92vh]" />

            <div className="absolute inset-x-0 top-16 px-5 text-center sm:top-20">
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#5ED3D5]/85">
                {t.home.portalEyebrowPrefix} · {posts.length}{" "}
                {t.home.portalPhotoUnit}
              </div>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#EAF4F8] sm:text-4xl">
                {t.home.portalTitleLead}{" "}
                <span className="font-serif font-normal italic text-[#5ED3D5]">
                  {t.home.portalTitleItalic}
                </span>
              </h2>
            </div>

            <div
              ref={portalCapsuleRef}
              className="liquid-glass relative flex h-[46vh] w-[150px] items-center justify-center rounded-full p-2.5 shadow-[0_0_95px_rgba(2,10,20,0.92)] sm:h-[56vh] sm:w-[196px] sm:p-3 lg:w-[232px]"
              style={{
                transformOrigin: "center center",
                willChange: "transform",
              }}
            >
              <div className="pointer-events-none absolute inset-2.5 rounded-full border border-white/25 bg-[#020A14]/92 sm:inset-3" />
              <div
                ref={portalLettersRef}
                className="relative z-10 flex flex-col items-center justify-center gap-0.5 select-none font-condensed text-[clamp(2.8rem,8.8vh,5.4rem)] leading-[0.86] tracking-tight sm:text-[clamp(3.3rem,10vh,5.5rem)]"
                style={{ willChange: "transform, opacity" }}
              >
                <span className="text-[#5ED3D5]">D</span>
                <span className="text-[#7CAFDF]">I</span>
                <span className="text-[#FF5A1F]">V</span>
                <span className="text-[#5ED3D5]">E</span>
              </div>
            </div>

            <div className="absolute inset-x-0 bottom-7 px-5 text-center sm:bottom-9">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9BC2D6]/85">
                {t.home.portalCue}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPost(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#020A14]/92 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#5ED3D5]/25 bg-[#04182B]"
            >
              <div className="flex items-center justify-between border-b border-[#5ED3D5]/15 px-4 py-3.5 sm:px-6 sm:py-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#5ED3D5]">
                  {selectedPost.category}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedPost(null)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#5ED3D5]/25 text-[#EAF4F8] transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
                  aria-label={t.home.closeLightbox}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative aspect-[16/10] w-full bg-[#030C16]">
                <Image
                  src={selectedPost.imageUrl}
                  alt={selectedPost.title}
                  fill
                  unoptimized
                  sizes="90vw"
                  className="object-contain"
                />
              </div>

              <div className="border-t border-[#5ED3D5]/15 p-4 sm:p-6">
                <h3 className="font-display text-xl font-bold text-[#EAF4F8]">
                  {selectedPost.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#9BC2D6]">
                  {selectedPost.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

