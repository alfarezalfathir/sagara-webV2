"use client";

import { Fragment, useEffect, useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import type { Vehicle } from "@/lib/types";

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

interface HomeEditorialSummaryProps {
  vehicles: Vehicle[];
}

const WELCOME_PARAGRAPH_ONE =
  "Unit riset dan pengembangan wahana robotika bawah air (Remotely Operated Vehicle) resmi dari Institut Teknologi Nasional Bandung yang memadukan mekanika kelautan, elektronika kontrol, dan visi komputer.";

const WELCOME_PARAGRAPH_TWO =
  "Berlandaskan filosofi Kedalaman, Solidaritas, dan Inovasi, kami merancang wahana 6-DOF berpresisi tinggi untuk menjawab tantangan eksplorasi dan kompetisi maritim nasional.";

function WordLitText({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, idx) => (
        <Fragment key={`${word}-${idx}`}>
          <span className="welcome-word inline-block">{word}</span>
          {idx < words.length - 1 ? " " : ""}
        </Fragment>
      ))}
    </>
  );
}

export function HomeEditorialSummary({ vehicles }: HomeEditorialSummaryProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const welcomeRef = useRef<HTMLDivElement>(null);
  const currentTopRef = useRef<HTMLDivElement>(null);
  const currentBottomRef = useRef<HTMLDivElement>(null);
  const cinemaWrapRef = useRef<HTMLElement>(null);
  const cinemaFrameRef = useRef<HTMLDivElement>(null);
  const cinemaImgRef = useRef<HTMLDivElement>(null);
  const cinemaTitleRef = useRef<HTMLDivElement>(null);

  const activeVehicle =
    vehicles.find((v) => v.status.toUpperCase() === "ACTIVE") ?? vehicles[0];

  const vehicleName = activeVehicle?.name ?? "SAGARA MK-II";
  const vehicleCode = activeVehicle?.code ?? "ROV-01";
  const vehicleYear = activeVehicle?.year ?? "2025";
  const vehicleDepth = activeVehicle?.depthRating ?? "100M";
  const vehicleThrusters = activeVehicle?.thrusters ?? "6x Vectored BLDC";
  const vehicleWeight = activeVehicle?.weight ?? "18.4 KG";
  const vehicleDescription =
    activeVehicle?.description ??
    "Wahana utama Sagara Itenas dengan twin split orange buoyancy pontoons, silinder akrilik transparan sentral, dan lengan manipulator haluan.";

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      if (welcomeRef.current) {
        if (currentTopRef.current) {
          gsap.fromTo(
            currentTopRef.current,
            { xPercent: -7 },
            {
              xPercent: 7,
              ease: "none",
              scrollTrigger: {
                trigger: welcomeRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }

        if (currentBottomRef.current) {
          gsap.fromTo(
            currentBottomRef.current,
            { xPercent: 7 },
            {
              xPercent: -7,
              ease: "none",
              scrollTrigger: {
                trigger: welcomeRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }

        gsap.fromTo(
          ".welcome-word",
          { opacity: 0.22 },
          {
            opacity: 1,
            stagger: 0.03,
            ease: "none",
            scrollTrigger: {
              trigger: welcomeRef.current,
              start: "top 78%",
              end: "center 38%",
              scrub: 0.65,
            },
          }
        );

        gsap.fromTo(
          ".welcome-cta",
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".welcome-cta",
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      if (cinemaWrapRef.current && cinemaFrameRef.current) {
        gsap.fromTo(
          cinemaFrameRef.current,
          { scale: 0.92, borderRadius: "24px" },
          {
            scale: 1,
            borderRadius: "0px",
            ease: "none",
            scrollTrigger: {
              trigger: cinemaWrapRef.current,
              start: "top 88%",
              end: "top 20%",
              scrub: 0.75,
            },
          }
        );
      }

      if (cinemaWrapRef.current && cinemaImgRef.current) {
        gsap.fromTo(
          cinemaImgRef.current,
          { yPercent: -6, scale: 1.15 },
          {
            yPercent: 6,
            scale: 1.02,
            ease: "none",
            scrollTrigger: {
              trigger: cinemaWrapRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      if (cinemaWrapRef.current && cinemaTitleRef.current) {
        gsap.fromTo(
          cinemaTitleRef.current,
          { xPercent: -3 },
          {
            xPercent: 3,
            ease: "none",
            scrollTrigger: {
              trigger: cinemaWrapRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="relative bg-[#020A14]">
      {/* Part 1: Underwater Current Welcome Statement */}
      <section
        ref={welcomeRef}
        className="relative flex min-h-[82svh] items-center overflow-hidden bg-gradient-to-b from-[#020A14] via-[#041628]/82 to-[#020A14] py-24 sm:py-32"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(8,78,129,0.28)_0%,rgba(2,10,20,0)_70%)]" />

        {/* Opposing Hydrodynamic Ghost Typography */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex select-none flex-col justify-between overflow-hidden py-8 opacity-[0.07]"
        >
          <div
            ref={currentTopRef}
            className="whitespace-nowrap font-display text-[clamp(4.5rem,17vw,14rem)] font-extrabold uppercase leading-none tracking-tighter text-transparent"
            style={{
              WebkitTextStroke: "1.5px rgba(94, 211, 213, 0.9)",
              willChange: "transform",
            }}
          >
            SAGARA · UNDERWATER · ROBOTICS · ITENAS · SAGARA
          </div>
          <div
            ref={currentBottomRef}
            className="whitespace-nowrap font-display text-[clamp(4.5rem,17vw,14rem)] font-extrabold uppercase leading-none tracking-tighter text-transparent"
            style={{
              WebkitTextStroke: "1.5px rgba(124, 175, 223, 0.9)",
              willChange: "transform",
            }}
          >
            ITENAS · KEDALAMAN · SOLIDARITAS · INOVASI · ITENAS
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#5ED3D5]">
            Tim Riset Robotika Bawah Air · Itenas Bandung
          </div>

          <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-[#EAF4F8] sm:text-5xl lg:text-6xl">
            Selamat Datang di
            <span className="mt-1 block font-serif text-4xl font-normal italic text-[#5ED3D5] sm:text-6xl lg:text-7xl">
              Sagara Itenas
            </span>
          </h2>

          <div className="mt-8 space-y-5 text-sm leading-relaxed text-[#EAF4F8]/95 sm:mt-10 sm:text-base lg:text-lg">
            <p>
              <WordLitText text={WELCOME_PARAGRAPH_ONE} />
            </p>
            <p className="text-[#CFE6F1]">
              <WordLitText text={WELCOME_PARAGRAPH_TWO} />
            </p>
          </div>

          <div className="welcome-cta mt-10 flex justify-center sm:mt-12">
            <Link
              href="/about"
              data-cursor="ABOUT"
              className="group relative inline-flex items-center gap-3 px-4 py-1"
            >
              <span className="h-9 w-1.5 -skew-x-12 bg-[#FF5A1F] transition-transform duration-300 group-hover:scale-y-110" />
              <span className="inline-flex items-center gap-2.5 bg-[#FF5A1F] px-6 py-3 -skew-x-12 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#030C16] transition-colors group-hover:bg-[#ff6d38]">
                <span className="inline-flex skew-x-12 items-center gap-2">
                  <span>Pelajari Sejarah &amp; Filosofi</span>
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </span>
              <span className="h-9 w-1.5 -skew-x-12 bg-[#5ED3D5] transition-transform duration-300 group-hover:scale-y-110" />
            </Link>
          </div>
        </div>
      </section>

      {/* Part 2: Full-Bleed Cinema Research Showcase */}
      <section
        ref={cinemaWrapRef}
        className="relative w-full overflow-hidden bg-[#020A14]"
      >
        <div
          ref={cinemaFrameRef}
          className="relative flex min-h-[88svh] w-full flex-col justify-between overflow-hidden bg-[#03101E] sm:min-h-[94svh]"
          style={{ willChange: "transform, border-radius" }}
        >
          {/* Full-Bleed Parallax Underwater Photography */}
          <div
            ref={cinemaImgRef}
            className="pointer-events-none absolute inset-0"
            style={{ willChange: "transform" }}
          >
            <Image
              src="/images/rov-mission-depth.jpg"
              alt={vehicleName}
              fill
              unoptimized
              sizes="100vw"
              className="object-cover"
            />
          </div>

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#020A14]/88 via-[#031426]/30 to-[#020A14]/92" />

          {/* Top-Center Minimal Monumental Overlay */}
          <div className="relative z-10 mx-auto max-w-5xl px-5 pt-20 text-center sm:px-8 sm:pt-24">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF5A1F]">
              Riset Utama · {vehicleCode} · {vehicleYear}
            </div>
            <div ref={cinemaTitleRef} style={{ willChange: "transform" }}>
              <h3 className="mt-3 font-display text-[clamp(2.4rem,8vw,6.4rem)] font-extrabold uppercase leading-[0.92] tracking-tight text-[#EAF4F8] drop-shadow-[0_12px_36px_rgba(2,10,20,0.65)]">
                {vehicleName}
              </h3>
            </div>
            <p className="mx-auto mt-4 max-w-2xl text-xs leading-relaxed text-[#EAF4F8]/85 sm:text-base">
              {vehicleDescription}
            </p>
          </div>

          {/* Bottom Full-Width Architectural Spec Bar */}
          <div className="relative z-10 w-full border-t border-white/15 bg-[#020A14]/65 backdrop-blur-md">
            <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 py-6 sm:px-8 lg:flex-row lg:items-center lg:px-12">
              <div className="grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-4 sm:gap-x-10">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7CAFDF]">
                    Kedalaman
                  </div>
                  <div className="mt-1 font-mono text-sm font-semibold text-[#5ED3D5]">
                    {vehicleDepth}
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7CAFDF]">
                    Propulsi
                  </div>
                  <div className="mt-1 font-mono text-sm font-semibold text-[#EAF4F8]">
                    {vehicleThrusters}
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7CAFDF]">
                    Bobot
                  </div>
                  <div className="mt-1 font-mono text-sm font-semibold text-[#EAF4F8]">
                    {vehicleWeight}
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7CAFDF]">
                    Armada
                  </div>
                  <div className="mt-1 font-mono text-sm font-semibold text-[#FF5A1F]">
                    {vehicles.length} Unit
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/garage/rov-3d"
                  data-cursor="3D ROV"
                  className="inline-flex items-center gap-2 rounded-full bg-[#5ED3D5] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#030C16] transition-transform hover:scale-[1.02]"
                >
                  <span>Model 3D</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/garage/fleet"
                  data-cursor="FLEET"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#030F1D]/70 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-[#EAF4F8] transition-colors hover:border-[#5ED3D5] hover:text-[#5ED3D5]"
                >
                  <span>Semua Armada</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#FF5A1F]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

