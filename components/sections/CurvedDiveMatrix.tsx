"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import type { GalleryPost } from "@/lib/types";

interface CurvedDiveMatrixProps {
  posts: GalleryPost[];
  source: "supabase" | "fallback";
}

const ROW_LETTERS = ["D", "I", "V", "E"] as const;
const COLS = 9;

// Curated cutout coordinates in the 4x9 D-I-V-E matrix so gallery previews sit balanced across rows
const CUTOUT_SLOTS: Array<[number, number]> = [
  [1, 2],
  [2, 5],
  [1, 6],
  [3, 3],
  [0, 4],
  [2, 1],
  [3, 6],
  [0, 7],
];

export function CurvedDiveMatrix({ posts, source }: CurvedDiveMatrixProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const cylinderRef = useRef<HTMLDivElement>(null);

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

  // Map filtered posts onto cutout cell keys "row-col"
  const cutoutMap = useMemo(() => {
    const map = new Map<string, { post: GalleryPost; index: number }>();
    filteredPosts.forEach((post, idx) => {
      const slot = CUTOUT_SLOTS[idx % CUTOUT_SLOTS.length];
      if (!slot) return;
      const key = `${slot[0]}-${slot[1]}`;
      if (!map.has(key)) {
        map.set(key, { post, index: idx });
      }
    });
    return map;
  }, [filteredPosts]);

  // Subtle zero-rerender pointer parallax on the cylindrical 3D stage
  useEffect(() => {
    const stage = stageRef.current;
    const cyl = cylinderRef.current;
    if (!stage || !cyl) return;

    const handleMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
      cyl.style.transform = `rotateY(${(nx * 6.5).toFixed(2)}deg) rotateX(${(-ny * 3.5).toFixed(2)}deg)`;
    };

    const handleLeave = () => {
      cyl.style.transform = "rotateY(0deg) rotateX(0deg)";
    };

    stage.addEventListener("pointermove", handleMove, { passive: true });
    stage.addEventListener("pointerleave", handleLeave);

    return () => {
      stage.removeEventListener("pointermove", handleMove);
      stage.removeEventListener("pointerleave", handleLeave);
    };
  }, []);

  useEffect(() => {
    if (!selectedPost) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedPost(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedPost]);

  return (
    <div className="relative bg-[#020810] py-20 text-[#EAF4F8] sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Top Bar: Archive Title + Category Filter Pills */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[#5ED3D5]/20 pb-6 lg:flex-row lg:items-end">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#5ED3D5]">
              90M · ABYSSAL MATRIX ·{" "}
              {source === "supabase" ? "LIVE SUPABASE" : "SAMPLE ARCHIVE"}
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#EAF4F8] sm:text-5xl">
              Galeri{" "}
              <span className="font-serif font-normal italic text-[#5ED3D5]">
                Riset &amp; Ekspedisi
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5 rounded-full border border-[#5ED3D5]/25 bg-[#041425] p-1.5">
            {categories.map((category) => {
              const isActive = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-full px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                    isActive
                      ? "text-[#030C16] font-semibold"
                      : "text-[#9BC2D6] hover:text-[#EAF4F8]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="matrixCatPill"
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

        {/* Desktop 3D Cylindrical D-I-V-E Matrix with Interactive Gallery Cutouts */}
        <div
          ref={stageRef}
          className="relative hidden overflow-hidden py-8 md:block"
          style={{ perspective: "1100px" }}
        >
          <div
            ref={cylinderRef}
            className="space-y-2 transition-transform duration-300 ease-out"
            style={{ transformStyle: "preserve-3d", willChange: "transform" }}
          >
            {ROW_LETTERS.map((letter, rowIdx) => (
              <div
                key={letter}
                className="grid grid-cols-9 items-center gap-2"
                style={{ transformStyle: "preserve-3d" }}
              >
                {Array.from({ length: COLS }).map((_, colIdx) => {
                  const centerOffset = colIdx - (COLS - 1) / 2; // -4 .. +4
                  const rotY = centerOffset * -7.5;
                  const transZ = -(Math.abs(centerOffset) * Math.abs(centerOffset)) * 5.5;
                  const scaleVal = 1 + Math.abs(centerOffset) * 0.032;

                  const cutout = cutoutMap.get(`${rowIdx}-${colIdx}`);

                  if (cutout) {
                    return (
                      <div
                        key={`${rowIdx}-${colIdx}`}
                        style={{
                          transform: `rotateY(${rotY}deg) translateZ(${transZ}px)`,
                        }}
                        className="flex flex-col items-center justify-center px-1 py-1"
                      >
                        <button
                          type="button"
                          data-cursor="VIEW"
                          onClick={() => setSelectedPost(cutout.post)}
                          className="group relative aspect-[16/11] w-full overflow-hidden rounded-lg border-2 border-[#5ED3D5]/70 bg-[#04182B] shadow-[0_0_24px_rgba(94,211,213,0.22)] transition-all duration-300 hover:scale-110 hover:border-[#FF5A1F] hover:shadow-[0_0_28px_rgba(255,90,31,0.45)]"
                        >
                          <Image
                            src={cutout.post.imageUrl}
                            alt={cutout.post.title}
                            fill
                            unoptimized
                            sizes="180px"
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                          <span className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#020810]/85 text-[#5ED3D5] transition-colors group-hover:bg-[#FF5A1F] group-hover:text-[#020810]">
                            <ArrowUpRight className="h-3 w-3" />
                          </span>
                        </button>
                        <div className="mt-1.5 w-full truncate text-center font-mono text-[9px] uppercase tracking-[0.12em] text-[#5ED3D5]">
                          FIG. {String(cutout.index + 1).padStart(2, "0")} ·{" "}
                          {cutout.post.title}
                        </div>
                      </div>
                    );
                  }

                  const isAccentCol = (rowIdx + colIdx) % 5 === 0;
                  return (
                    <div
                      key={`${rowIdx}-${colIdx}`}
                      style={{
                        transform: `rotateY(${rotY}deg) translateZ(${transZ}px) scale(${scaleVal})`,
                      }}
                      className="select-none text-center font-display text-[clamp(3.2rem,6.5vw,5.8rem)] font-extrabold leading-[0.88] tracking-tighter"
                    >
                      <span
                        className={
                          isAccentCol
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

        {/* Complete Scannable Archive Strip (Great on Mobile + All Filtered Posts) */}
        <div className="mt-10 border-t border-[#5ED3D5]/15 pt-10">
          <div className="mb-5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#7CAFDF]">
            INDEX DOKUMENTASI ({filteredPosts.length}) — KLIK UNTUK MEMPERBESAR
          </div>

          {filteredPosts.length === 0 ? (
            <div className="py-10 text-center font-mono text-xs uppercase tracking-[0.18em] text-[#6CA1B4]">
              BELUM ADA DOKUMENTASI PADA KATEGORI INI.
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {filteredPosts.map((post, idx) => (
                <button
                  key={post.id}
                  type="button"
                  data-cursor="VIEW"
                  onClick={() => setSelectedPost(post)}
                  className="group text-left"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#5ED3D5]/20 bg-[#041425]">
                    <Image
                      src={post.imageUrl}
                      alt={post.title}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-[#020810]/85 px-2.5 py-0.5 font-mono text-[9px] tracking-[0.14em] text-[#5ED3D5]">
                      FIG. {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="mt-2.5 flex items-baseline justify-between gap-2">
                    <h3 className="line-clamp-1 font-display text-sm font-bold text-[#EAF4F8] transition-colors group-hover:text-[#FF5A1F]">
                      {post.title}
                    </h3>
                    <span className="shrink-0 font-mono text-[9px] uppercase text-[#5ED3D5]">
                      {post.category}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-[#6CA1B4]">
                    {post.caption}
                  </p>
                </button>
              ))}
            </div>
          )}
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
    </div>
  );
}

