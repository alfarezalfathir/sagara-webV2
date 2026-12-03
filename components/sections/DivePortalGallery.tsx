"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import type { GalleryPost } from "@/lib/types";

gsap.registerPlugin(ScrollTrigger);

interface DivePortalGalleryProps {
  posts: GalleryPost[];
  source: "supabase" | "fallback";
}

const ROW_LETTERS = ["D", "I", "V", "E"] as const;
const COLS = 11;

export function DivePortalGallery({ posts, source }: DivePortalGalleryProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const portalCurtainRef = useRef<HTMLDivElement>(null);
  const portalCapsuleRef = useRef<HTMLDivElement>(null);
  const portalLettersRef = useRef<HTMLDivElement>(null);
  const curvedWallRef = useRef<HTMLDivElement>(null);
  const galleryTrackRef = useRef<HTMLDivElement>(null);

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

  // Unified GSAP ScrollTrigger Pinned Sequence:
  // 1) Portal Dive-In (0..0.14) -> 2) Horizontal Staggered Gallery Parade over Curved 3D DIVE Wall (0.14..0.86) -> 3) Portal Exit (0.86..1.0)
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const stage = stageRef.current;
      const curtain = portalCurtainRef.current;
      const capsule = portalCapsuleRef.current;
      const portalLetters = portalLettersRef.current;
      const curvedWall = curvedWallRef.current;
      const track = galleryTrackRef.current;

      if (!stage || !curtain || !capsule || !track) return;

      const getDistance = () =>
        Math.max(window.innerWidth * 1.4, track.scrollWidth + window.innerWidth * 0.95);

      const totalScrollPx = () => Math.round(getDistance() + window.innerHeight * 1.5);

      // Reset starting positions cleanly before building timeline
      gsap.set(curtain, { opacity: 1, pointerEvents: "none" });
      gsap.set(capsule, { scale: 1 });
      if (portalLetters) gsap.set(portalLetters, { opacity: 1, scale: 1 });
      gsap.set(track, { x: window.innerWidth * 0.92 });
      if (curvedWall) gsap.set(curvedWall, { xPercent: 3 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: () => `+=${totalScrollPx()}`,
          pin: true,
          scrub: 0.9,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Phase 1 (0 -> 0.14): Portal capsule zooms open to plunge inside dark chamber
      if (portalLetters) {
        tl.to(
          portalLetters,
          { opacity: 0, scale: 1.4, duration: 0.08, ease: "power1.in" },
          0
        );
      }
      tl.to(
        capsule,
        { scale: 11, duration: 0.14, ease: "power2.in" },
        0
      ).to(
        curtain,
        { opacity: 0, duration: 0.04, ease: "none" },
        0.11
      );

      // Phase 2 (0.12 -> 0.88): Gallery photos scrub smoothly horizontally across the curved DIVE wall
      tl.to(
        track,
        {
          x: () => -(track.scrollWidth + 140),
          duration: 0.76,
          ease: "none",
        },
        0.12
      );

      if (curvedWall) {
        tl.to(
          curvedWall,
          {
            xPercent: -3,
            duration: 0.76,
            ease: "none",
          },
          0.12
        );
      }

      // Phase 3 (0.88 -> 1.0): Smooth portal dive-out back into deep-sea color
      tl.to(
        curtain,
        { opacity: 1, duration: 0.04, ease: "none" },
        0.87
      ).to(
        capsule,
        { scale: 1, duration: 0.13, ease: "power2.out" },
        0.87
      );
      if (portalLetters) {
        tl.to(
          portalLetters,
          { opacity: 1, scale: 1, duration: 0.08, ease: "power1.out" },
          0.92
        );
      }

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    });

    return () => {
      mm.revert();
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
      {/* DESKTOP: Single Unified Pinned Portal + Curved 3D DIVE Wall + Horizontal Scroll Gallery */}
      <div
        ref={stageRef}
        className="relative hidden h-screen w-full overflow-hidden bg-[#020810] md:block"
      >
        {/* Top Floating Header & Category Filter Inside Chamber */}
        <div className="absolute inset-x-0 top-20 z-30 mx-auto flex max-w-7xl items-center justify-between px-8 lg:px-12">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#5ED3D5]">
              90M · MISSION ARCHIVE ·{" "}
              {source === "supabase" ? "LIVE SUPABASE" : "SAMPLE ARCHIVE"}
            </div>
            <h2 className="mt-1 font-display text-xl font-bold text-[#EAF4F8]">
              Galeri{" "}
              <span className="font-serif font-normal italic text-[#5ED3D5]">
                Riset &amp; Ekspedisi
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5 rounded-full border border-[#5ED3D5]/25 bg-[#030C16]/85 p-1.5 backdrop-blur-md">
            {categories.map((category) => {
              const isActive = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-full px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                    isActive
                      ? "text-[#030C16] font-semibold"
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

        {/* LAYER 1 (z-10): Full-Screen 3D Concave Cylindrical D-I-V-E Typographic Wall */}
        <div
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center overflow-hidden"
          style={{ perspective: "1050px" }}
        >
          <div
            ref={curvedWallRef}
            className="w-[106vw] space-y-1"
            style={{ transformStyle: "preserve-3d", willChange: "transform" }}
          >
            {ROW_LETTERS.map((letter, rowIdx) => (
              <div
                key={letter}
                className="grid grid-cols-11 items-center"
                style={{ transformStyle: "preserve-3d" }}
              >
                {Array.from({ length: COLS }).map((_, colIdx) => {
                  const centerOffset = colIdx - (COLS - 1) / 2; // -5 .. +5
                  const rotY = centerOffset * -7.2;
                  const transZ = -(centerOffset * centerOffset) * 5.2;
                  const scaleVal = 1 + Math.abs(centerOffset) * 0.036;
                  const isOrange = (rowIdx + colIdx) % 7 === 0;

                  return (
                    <div
                      key={`${rowIdx}-${colIdx}`}
                      style={{
                        transform: `rotateY(${rotY}deg) translateZ(${transZ}px) scale(${scaleVal})`,
                      }}
                      className="select-none text-center font-display text-[clamp(4.8rem,10.5vw,9.6rem)] font-extrabold leading-[0.83] tracking-tighter"
                    >
                      <span
                        className={
                          isOrange
                            ? "text-[#FF5A1F]"
                            : colIdx % 2 === 0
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
        <div className="relative z-20 flex h-full items-center overflow-hidden pt-16">
          {filteredPosts.length === 0 ? (
            <div className="mx-auto rounded-full border border-[#5ED3D5]/25 bg-[#030C16]/85 px-6 py-3 font-mono text-xs uppercase tracking-[0.18em] text-[#7CAFDF]">
              BELUM ADA DOKUMENTASI PADA KATEGORI INI.
            </div>
          ) : (
            <div
              ref={galleryTrackRef}
              className="flex items-center gap-[9vw] pr-[20vw]"
              style={{ willChange: "transform" }}
            >
              {filteredPosts.map((post, idx) => {
                const staggerClass =
                  idx % 2 === 0 ? "-translate-y-12" : "translate-y-16";

                return (
                  <article
                    key={post.id}
                    className={`w-[44vw] max-w-[600px] shrink-0 ${staggerClass}`}
                  >
                    <button
                      type="button"
                      data-cursor="VIEW"
                      onClick={() => setSelectedPost(post)}
                      className="group block w-full text-left"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border-2 border-[#5ED3D5]/55 bg-[#04182B] shadow-[0_24px_70px_rgba(2,8,16,0.9)] transition-all duration-300 group-hover:scale-[1.03] group-hover:border-[#FF5A1F]">
                        <Image
                          src={post.imageUrl}
                          alt={post.title}
                          fill
                          unoptimized
                          sizes="50vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#020810]/85 text-[#5ED3D5] transition-colors group-hover:bg-[#FF5A1F] group-hover:text-[#020810]">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>

                      <div className="mt-3 flex items-baseline justify-between gap-4 bg-[#020810]/85 px-2 py-1.5 backdrop-blur-sm">
                        <h3 className="truncate font-display text-base font-bold text-[#EAF4F8] transition-colors group-hover:text-[#FF5A1F]">
                          {post.title}
                        </h3>
                        <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-[#5ED3D5]">
                          {post.category} · FIG. {String(idx + 1).padStart(2, "0")}
                        </span>
                      </div>
                    </button>
                  </article>
                );
              })}
            </div>
          )}
        </div>

        {/* LAYER 3 (z-40): Smooth Portal Dive-In / Dive-Out Curtain (No Brick Grid!) */}
        <div
          ref={portalCurtainRef}
          className="pointer-events-none absolute inset-0 z-40 flex items-center justify-center bg-gradient-to-b from-[#04182B] via-[#084E81] to-[#04182B]"
          style={{ willChange: "opacity" }}
        >
          <div className="absolute inset-x-0 top-24 flex justify-center font-mono text-[11px] uppercase tracking-[0.24em] text-[#5ED3D5]">
            SCROLL TO ENTER · MISSION ARCHIVE (90M)
          </div>

          <div
            ref={portalCapsuleRef}
            className="relative flex h-[62vh] w-[220px] items-center justify-center rounded-full border-2 border-[#5ED3D5]/55 bg-[#020810] shadow-[0_0_90px_rgba(2,8,16,0.85)] lg:w-[260px]"
            style={{
              transformOrigin: "center center",
              willChange: "transform",
            }}
          >
            <div className="pointer-events-none absolute inset-3 rounded-full border border-dashed border-[#5ED3D5]/30" />
            <div
              ref={portalLettersRef}
              className="flex flex-col items-center gap-1 select-none font-display text-5xl font-extrabold leading-none tracking-tight lg:text-6xl"
              style={{ willChange: "transform, opacity" }}
            >
              <span className="text-[#5ED3D5]">D</span>
              <span className="text-[#7CAFDF]">I</span>
              <span className="text-[#FF5A1F]">V</span>
              <span className="text-[#5ED3D5]">E</span>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE (< 768px): Clean Responsive Vertical Gallery */}
      <div className="bg-[#020810] px-5 py-20 text-[#EAF4F8] md:hidden">
        <div className="mb-8">
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#5ED3D5]">
            90M · MISSION ARCHIVE ·{" "}
            {source === "supabase" ? "LIVE SUPABASE" : "SAMPLE ARCHIVE"}
          </div>
          <h2 className="mt-2 font-display text-3xl font-bold">
            Galeri{" "}
            <span className="font-serif font-normal italic text-[#5ED3D5]">
              Riset &amp; Ekspedisi
            </span>
          </h2>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {categories.map((category) => {
              const isActive = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] ${
                    isActive
                      ? "bg-[#FF5A1F] font-semibold text-[#030C16]"
                      : "border border-[#5ED3D5]/25 text-[#9BC2D6]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-8">
          {filteredPosts.map((post, idx) => (
            <button
              key={post.id}
              type="button"
              onClick={() => setSelectedPost(post)}
              className="block w-full text-left"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#5ED3D5]/30 bg-[#04182B]">
                <Image
                  src={post.imageUrl}
                  alt={post.title}
                  fill
                  unoptimized
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-[#EAF4F8]">
                  {post.title}
                </h3>
                <span className="shrink-0 font-mono text-[10px] uppercase text-[#5ED3D5]">
                  FIG. {String(idx + 1).padStart(2, "0")}
                </span>
              </div>
              <p className="mt-1 text-xs text-[#6CA1B4]">{post.caption}</p>
            </button>
          ))}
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
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#020810]/92 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-[#5ED3D5]/25 bg-[#04182B]"
            >
              <div className="flex items-center justify-between border-b border-[#5ED3D5]/15 px-6 py-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#5ED3D5]">
                  {selectedPost.category}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedPost(null)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#5ED3D5]/25 text-[#EAF4F8] transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
                  aria-label="Tutup lightbox"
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

              <div className="border-t border-[#5ED3D5]/15 p-6">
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
