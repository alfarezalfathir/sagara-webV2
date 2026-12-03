"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Camera, Maximize2, X } from "lucide-react";
import type { GalleryPost } from "@/lib/types";

interface GallerySectionProps {
  posts: GalleryPost[];
  source: "supabase" | "fallback";
}

export function GallerySection({ posts, source }: GallerySectionProps) {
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
      id="gallery"
      className="relative border-b border-[#94D2EB]/15 bg-[#050E1B] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-10 flex flex-col justify-between gap-4 border-b border-[#94D2EB]/15 pb-6 lg:flex-row lg:items-end"
        >
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-[#FF5A1F]">
              <Camera className="h-3.5 w-3.5" />
              <span>
                04 // MISSION ARCHIVE //{" "}
                {source === "supabase" ? "LIVE STORAGE" : "SAMPLE ARCHIVE"}
              </span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#E6F1F8] sm:text-4xl">
              GALERI RISET &amp; UJI COBA
            </h2>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const isActive = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                    isActive
                      ? "border-[#FF5A1F] bg-[#FF5A1F] text-[#040B14] font-semibold"
                      : "border-[#94D2EB]/20 bg-[#071324] text-[#8EA8BD] hover:border-[#22D3EE] hover:text-[#E6F1F8]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </motion.div>

        {filteredPosts.length === 0 ? (
          <div className="border border-[#94D2EB]/15 bg-[#071324]/60 p-10 text-center font-mono text-xs uppercase tracking-[0.18em] text-[#8EA8BD]">
            BELUM ADA DOKUMENTASI PADA KATEGORI INI.
          </div>
        ) : (
          <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {filteredPosts.map((post, idx) => (
                <motion.article
                  key={post.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                  className="group flex flex-col overflow-hidden border border-[#94D2EB]/20 bg-[#071324]/80 transition-colors hover:border-[#22D3EE]/50"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedPost(post)}
                    className="relative aspect-[16/10] w-full overflow-hidden bg-[#040B14] text-left"
                    aria-label={`Perbesar ${post.title}`}
                  >
                    <Image
                      src={post.imageUrl}
                      alt={post.title}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040B14]/85 via-transparent to-transparent" />
                    <div className="absolute left-4 top-4 border border-[#94D2EB]/25 bg-[#040B14]/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#22D3EE] backdrop-blur-sm">
                      {post.category}
                    </div>
                    <div className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center border border-[#94D2EB]/25 bg-[#040B14]/80 text-[#E6F1F8] opacity-0 transition-opacity group-hover:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5" />
                    </div>
                    <div className="absolute bottom-4 left-4 font-mono text-[10px] tracking-[0.18em] text-[#FF5A1F]">
                      IMG // {String(idx + 1).padStart(2, "0")}
                    </div>
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[#E6F1F8] transition-colors group-hover:text-[#22D3EE]">
                        {post.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#8EA8BD]">
                        {post.caption}
                      </p>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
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
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#040B14]/90 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl border border-[#94D2EB]/25 bg-[#071324]"
            >
              <div className="flex items-center justify-between border-b border-[#94D2EB]/15 px-5 py-3">
                <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#22D3EE]">
                  {selectedPost.category}
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedPost(null)}
                  className="inline-flex h-8 w-8 items-center justify-center border border-[#94D2EB]/20 text-[#E6F1F8] hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
                  aria-label="Tutup lightbox"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative aspect-[16/10] w-full bg-[#040B14]">
                <Image
                  src={selectedPost.imageUrl}
                  alt={selectedPost.title}
                  fill
                  unoptimized
                  className="object-contain"
                />
              </div>

              <div className="border-t border-[#94D2EB]/15 p-5">
                <h3 className="font-display text-xl font-semibold text-[#E6F1F8]">
                  {selectedPost.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#8EA8BD]">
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

