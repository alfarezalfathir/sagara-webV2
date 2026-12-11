"use client";

import {
  Suspense,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { PageOpeningStage } from "@/components/layout/PageOpeningStage";
import { FALLBACK_GALLERY_POSTS } from "@/lib/fallback-data";
import { fetchGalleryPosts } from "@/lib/supabase/data";
import type { GalleryPost } from "@/lib/types";

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const MISSION_TRACKS = [
  {
    code: "01",
    tag: "Competition",
    title: "Misi Kompetisi & Arena",
    desc: "Partisipasi riset robotika bawah air nasional dengan skenario inspeksi pipa, pengenalan objek, dan manipulasi lengan ROV.",
    category: "Competition",
  },
  {
    code: "02",
    tag: "Pool Test",
    title: "Pool Test & Kalibrasi 6-DOF",
    desc: "Uji kestabilan PID roll-pitch-yaw, ketahanan tekanan seal kedap air, serta penyetelan daya dorong enam thruster.",
    category: "Pool Test",
  },
  {
    code: "03",
    tag: "Fabrication",
    title: "Fabrikasi & Pengembangan",
    desc: "Proses pemesinan rangka aluminium anodized, pencetakan 3D housing sensor, serta integrasi PCB dan kamera optik.",
    category: "Fabrication",
  },
];

function ActivitiesContent() {
  const archiveRef = useRef<HTMLDivElement>(null);
  const searchParams = useSearchParams();
  const urlCategory = searchParams.get("category") ?? "All";

  const [posts, setPosts] = useState<GalleryPost[]>(FALLBACK_GALLERY_POSTS);
  const [categoryOverride, setCategoryOverride] = useState<{
    param: string;
    value: string;
  } | null>(null);
  const [selectedPost, setSelectedPost] = useState<GalleryPost | null>(null);

  const activeCategory =
    categoryOverride?.param === urlCategory
      ? categoryOverride.value
      : urlCategory;

  useEffect(() => {
    let active = true;
    void fetchGalleryPosts().then((res) => {
      if (!active) return;
      setPosts(res.posts);
    });
    return () => {
      active = false;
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

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(posts.map((p) => p.category).filter(Boolean))
    );
    if (
      urlCategory !== "All" &&
      !unique.some((c) => c.toLowerCase() === urlCategory.toLowerCase())
    ) {
      unique.push(urlCategory);
    }
    return ["All", ...unique];
  }, [posts, urlCategory]);

  const filteredPosts = useMemo(() => {
    if (activeCategory === "All") return posts;
    return posts.filter(
      (p) => p.category.toLowerCase() === activeCategory.toLowerCase()
    );
  }, [posts, activeCategory]);

  useIsomorphicLayoutEffect(() => {
    const archive = archiveRef.current;
    if (!archive) return;

    const ctx = gsap.context(() => {
      const currentLine = archive.querySelector(".tide-current-line");
      if (currentLine) {
        gsap.fromTo(
          currentLine,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            transformOrigin: "left center",
            scrollTrigger: {
              trigger: archive,
              start: "top 85%",
              end: "top 35%",
              scrub: 0.6,
            },
          }
        );
      }

      const cards = archive.querySelectorAll(".tide-gallery-card");
      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          { clipPath: "inset(12% 0% 0% 0%)", y: 20, opacity: 0.6 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            y: 0,
            opacity: 1,
            stagger: 0.08,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: cards[0],
              start: "top 86%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    }, archiveRef);

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const centerColCards = archive.querySelectorAll(".tide-col-center");
      if (centerColCards.length > 0) {
        gsap.fromTo(
          centerColCards,
          { yPercent: 4 },
          {
            yPercent: -4,
            ease: "none",
            scrollTrigger: {
              trigger: archive,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    });

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [filteredPosts.length, activeCategory]);

  return (
    <div>
      <PageOpeningStage
        eyebrow="Activities — Arsip & Dokumentasi"
        titleLead="Aktivitas &"
        titleItalic="Galeri Misi"
        description="Dokumentasi riset, pengujian kolam, kompetisi robotika bawah air, dan rekayasa perangkat keras Tim ROV Sagara Itenas Bandung."
        metaLeft={{
          label: "Total Arsip",
          value: `${String(posts.length).padStart(2, "0")} Dokumentasi`,
        }}
        metaCenter={{
          label: "Fokus Kegiatan",
          value: "Kompetisi, Pool Test & Fabrikasi",
        }}
        scrollAnchor={{
          label: "Arsip Foto",
          action: "Gulir ke Galeri Kegiatan",
          href: "#activities-archive",
        }}
      />

      <div
        id="activities-archive"
        ref={archiveRef}
        className="bg-gradient-to-b from-[#031222] to-[#020A14] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="h-[2px] w-full overflow-hidden bg-[#5ED3D5]/15">
            <div className="tide-current-line h-full w-full bg-gradient-to-r from-[#5ED3D5] via-[#329290] to-[#FF5A1F]" />
          </div>

          {/* Program & Mission Tracks */}
          <div className="grid divide-y divide-white/15 border-b border-white/15 md:grid-cols-3 md:divide-x md:divide-y-0">
            {MISSION_TRACKS.map((track) => (
              <button
                key={track.tag}
                type="button"
                onClick={() =>
                  setCategoryOverride({
                    param: urlCategory,
                    value: track.category,
                  })
                }
                className="group flex flex-col justify-between py-6 text-left transition-colors hover:bg-[#084E81]/25 md:px-6 first:md:pl-0 last:md:pr-0"
              >
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5ED3D5]">
                    {track.code} / {track.tag}
                  </div>
                  <h2 className="mt-3 font-display text-xl font-bold text-[#EAF4F8] transition-colors group-hover:text-[#5ED3D5]">
                    {track.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#CFE6F1]/75 sm:text-sm">
                    {track.desc}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Category Filter Bar */}
          <div className="mt-12 mb-10 flex flex-wrap items-center justify-between gap-4">
            <div className="no-scrollbar flex max-w-full flex-nowrap items-center gap-1.5 overflow-x-auto rounded-full border border-white/15 bg-[#030C16]/75 p-1.5 sm:flex-wrap">
              {categories.map((cat) => {
                const active =
                  cat.toLowerCase() === activeCategory.toLowerCase();
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() =>
                      setCategoryOverride({ param: urlCategory, value: cat })
                    }
                    className={`relative shrink-0 rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                      active
                        ? "font-semibold text-[#030C16]"
                        : "text-[#9BC2D6] hover:text-[#EAF4F8]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="activitiesFilterPill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-full bg-[#FF5A1F]"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>

            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7CAFDF]">
              {filteredPosts.length} Dokumentasi
            </span>
          </div>

          {/* Exhibition Lookbook Gallery Grid */}
          {filteredPosts.length === 0 ? (
            <div className="border border-white/15 bg-[#04182B]/60 p-10 text-center">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#7CAFDF]">
                Belum ada dokumentasi untuk kategori &quot;{activeCategory}
                &quot;.
              </p>
              <button
                type="button"
                onClick={() =>
                  setCategoryOverride({ param: urlCategory, value: "All" })
                }
                className="mt-4 border border-[#5ED3D5]/35 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#5ED3D5] hover:bg-[#5ED3D5] hover:text-[#030C16]"
              >
                Tampilkan Semua
              </button>
            </div>
          ) : (
            <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
              {filteredPosts.map((post, idx) => (
                <button
                  key={post.id}
                  type="button"
                  data-cursor="VIEW"
                  onClick={() => setSelectedPost(post)}
                  className={`tide-gallery-card group block text-left ${
                    idx % 3 === 1 ? "tide-col-center" : ""
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/20 bg-[#04182B] transition-all duration-300 group-hover:border-[#FF5A1F]">
                    <Image
                      src={post.imageUrl}
                      alt={post.title}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#020A14]/85 text-[#5ED3D5] transition-colors group-hover:bg-[#FF5A1F] group-hover:text-[#020A14]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="mt-3.5 flex items-baseline justify-between gap-3">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5ED3D5]">
                      {post.category}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6CA1B4]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-1 font-display text-xl font-bold text-[#EAF4F8] transition-colors group-hover:text-[#FF5A1F]">
                    {post.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#9BC2D6]">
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
    </div>
  );
}

export default function ActivitiesPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[70vh] items-center justify-center pt-28 font-mono text-xs uppercase tracking-[0.2em] text-[#5ED3D5]">
          Memuat arsip aktivitas...
        </div>
      }
    >
      <ActivitiesContent />
    </Suspense>
  );
}
