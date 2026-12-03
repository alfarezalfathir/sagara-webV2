"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SagaraLogo } from "@/components/brand/SagaraLogo";

gsap.registerPlugin(ScrollTrigger);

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
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const slideCounterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    // Desktop: Full-bleed edge-to-edge 4-spread horizontal monograph driven by vertical scroll
    mm.add("(min-width: 1024px)", () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const getDistance = () =>
        Math.max(0, track.scrollWidth - window.innerWidth);

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getDistance()}`,
          pin: true,
          scrub: 0.9,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              progressBarRef.current.style.width = `${(self.progress * 100).toFixed(1)}%`;
            }
            if (slideCounterRef.current) {
              const idx = Math.min(4, Math.floor(self.progress * 3.99) + 1);
              slideCounterRef.current.textContent = `SPREAD 0${idx} OF 04`;
            }
          },
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="philosophy"
      className="relative overflow-hidden border-y border-[#5ED3D5]/25 lg:h-screen"
    >
      {/* Fixed Monograph Progress Hairline Bar on Desktop */}
      <div className="pointer-events-none relative z-20 hidden w-full items-center justify-between border-b border-[#084E81]/20 bg-[#030C16]/85 px-10 py-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[#5ED3D5] lg:flex">
        <span>02 · DOCK FILOSOFIS · 15M → 38M</span>
        <div className="mx-8 h-[2px] flex-1 overflow-hidden bg-[#084E81]/45">
          <div
            ref={progressBarRef}
            style={{ width: "0%" }}
            className="h-full bg-gradient-to-r from-[#5ED3D5] via-[#329290] to-[#FF5A1F]"
          />
        </div>
        <span ref={slideCounterRef} className="text-[#FF5A1F]">
          SPREAD 01 OF 04
        </span>
      </div>

      {/* Horizontal 4-Spread Monograph Track (Edge-to-Edge, No Floating Rounded Cards) */}
      <div
        ref={trackRef}
        className="flex flex-col lg:h-[calc(100vh-41px)] lg:w-max lg:flex-row"
        style={{ willChange: "transform" }}
      >
        {/* SPREAD 01: Seafoam Paper (60%) + Deep Ocean Blue Emblem (40%) */}
        <article className="grid w-full shrink-0 border-b border-[#084E81]/20 lg:h-full lg:w-screen lg:grid-cols-12 lg:border-b-0 lg:border-r lg:border-[#5ED3D5]/25">
          <div className="flex flex-col justify-between bg-[#F2F7FA] px-6 py-14 text-[#041B2D] sm:px-12 lg:col-span-7 lg:px-16 lg:py-16">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#329290]">
                15M · ASAL NAMA &amp; PALET RESMI
              </div>
              <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-[#084E81] sm:text-5xl lg:text-6xl">
                “Segara” —{" "}
                <span className="font-serif font-normal italic text-[#329290]">
                  Samudra Pengetahuan
                </span>
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#041B2D]/80 sm:text-base">
                Berasal dari bahasa Jawa Kuno yang bermakna lautan luas. Seperti
                samudra yang selalu mengalir, beradaptasi, dan mencipta, Tim ROV
                Sagara Itenas hadir untuk menjelajahi batas-batas rekayasa
                robotika bawah air dan teknologi kelautan.
              </p>
            </div>

            {/* Official 6-Color Architectural Stripes */}
            <div className="mt-10 border-t border-[#084E81]/15 pt-6">
              <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[#329290]">
                SAGARA COLOR SYSTEM
              </div>
              <div className="grid grid-cols-3 gap-0 border border-[#084E81]/15 sm:grid-cols-6">
                {SAGARA_PALETTE.map((swatch) => (
                  <div
                    key={swatch.hex}
                    className="flex h-24 flex-col justify-between p-2.5 transition-transform hover:-translate-y-1"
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

          <div className="relative flex flex-col justify-between bg-[#084E81] px-6 py-14 text-[#EAF4F8] sm:px-12 lg:col-span-5 lg:px-14 lg:py-16">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-[#5ED3D5]">
              <span>SIMBOL PENYU LAUT</span>
              <span>GEOMETRIS · SIMETRIS</span>
            </div>

            <div className="relative my-10 flex items-center justify-center">
              <div className="absolute h-56 w-56 rounded-full border border-[#5ED3D5]/25" />
              <div className="absolute h-72 w-72 rounded-full border border-dashed border-[#7CAFDF]/20" />
              <SagaraLogo
                variant="white"
                showWordmark
                className="relative h-28 w-auto sm:h-32"
              />
            </div>

            <p className="border-t border-[#5ED3D5]/20 pt-5 text-sm leading-relaxed text-[#EAF4F8]/85">
              Penyu laut adalah navigator alami samudra berpresisi tinggi —
              dipadukan dengan garis sirkuit PCB dan roda gigi teknik sebagai
              simbol ketangguhan rekayasa ITENAS Bandung.
            </p>
          </div>
        </article>

        {/* SPREAD 02: Full-Bleed Teal-to-Ocean Architectural Triptych (Tiga Pilar) */}
        <article className="flex w-full shrink-0 flex-col justify-between bg-gradient-to-br from-[#329290] via-[#084E81] to-[#04233C] px-6 py-14 text-[#EAF4F8] sm:px-12 lg:h-full lg:w-screen lg:border-r lg:border-[#5ED3D5]/25 lg:px-16 lg:py-16">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAF4F8]/20 pb-4 font-mono text-[11px] uppercase tracking-[0.22em]">
            <span className="text-[#5ED3D5]">22M · TIGA PILAR FILOSOFI</span>
            <span>SAGARA ITENAS BANDUNG</span>
          </div>

          <div className="my-auto grid divide-y divide-[#EAF4F8]/20 py-8 md:grid-cols-3 md:divide-x md:divide-y-0">
            {THREE_PILLARS.map((pillar) => (
              <div
                key={pillar.num}
                className="group flex flex-col justify-between py-6 md:px-8 md:py-4 first:md:pl-0 last:md:pr-0"
              >
                <div>
                  <span className="font-mono text-sm font-semibold text-[#5ED3D5] transition-colors group-hover:text-[#FF5A1F]">
                    {pillar.num}
                  </span>
                  <h3 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-[#EAF4F8] lg:text-5xl">
                    {pillar.title}
                  </h3>
                </div>
                <p className="mt-8 max-w-xs text-base leading-relaxed text-[#EAF4F8]/85">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t border-[#EAF4F8]/20 pt-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[#5ED3D5]">
            MELAMPAUI BATAS · MENEMBUS KEDALAMAN
          </div>
        </article>

        {/* SPREAD 03: Seafoam Paper Visi + Dusty Blue Nilai Ledger */}
        <article className="grid w-full shrink-0 lg:h-full lg:w-screen lg:grid-cols-12 lg:border-r lg:border-[#5ED3D5]/25">
          <div className="flex flex-col justify-between bg-[#F2F7FA] px-6 py-14 text-[#041B2D] sm:px-12 lg:col-span-7 lg:px-16 lg:py-16">
            <div className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#329290]">
              30M · VISI TIM SAGARA
            </div>

            <blockquote className="my-8 font-serif text-3xl italic leading-snug text-[#084E81] sm:text-4xl lg:text-5xl">
              “Menjadi tim ROV terdepan yang membawa nama ITENAS ke panggung
              nasional dan internasional, dengan semangat eksplorasi tanpa batas
              dan inovasi yang berpijak pada kearifan lokal.”
            </blockquote>

            <div className="border-t border-[#084E81]/15 pt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#3B7DB0]">
              INSTITUT TEKNOLOGI NASIONAL BANDUNG
            </div>
          </div>

          <div className="flex flex-col justify-between bg-[#3B7DB0] px-6 py-14 text-[#EAF4F8] sm:px-12 lg:col-span-5 lg:px-14 lg:py-16">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#EAF4F8]/80">
              EMPAT KOMPAS NILAI INTI
            </div>

            <div className="my-auto divide-y divide-[#EAF4F8]/20 border-y border-[#EAF4F8]/20">
              {CORE_VALUES.map((val, idx) => (
                <div key={val.label} className="py-5">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xl font-bold text-[#EAF4F8]">
                      {val.label}
                    </span>
                    <span className="font-mono text-xs text-[#5ED3D5]">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#EAF4F8]/85">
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
        <article className="grid w-full shrink-0 bg-[#084E81] text-[#EAF4F8] lg:h-full lg:w-screen lg:grid-cols-12">
          <div className="flex flex-col justify-between px-6 py-14 sm:px-12 lg:col-span-6 lg:px-16 lg:py-16">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#5ED3D5]">
              38M · EMPAT MISI STRATEGIS
            </div>

            <div className="my-auto divide-y divide-[#5ED3D5]/20 border-y border-[#5ED3D5]/20 py-2">
              {MISSIONS.map((misi, idx) => (
                <div key={idx} className="flex items-start gap-5 py-5">
                  <span className="font-mono text-xs font-semibold text-[#FF5A1F]">
                    0{idx + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-[#EAF4F8]/90 sm:text-base">
                    {misi}
                  </p>
                </div>
              ))}
            </div>

            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7CAFDF]">
              NEXT STRATUM · 50M 3D DIGITAL TWIN
            </div>
          </div>

          <div
            data-cursor="ROV"
            className="relative min-h-[340px] border-t border-[#5ED3D5]/20 lg:col-span-6 lg:h-full lg:border-l lg:border-t-0"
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
            <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5ED3D5]">
                  FIELD OPERATION
                </div>
                <div className="mt-1 font-display text-2xl font-bold text-[#EAF4F8]">
                  SAGARA MK-II
                </div>
              </div>
              <span className="rounded-full border border-[#5ED3D5]/40 bg-[#030C16]/75 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#5ED3D5]">
                100M CLASS
              </span>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
