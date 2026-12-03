"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { RevealText } from "@/components/ui/RevealText";
import type { GalleryPost } from "@/lib/types";

gsap.registerPlugin(ScrollTrigger);

interface GallerySectionProps {
  posts: GalleryPost[];
  source: "supabase" | "fallback";
}

export function GallerySection({ posts, source }: GallerySectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!gridRef.current) return;
      const items = gridRef.current.querySelectorAll<HTMLElement>(".lookbook-item");
      items.forEach((item, idx) => {
        gsap.fromTo(
          item,
          { y: idx % 2 === 0 ? -12 : 20 },
          {
            y: idx % 2 === 0 ? 12 : -20,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [filteredPosts.length]);

  useEffect(() => {
    if (!selectedPost) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedPost(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedPost]);

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="relative py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-[#5ED3D5]/20 pb-6 lg:flex-row lg:items-end">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#5ED3D5]">
              05 · ABYSSAL EXHIBITION (90M) ·{" "}
              {source === "supabase" ? "LIVE STORAGE" : "SAMPLE ARCHIVE"}
            </div>
            <RevealText className="mt-2">
              <h2 className="font-display text-4xl font-bold tracking-tight text-[#EAF4F8] sm:text-5xl">
                Galeri{" "}
                <span className="font-serif font-normal italic text-[#5ED3D5]">
                  Riset &amp; Ekspedisi
                </span>
              </h2>
            </RevealText>
          </div>

          <div className="flex flex-wrap gap-1.5 rounded-full border border-[#5ED3D5]/25 bg-[#030C16]/80 p-1.5">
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
                      layoutId="galleryCatPill"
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

        {filteredPosts.length === 0 ? (
          <div className="border-y border-[#5ED3D5]/15 py-14 text-center font-mono text-xs uppercase tracking-[0.18em] text-[#7CAFDF]">
            BELUM ADA DOKUMENTASI PADA KATEGORI INI.
          </div>
        ) : (
          <div ref={gridRef} className="grid gap-x-8 gap-y-14 md:grid-cols-12">
            {filteredPosts.map((post, idx) => {
              const isFeature = idx === 0 && filteredPosts.length >= 3;
              const colSpan =
                idx < 2
                  ? isFeature
                    ? "md:col-span-7"
                    : "md:col-span-5"
                  : "md:col-span-6";

              return (
                <article
                  key={post.id}
                  className={`lookbook-item group ${colSpan}`}
                >
                  <button
                    type="button"
                    data-cursor="VIEW"
                    onClick={() => setSelectedPost(post)}
                    className="block w-full text-left"
                  >
                    {/* Pure Uncluttered Photography Frame */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#5ED3D5]/20 bg-[#041425]">
                      <Image
                        src={post.imageUrl}
                        alt={post.title}
                        fill
                        unoptimized
                        sizes="(max-width: 768px) 100vw, 55vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <span className="absolute left-4 top-4 rounded-full bg-[#030C16]/80 px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-[#5ED3D5]">
                        FIG. {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#030C16]/80 text-[#EAF4F8] transition-colors group-hover:bg-[#FF5A1F] group-hover:text-[#030C16]">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    {/* Clean Editorial Caption Below Image */}
                    <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-[#5ED3D5]/15 pb-4">
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5ED3D5]">
                          {post.category}
                        </span>
                        <h3 className="mt-1 font-display text-xl font-bold text-[#EAF4F8] transition-colors group-hover:text-[#FF5A1F] sm:text-2xl">
                          {post.title}
                        </h3>
                        <p className="mt-1.5 line-clamp-2 max-w-xl text-xs leading-relaxed text-[#6CA1B4] sm:text-sm">
                          {post.caption}
                        </p>
                      </div>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        )}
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
    </section>
  );
}
