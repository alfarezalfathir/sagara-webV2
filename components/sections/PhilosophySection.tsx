"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SagaraLogo } from "@/components/brand/SagaraLogo";

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const SAGARA_PALETTE = [
  { name: "Teal Green", hex: "#329290", lightText: true },
  { name: "Deep Ocean Blue", hex: "#084E81", lightText: true },
  { name: "Turquoise", hex: "#5ED3D5", lightText: false },
  { name: "Steel Blue", hex: "#3B7DB0", lightText: true },
  { name: "Dusty Blue", hex: "#6CA1B4", lightText: true },
  { name: "Soft Blue", hex: "#7CAFDF", lightText: false },
];

const THREE_PILLARS = [
  {
    num: "01",
    title: "Kedalaman",
    desc: "Menyelami ilmu tanpa batas hingga ke akar paling dalam.",
  },
  {
    num: "02",
    title: "Solidaritas",
    desc: "Bergerak bersama seperti arus yang satu arah, tak terpecah.",
  },
  {
    num: "03",
    title: "Inovasi",
    desc: "Menciptakan solusi teknologi baru yang belum terpetakan.",
  },
];

const MISSIONS = [
  "Mengembangkan teknologi ROV yang handal, inovatif, dan kompetitif berbasis riset ilmiah.",
  "Membangun sumber daya manusia yang kompeten, berkarakter, dan berorientasi pada semangat kelautan.",
  "Berkontribusi nyata bagi perkembangan ilmu pengetahuan, teknologi, dan kebanggaan bangsa Indonesia.",
  "Menjalin kolaborasi aktif dengan institusi, industri, dan komunitas teknologi kelautan.",
];

const CORE_VALUES = [
  {
    label: "Kejujuran",
    detail: "Bekerja dengan integritas dalam setiap proses rekayasa dan kompetisi.",
  },
  {
    label: "Keberanian",
    detail: "Berani menghadapi tantangan teknis yang kompleks dan tak terduga.",
  },
  {
    label: "Ketekunan",
    detail: "Pantang menyerah dalam proses iterasi, pengujian, dan penyempurnaan.",
  },
  {
    label: "Kebersamaan",
    detail: "Menghargai setiap kontribusi, karena ROV sejati lahir dari tangan banyak orang.",
  },
];

export function PhilosophySection() {
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const slideCounterRef = useRef<HTMLSpanElement>(null);

  useIsomorphicLayoutEffect(() => {
    const pinEl = pinRef.current;
    const track = trackRef.current;
    if (!pinEl || !track) return;

    const ctx = gsap.context(() => {
      const getDistance = () =>
        Math.max(0, track.scrollWidth - window.innerWidth);

      if (slideCounterRef.current) {
        slideCounterRef.current.textContent =
          window.innerWidth >= 1024 ? "SPREAD 01 OF 04" : "01 / 07";
      }

      gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: pinEl,
          start: "top top",
          end: () =>
            `+=${Math.round(
              getDistance() * (window.innerWidth < 1024 ? 0.85 : 1)
            )}`,
          pin: true,
          scrub: 0.9,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              progressBarRef.current.style.width = `${(self.progress * 100).toFixed(1)}%`;
            }
            if (slideCounterRef.current) {
              const total = window.innerWidth >= 1024 ? 4 : 7;
              const idx = Math.min(
                total,
                Math.floor(self.progress * (total - 0.01)) + 1
              );
              slideCounterRef.current.textContent =
                total === 4 ? `SPREAD 0${idx} OF 04` : `0${idx} / 07`;
            }
          },
        },
      });
    }, pinRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="philosophy" className="relative">
      <div
        ref={pinRef}
        className="relative h-[100svh] overflow-hidden border-y border-[#5ED3D5]/25 lg:h-screen"
      >
      {/* Horizontal Monograph Track (7 full-screen slides on mobile -> 4 wide spreads on desktop) */}
      <div
        ref={trackRef}
        className="flex h-[calc(100svh-37px)] w-max flex-row lg:h-[calc(100vh-41px)]"
        style={{ willChange: "transform" }}
      >
        {/* SPREAD 01: Deep Ocean Abyss (60%) + Deep Ocean Blue Emblem (40%) */}
        <article className="contents lg:grid lg:h-full lg:w-screen lg:shrink-0 lg:grid-cols-12 lg:border-r lg:border-[#5ED3D5]/25">
          <div className="flex h-full w-screen shrink-0 flex-col justify-between border-r border-[#5ED3D5]/25 bg-gradient-to-b from-[#04182B] to-[#031222] px-5 pt-20 pb-5 text-[#EAF4F8] sm:px-12 lg:col-span-7 lg:w-auto lg:border-r-0 lg:px-16 lg:pt-24 lg:pb-14">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5ED3D5] sm:text-[11px]">
                Asal Nama &amp; Palet Resmi
              </div>
              <h2 className="mt-2.5 font-display text-2xl font-extrabold tracking-tight text-[#EAF4F8] sm:mt-4 sm:text-5xl lg:text-6xl">
                “Segara” —{" "}
                <span className="font-serif font-normal italic text-[#5ED3D5]">
                  Samudra Pengetahuan
                </span>
              </h2>
              <p className="mt-3 max-w-xl text-xs leading-relaxed text-[#CFE6F1]/85 sm:mt-5 sm:text-base">
                Berasal dari bahasa Jawa Kuno yang bermakna lautan luas. Seperti
                samudra yang selalu mengalir, beradaptasi, dan mencipta, Tim ROV
                Sagara Itenas hadir untuk menjelajahi batas-batas rekayasa
                robotika bawah air dan teknologi kelautan.
              </p>

              <div className="mt-8 hidden gap-6 border-t border-[#5ED3D5]/15 pt-5 sm:grid sm:grid-cols-2">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7CAFDF]">
                    Etimologi
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#CFE6F1]/80 sm:text-sm">
                    Segara — Bahasa Jawa Kuno, bermakna lautan luas.
                  </p>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7CAFDF]">
                    Karakter Tim
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#CFE6F1]/80 sm:text-sm">
                    Adaptif, terukur, dan kolaboratif di lingkungan ekstrem.
                  </p>
                </div>
              </div>
            </div>

            {/* Official 6-Color Architectural Stripes */}
            <div className="mt-4 border-t border-[#5ED3D5]/20 pt-3 sm:mt-10 sm:pt-6">
              <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#5ED3D5] sm:mb-3">
                Palet Warna Sagara
              </div>
              <div className="grid grid-cols-2 gap-0 border border-[#5ED3D5]/25 sm:grid-cols-3 lg:grid-cols-6">
                {SAGARA_PALETTE.map((swatch) => (
                  <div
                    key={swatch.hex}
                    className="flex h-14 flex-col justify-between p-2 transition-transform hover:-translate-y-1 sm:h-24 sm:p-2.5"
                    style={{
                      backgroundColor: swatch.hex,
                      color: swatch.lightText ? "#EAF4F8" : "#041B2D",
                    }}
                  >
                    <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.12em]">
                      {swatch.hex}
                    </span>
                    <span className="text-[11px] font-bold leading-tight">
                      {swatch.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="relative flex h-full w-screen shrink-0 flex-col justify-between border-r border-[#5ED3D5]/25 bg-[#084E81] px-5 pt-20 pb-5 text-[#EAF4F8] sm:px-12 lg:col-span-5 lg:w-auto lg:border-r-0 lg:px-14 lg:pt-24 lg:pb-14">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#5ED3D5]">
              <span>Simbol Penyu Laut</span>
              <span>Geometris</span>
            </div>

            <div className="relative my-4 flex items-center justify-center sm:my-10">
              <div className="absolute h-44 w-44 rounded-full border border-[#5ED3D5]/25 sm:h-56 sm:w-56" />
              <div className="absolute h-56 w-56 rounded-full border border-dashed border-[#7CAFDF]/20 sm:h-72 sm:w-72" />
              <SagaraLogo
                variant="white"
                showWordmark
                className="relative h-24 w-auto sm:h-32"
              />
            </div>

            <p className="border-t border-[#5ED3D5]/20 pt-4 text-xs leading-relaxed text-[#EAF4F8]/85 sm:pt-5 sm:text-sm">
              Penyu laut adalah navigator alami samudra berpresisi tinggi —
              dipadukan dengan garis sirkuit PCB dan roda gigi teknik sebagai
              simbol ketangguhan rekayasa ITENAS Bandung.
            </p>
          </div>
        </article>

        {/* SPREAD 02: Full-Bleed Teal-to-Ocean Architectural Triptych (Tiga Pilar) */}
        <article className="flex h-full w-screen shrink-0 flex-col justify-between border-r border-[#5ED3D5]/25 bg-gradient-to-br from-[#329290] via-[#084E81] to-[#04233C] px-5 pt-20 pb-5 text-[#EAF4F8] sm:px-12 lg:px-16 lg:pt-24 lg:pb-14">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EAF4F8]/20 pb-3 font-mono text-[10px] uppercase tracking-[0.2em] sm:pb-4 sm:text-[11px]">
            <span className="text-[#5ED3D5]">Tiga Pilar Filosofi</span>
            <span>Sagara Itenas Bandung</span>
          </div>

          <div className="my-auto grid divide-y divide-[#EAF4F8]/20 py-2 md:grid-cols-3 md:divide-x md:divide-y-0 md:py-8">
            {THREE_PILLARS.map((pillar) => (
              <div
                key={pillar.num}
                className="group flex flex-col justify-between py-2.5 md:px-8 md:py-4 first:md:pl-0 last:md:pr-0"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-[#5ED3D5] transition-colors group-hover:text-[#FF5A1F] sm:text-sm">
                    {pillar.num}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[#EAF4F8] sm:mt-4 sm:text-4xl lg:text-5xl">
                    {pillar.title}
                  </h3>
                </div>
                <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[#EAF4F8]/85 sm:mt-8 sm:text-base">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t border-[#EAF4F8]/20 pt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#5ED3D5] sm:pt-4">
            Melampaui Batas, Menembus Kedalaman
          </div>
        </article>

        {/* SPREAD 03: Abyssal Visi + Deep Ocean Nilai Ledger */}
        <article className="contents lg:grid lg:h-full lg:w-screen lg:shrink-0 lg:grid-cols-12 lg:border-r lg:border-[#5ED3D5]/25">
          <div className="flex h-full w-screen shrink-0 flex-col justify-between border-r border-[#5ED3D5]/25 bg-[#031426]/92 px-5 pt-20 pb-5 text-[#EAF4F8] sm:px-12 lg:col-span-7 lg:w-auto lg:border-r-0 lg:px-16 lg:pt-24 lg:pb-14">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5ED3D5] sm:text-[11px]">
              Visi Tim Sagara
            </div>

            <blockquote className="my-4 font-serif text-2xl italic leading-snug text-[#EAF4F8] sm:my-8 sm:text-4xl lg:text-5xl">
              “Menjadi tim ROV terdepan yang membawa nama ITENAS ke panggung
              nasional dan internasional, dengan semangat eksplorasi tanpa batas
              dan inovasi yang berpijak pada kearifan lokal.”
            </blockquote>

            <div className="border-t border-[#5ED3D5]/20 pt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#7CAFDF] sm:pt-4">
              INSTITUT TEKNOLOGI NASIONAL BANDUNG
            </div>
          </div>

          <div className="flex h-full w-screen shrink-0 flex-col justify-between border-r border-[#5ED3D5]/25 bg-[#0A3A63] px-5 pt-20 pb-5 text-[#EAF4F8] sm:px-12 lg:col-span-5 lg:w-auto lg:border-r-0 lg:px-14 lg:pt-24 lg:pb-14">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#EAF4F8]/80 sm:text-[11px]">
              Empat Nilai Inti
            </div>

            <div className="my-auto divide-y divide-[#EAF4F8]/20 border-y border-[#EAF4F8]/20">
              {CORE_VALUES.map((val, idx) => (
                <div key={val.label} className="py-2.5 sm:py-5">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-base font-bold text-[#EAF4F8] sm:text-xl">
                      {val.label}
                    </span>
                    <span className="font-mono text-xs text-[#5ED3D5]">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#EAF4F8]/85 sm:mt-1.5 sm:text-sm">
                    {val.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5ED3D5]">
              INTEGRITAS REKAYASA MARITIM
            </div>
          </div>
        </article>

        {/* SPREAD 04: Empat Misi + Full-Height ROV Underwater Deployment */}
        <article className="contents lg:grid lg:h-full lg:w-screen lg:shrink-0 lg:grid-cols-12 lg:bg-[#084E81] lg:text-[#EAF4F8]">
          <div className="flex h-full w-screen shrink-0 flex-col justify-between border-r border-[#5ED3D5]/25 bg-[#084E81] px-5 pt-20 pb-5 text-[#EAF4F8] sm:px-12 lg:col-span-6 lg:w-auto lg:border-r-0 lg:px-16 lg:pt-24 lg:pb-14">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5ED3D5] sm:text-[11px]">
              Empat Misi Strategis
            </div>

            <div className="my-auto divide-y divide-[#5ED3D5]/20 border-y border-[#5ED3D5]/20 py-1 sm:py-2">
              {MISSIONS.map((misi, idx) => (
                <div key={idx} className="flex items-start gap-3.5 py-2.5 sm:gap-5 sm:py-5">
                  <span className="font-mono text-xs font-semibold text-[#FF5A1F]">
                    0{idx + 1}
                  </span>
                  <p className="text-xs leading-relaxed text-[#EAF4F8]/90 sm:text-base">
                    {misi}
                  </p>
                </div>
              ))}
            </div>

            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7CAFDF]">
              Itenas Bandung Underwater Robotics
            </div>
          </div>

          <div
            data-cursor="ROV"
            className="relative h-full w-screen shrink-0 border-t border-[#5ED3D5]/20 lg:col-span-6 lg:w-auto lg:border-l lg:border-t-0"
          >
            <Image
              src="/images/rov-mission-depth.jpg"
              alt="ROV Sagara Itenas menyelam di kedalaman laut"
              fill
              unoptimized
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030C16]/85 via-transparent to-[#084E81]/25" />
            <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-2 sm:bottom-8 sm:left-8 sm:right-8">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5ED3D5]">
                  Operasi Lapangan
                </div>
                <div className="mt-1 font-display text-2xl font-bold text-[#EAF4F8]">
                  SAGARA MK-II
                </div>
              </div>
              <span className="border border-[#5ED3D5]/40 bg-[#030C16]/80 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#5ED3D5]">
                100m Class
              </span>
            </div>
          </div>
        </article>
      </div>

      {/* Fixed Monograph Progress Hairline Bar on Mobile & Desktop (Bottom) */}
      <div className="pointer-events-none relative z-20 flex w-full items-center justify-between border-t border-[#5ED3D5]/20 bg-[#030C16]/90 px-4 py-2.5 font-mono text-[9px] uppercase tracking-[0.18em] text-[#5ED3D5] sm:px-10 sm:py-3 sm:text-[10px] sm:tracking-[0.22em]">
        <span className="hidden sm:inline">Filosofi Sagara</span>
        <span className="sm:hidden">Filosofi</span>
        <div className="mx-4 h-[2px] flex-1 overflow-hidden bg-[#084E81]/45 sm:mx-8">
          <div
            ref={progressBarRef}
            style={{ width: "0%" }}
            className="h-full bg-gradient-to-r from-[#5ED3D5] via-[#329290] to-[#FF5A1F]"
          />
        </div>
        <span ref={slideCounterRef} className="text-[#FF5A1F]">
          01 / 04
        </span>
      </div>
      </div>
    </section>
  );
}
