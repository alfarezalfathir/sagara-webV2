"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { PageOpeningStage } from "@/components/layout/PageOpeningStage";
import { FALLBACK_VEHICLES } from "@/lib/fallback-data";
import { fetchVehicles } from "@/lib/supabase/data";
import type { Vehicle } from "@/lib/types";

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const ENGINEERING_STAGES = [
  {
    code: "01",
    title: "Hidrodinamika & Lambung",
    detail:
      "Desain twin buoyancy pontoons, rangka aluminium anodize, dan distribusi ballast netral untuk stabilitas di kedalaman.",
  },
  {
    code: "02",
    title: "Propulsi & Kendali 6-DOF",
    detail:
      "Konfigurasi enam thruster vektor BLDC dengan kendali PID tertutup guna menahan orientasi roll, pitch, dan yaw.",
  },
  {
    code: "03",
    title: "Visi & Intervensi Misi",
    detail:
      "Kubah optik akrilik sentral, komunikasi tether latensi rendah, serta lengan manipulator presisi di haluan.",
  },
];

export default function GaragePage() {
  const dockRef = useRef<HTMLDivElement>(null);
  const leftChamberRef = useRef<HTMLDivElement>(null);
  const rightChamberRef = useRef<HTMLDivElement>(null);
  const [vehicles, setVehicles] = useState<Vehicle[]>(FALLBACK_VEHICLES);

  useEffect(() => {
    let active = true;
    void fetchVehicles().then((res) => {
      if (!active) return;
      setVehicles(res.vehicles);
    });
    return () => {
      active = false;
    };
  }, []);

  const activeUnit =
    vehicles.find((v) => v.status.toUpperCase() === "ACTIVE") ?? vehicles[0];

  useIsomorphicLayoutEffect(() => {
    const dock = dockRef.current;
    if (!dock) return;

    const ctx = gsap.context(() => {
      const chambers = dock.querySelectorAll(".dock-chamber");
      if (chambers.length > 0) {
        gsap.fromTo(
          chambers,
          { clipPath: "inset(8% 0% 8% 0%)", opacity: 0.55 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            stagger: 0.14,
            ease: "none",
            scrollTrigger: {
              trigger: dock,
              start: "top 85%",
              end: "top 25%",
              scrub: 0.7,
            },
          }
        );
      }

      const ballastBar = dock.querySelector(".ballast-flow-bar");
      if (ballastBar) {
        gsap.fromTo(
          ballastBar,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            transformOrigin: "left center",
            scrollTrigger: {
              trigger: ballastBar,
              start: "top 90%",
              end: "top 40%",
              scrub: 0.5,
            },
          }
        );
      }

      const stages = dock.querySelectorAll(".engineering-stage");
      if (stages.length > 0) {
        gsap.fromTo(
          stages,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.12,
            duration: 0.65,
            ease: "power3.out",
            scrollTrigger: {
              trigger: stages[0],
              start: "top 86%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    }, dockRef);

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      if (leftChamberRef.current && rightChamberRef.current) {
        gsap.fromTo(
          leftChamberRef.current,
          { yPercent: 4 },
          {
            yPercent: -4,
            ease: "none",
            scrollTrigger: {
              trigger: dock,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
        gsap.fromTo(
          rightChamberRef.current,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: dock,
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
  }, []);

  return (
    <div>
      <PageOpeningStage
        eyebrow="Garage — Pusat Rekayasa ROV"
        titleLead="Laboratorium &"
        titleItalic="Armada ROV"
        description="Pusat perancangan mekanik, sistem kendali 6-DOF, dan arsip wahana bawah air yang dikembangkan Tim Sagara Itenas Bandung."
        metaLeft={{
          label: "Unit Aktif",
          value: activeUnit?.name ?? "SAGARA MK-II",
        }}
        metaCenter={{
          label: "Propulsi",
          value: activeUnit?.thrusters ?? "6x Vectored BLDC",
        }}
        scrollAnchor={{
          label: "Eksplorasi Ruang",
          action: "Gulir untuk Membuka Dock",
          href: "#garage-dock",
        }}
      />

      <div
        id="garage-dock"
        ref={dockRef}
        className="bg-gradient-to-b from-[#031222] via-[#04182B]/70 to-[#020A14] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          {/* Hydro-Aperture 2-Column Split Chambers */}
          <div className="grid divide-y divide-white/15 border-y border-white/15 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
            <div ref={leftChamberRef} style={{ willChange: "transform" }}>
              <Link
                href="/garage/rov-3d"
                data-cursor="3D ROV"
                className="dock-chamber group flex h-full flex-col justify-between py-10 transition-colors hover:bg-[#084E81]/25 lg:pr-10 lg:py-14"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-[#5ED3D5]">
                    <span>01 / Visualisasi Interaktif</span>
                    <span>3D WebGL</span>
                  </div>
                  <h2 className="mt-6 font-display text-3xl font-bold text-[#EAF4F8] transition-colors group-hover:text-[#5ED3D5] sm:text-4xl">
                    3D ROV{" "}
                    <span className="font-serif font-normal italic text-[#5ED3D5]">
                      Digital Twin
                    </span>
                  </h2>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-[#CFE6F1]/80">
                    Putar model 3D twin-pontoon ROV Sagara secara langsung, uji
                    thruster boost, dan lihat detail kubah optik hingga manipulator.
                  </p>
                </div>

                <div className="mt-10 flex items-center justify-between border-t border-white/12 pt-5 font-mono text-xs uppercase tracking-[0.16em] text-[#5ED3D5]">
                  <span>Buka Model 3D</span>
                  <ArrowUpRight className="h-4 w-4 text-[#FF5A1F] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </Link>
            </div>

            <div ref={rightChamberRef} style={{ willChange: "transform" }}>
              <Link
                href="/garage/fleet"
                data-cursor="FLEET"
                className="dock-chamber group flex h-full flex-col justify-between py-10 transition-colors hover:bg-[#084E81]/25 lg:pl-10 lg:py-14"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-[#7CAFDF]">
                    <span>02 / Arsip Spesifikasi</span>
                    <span>{vehicles.length} Unit</span>
                  </div>
                  <h2 className="mt-6 font-display text-3xl font-bold text-[#EAF4F8] transition-colors group-hover:text-[#7CAFDF] sm:text-4xl">
                    Armada{" "}
                    <span className="font-serif font-normal italic text-[#7CAFDF]">
                      Wahana ROV
                    </span>
                  </h2>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-[#CFE6F1]/80">
                    Spesifikasi teknis tiap generasi wahana termasuk{" "}
                    <span className="font-semibold text-[#EAF4F8]">
                      {activeUnit?.name ?? "SAGARA MK-II"}
                    </span>{" "}
                    ({activeUnit?.depthRating ?? "100M"},{" "}
                    {activeUnit?.thrusters ?? "6-DOF"}).
                  </p>
                </div>

                <div className="mt-10 flex items-center justify-between border-t border-white/12 pt-5 font-mono text-xs uppercase tracking-[0.16em] text-[#7CAFDF]">
                  <span>Lihat Daftar Armada</span>
                  <ArrowUpRight className="h-4 w-4 text-[#FF5A1F] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </Link>
            </div>
          </div>

          {/* Scroll-Scrubbed Ballast Current Flow */}
          <div className="mt-20">
            <div className="mb-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#5ED3D5]">
              <span>Alur Riset &amp; Integrasi Wahana</span>
              <span>3 Tahap</span>
            </div>
            <div className="h-[2px] w-full overflow-hidden bg-[#5ED3D5]/15">
              <div className="ballast-flow-bar h-full w-full bg-gradient-to-r from-[#5ED3D5] via-[#329290] to-[#FF5A1F]" />
            </div>

            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {ENGINEERING_STAGES.map((stage) => (
                <div key={stage.code} className="engineering-stage">
                  <div className="font-mono text-xs text-[#FF5A1F]">
                    {stage.code}
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#EAF4F8]">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#CFE6F1]/80 sm:text-sm">
                    {stage.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
