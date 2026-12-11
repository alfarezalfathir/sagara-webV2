"use client";

import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import type { TeamMember } from "@/lib/types";

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

interface HomeClosingChaptersProps {
  members: TeamMember[];
  vehicleCount: number;
  postCount: number;
}

const CANONICAL_DIVISIONS: Array<{ name: string; scope: string }> = [
  {
    name: "Mechanical & Hull",
    scope:
      "Perancangan rangka aluminium, twin buoyancy pontoons, seal kedap air, dan lengan manipulator.",
  },
  {
    name: "Electrical & Control",
    scope:
      "Distribusi daya baterai, integrasi ESC thruster, desain PCB, serta sensor tekanan dan telemetri.",
  },
  {
    name: "Software & Vision",
    scope:
      "Algoritma kendali 6-DOF PID, komunikasi tether latensi rendah, dan deteksi objek bawah air.",
  },
  {
    name: "Management & Operations",
    scope:
      "Navigasi misi, keselamatan pengujian kolam, logistik kompetisi, dan kemitraan eksternal.",
  },
];

const PARTNER_SLOTS = [
  {
    code: "01",
    name: "ITENAS BANDUNG",
    role: "Institusi Induk",
    href: "/about",
    isOpenSlot: false,
  },
  {
    code: "02",
    name: "ROBOTICS & AUTOMATION LAB",
    role: "Fasilitas Riset",
    href: "/garage",
    isOpenSlot: false,
  },
  {
    code: "03",
    name: "MARINE RESEARCH NETWORK",
    role: "Kolaborasi Teknologi",
    href: "/activities",
    isOpenSlot: false,
  },
  {
    code: "04",
    name: "SLOT SPONSOR TERBUKA",
    role: "Kemitraan 2026",
    href: "/sponsor",
    isOpenSlot: true,
  },
];

const COLLABORATION_SCOPES = [
  {
    title: "Pendanaan Riset",
    detail: "Dukungan pengembangan wahana 6-DOF dan kesiapan kompetisi nasional.",
  },
  {
    title: "Komponen & Hardware",
    detail: "Thruster, sensor kelautan, aktuator, dan fabrikasi material.",
  },
  {
    title: "Kolaborasi Akademik",
    detail: "Riset terapan lintas disiplin bersama mahasiswa ITENAS Bandung.",
  },
];

export function HomeClosingChapters({
  members,
  vehicleCount,
  postCount,
}: HomeClosingChaptersProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const teamSectionRef = useRef<HTMLElement>(null);
  const metricsRef = useRef<HTMLDivElement>(null);
  const partnerBandRef = useRef<HTMLElement>(null);
  const partnerCurrentRef = useRef<HTMLDivElement>(null);
  const membersNumRef = useRef<HTMLSpanElement>(null);
  const vehiclesNumRef = useRef<HTMLSpanElement>(null);
  const postsNumRef = useRef<HTMLSpanElement>(null);

  const divisionSummary = useMemo(() => {
    const counts = new Map<string, number>();
    for (const member of members) {
      const key = member.division.trim();
      if (!key) continue;
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }

    const canonicalNames = new Set(CANONICAL_DIVISIONS.map((d) => d.name));
    const list = CANONICAL_DIVISIONS.map((div) => ({
      name: div.name,
      scope: div.scope,
      count: counts.get(div.name) ?? 0,
    }));

    for (const [name, count] of counts.entries()) {
      if (!canonicalNames.has(name)) {
        list.push({
          name,
          scope: "Kolaborasi teknis dan dukungan operasional Tim Sagara Itenas.",
          count,
        });
      }
    }

    return list;
  }, [members]);

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      if (metricsRef.current) {
        const targets = [
          { el: membersNumRef.current, finalVal: members.length },
          { el: vehiclesNumRef.current, finalVal: vehicleCount },
          { el: postsNumRef.current, finalVal: postCount },
        ];

        ScrollTrigger.create({
          trigger: metricsRef.current,
          start: "top 88%",
          once: true,
          onEnter: () => {
            targets.forEach(({ el, finalVal }) => {
              if (!el) return;
              const counter = { value: 0 };
              gsap.to(counter, {
                value: finalVal,
                duration: 1.05,
                ease: "power2.out",
                onUpdate: () => {
                  el.textContent = String(Math.round(counter.value)).padStart(
                    2,
                    "0"
                  );
                },
              });
            });
          },
        });
      }

      if (teamSectionRef.current) {
        gsap.fromTo(
          ".division-line",
          { scaleX: 0 },
          {
            scaleX: 1,
            stagger: 0.08,
            duration: 0.7,
            ease: "power2.out",
            transformOrigin: "left center",
            scrollTrigger: {
              trigger: teamSectionRef.current,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );

        gsap.fromTo(
          ".division-row",
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.08,
            duration: 0.65,
            ease: "power3.out",
            scrollTrigger: {
              trigger: teamSectionRef.current,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      if (partnerBandRef.current) {
        if (partnerCurrentRef.current) {
          gsap.fromTo(
            partnerCurrentRef.current,
            { xPercent: 5 },
            {
              xPercent: -5,
              ease: "none",
              scrollTrigger: {
                trigger: partnerBandRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }

        gsap.fromTo(
          ".partner-lead",
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: partnerBandRef.current,
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          }
        );

        gsap.fromTo(
          ".partner-line",
          { scaleX: 0 },
          {
            scaleX: 1,
            stagger: 0.08,
            duration: 0.7,
            ease: "power2.out",
            transformOrigin: "left center",
            scrollTrigger: {
              trigger: partnerBandRef.current,
              start: "top 78%",
              toggleActions: "play none none reverse",
            },
          }
        );

        gsap.fromTo(
          ".partner-row",
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.08,
            duration: 0.65,
            ease: "power3.out",
            scrollTrigger: {
              trigger: partnerBandRef.current,
              start: "top 78%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    }, rootRef);

    return () => ctx.revert();
  }, [members.length, vehicleCount, postCount]);

  return (
    <div ref={rootRef} className="relative">
      {/* Skuad Lintas Disiplin Strip (Seamless transition from #020A14) */}
      <section
        ref={teamSectionRef}
        className="bg-gradient-to-b from-[#020A14] via-[#03101E] to-[#03101E] py-24 sm:py-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-8 border-b border-[#5ED3D5]/20 pb-8 lg:flex-row lg:items-end">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5ED3D5]">
                Our Team — Lintas Disiplin Itenas
              </div>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#EAF4F8] sm:text-5xl">
                Empat Divisi,{" "}
                <span className="font-serif font-normal italic text-[#5ED3D5]">
                  Satu Arah Arus
                </span>
              </h2>
            </div>

            <div
              ref={metricsRef}
              className="grid grid-cols-3 gap-6 border-t border-white/10 pt-5 sm:gap-10 lg:border-t-0 lg:pt-0"
            >
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7CAFDF]">
                  Anggota Tim
                </div>
                <div className="mt-1 font-display text-2xl font-bold tabular-nums text-[#EAF4F8] sm:text-3xl">
                  <span ref={membersNumRef}>
                    {String(members.length).padStart(2, "0")}
                  </span>
                </div>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7CAFDF]">
                  Unit Wahana
                </div>
                <div className="mt-1 font-display text-2xl font-bold tabular-nums text-[#5ED3D5] sm:text-3xl">
                  <span ref={vehiclesNumRef}>
                    {String(vehicleCount).padStart(2, "0")}
                  </span>
                </div>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7CAFDF]">
                  Arsip Misi
                </div>
                <div className="mt-1 font-display text-2xl font-bold tabular-nums text-[#FF5A1F] sm:text-3xl">
                  <span ref={postsNumRef}>
                    {String(postCount).padStart(2, "0")}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div>
            {divisionSummary.map((div, idx) => (
              <div key={div.name}>
                <Link
                  href="/team"
                  data-cursor="CREW"
                  className="division-row group grid grid-cols-1 gap-2 px-2 py-6 transition-colors duration-300 hover:bg-[#084E81]/30 sm:px-4 md:grid-cols-12 md:items-center md:gap-4"
                >
                  <div className="flex items-center gap-3 md:col-span-4">
                    <span className="font-mono text-xs text-[#FF5A1F]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display text-xl font-bold tracking-tight text-[#EAF4F8] transition-transform duration-300 group-hover:translate-x-2 group-hover:text-[#5ED3D5] sm:text-2xl">
                      {div.name}
                    </h3>
                  </div>

                  <p className="text-xs leading-relaxed text-[#CFE6F1]/80 sm:text-sm md:col-span-6">
                    {div.scope}
                  </p>

                  <div className="flex items-center justify-between gap-3 md:col-span-2 md:justify-end">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5ED3D5]">
                      {String(div.count).padStart(2, "0")} Anggota
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#7CAFDF] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF5A1F]" />
                  </div>
                </Link>
                <div className="division-line h-px w-full bg-[#5ED3D5]/18" />
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-end">
            <Link
              href="/team"
              data-cursor="TEAM"
              className="inline-flex items-center gap-2 border border-white/20 bg-[#030F1D]/70 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-[#EAF4F8] transition-colors hover:border-[#5ED3D5] hover:text-[#5ED3D5]"
            >
              <span>Kenali Seluruh Anggota Tim</span>
              <ArrowUpRight className="h-4 w-4 text-[#FF5A1F]" />
            </Link>
          </div>
        </div>
      </section>

      {/* Deep-Ocean Asymmetric Partnership Ledger */}
      <section
        ref={partnerBandRef}
        className="relative overflow-hidden border-t border-[#5ED3D5]/18 bg-gradient-to-b from-[#03101E] via-[#04182B]/90 to-[#020A14] py-24 text-[#EAF4F8] sm:py-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 68% 58% at 80% 40%, rgba(8, 78, 129, 0.34), rgba(50, 146, 144, 0.08) 48%, transparent 72%)",
          }}
        />

        {/* Subtle Scroll-Scrubbed Ghost Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-6 flex select-none justify-center overflow-hidden opacity-[0.05]"
        >
          <div
            ref={partnerCurrentRef}
            className="whitespace-nowrap font-display text-[clamp(4rem,13vw,10.5rem)] font-extrabold uppercase leading-none tracking-tighter text-transparent"
            style={{
              WebkitTextStroke: "1.5px rgba(94, 211, 213, 0.9)",
              willChange: "transform",
            }}
          >
            PARTNERSHIP · SAGARA · 2026 · PARTNERSHIP
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
            {/* Left Editorial Narrative & CTAs */}
            <div className="partner-lead lg:col-span-5">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#5ED3D5]">
                Kemitraan &amp; Sponsor · 2026
              </div>

              <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.04] tracking-tight text-[#EAF4F8] sm:text-5xl">
                Mari Menyelam{" "}
                <span className="block font-serif font-normal italic text-[#5ED3D5]">
                  Lebih Dalam
                </span>
                Bersama Sagara.
              </h2>

              <p className="mt-5 max-w-md text-sm leading-relaxed text-[#CFE6F1]/82 sm:text-base">
                Terbuka untuk sponsor riset, dukungan komponen kelautan, dan
                kolaborasi industri bersama Tim ROV Institut Teknologi Nasional
                Bandung.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link
                  href="/sponsor"
                  data-cursor="PARTNER"
                  className="inline-flex items-center gap-2 bg-[#FF5A1F] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#030C16] transition-colors hover:bg-[#ff6d38]"
                >
                  <span>Ajukan Sponsorship</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  data-cursor="CONTACT"
                  className="inline-flex items-center gap-2 border border-white/25 bg-[#030F1D]/65 px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-[#EAF4F8] transition-colors hover:border-[#5ED3D5] hover:text-[#5ED3D5]"
                >
                  <span>Hubungi Tim</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#5ED3D5]" />
                </Link>
              </div>
            </div>

            {/* Right Architectural Partner Manifest */}
            <div className="lg:col-span-7">
              <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#7CAFDF]">
                <span>Jejaring &amp; Dukungan</span>
                <span>4 Slot</span>
              </div>

              <div className="border-t border-[#5ED3D5]/20">
                {PARTNER_SLOTS.map((slot) => (
                  <div key={slot.code}>
                    <Link
                      href={slot.href}
                      data-cursor={slot.isOpenSlot ? "SPONSOR" : "OPEN"}
                      className="partner-row group flex flex-col justify-between gap-2 px-1 py-5 transition-colors duration-300 hover:bg-[#084E81]/25 sm:flex-row sm:items-center sm:px-3"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs text-[#FF5A1F]">
                          {slot.code}
                        </span>
                        <span
                          className={`font-display text-lg font-bold tracking-wide transition-transform duration-300 group-hover:translate-x-2 sm:text-xl ${
                            slot.isOpenSlot
                              ? "text-[#FF5A1F]"
                              : "text-[#EAF4F8] group-hover:text-[#5ED3D5]"
                          }`}
                        >
                          {slot.name}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 pl-8 sm:pl-0">
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7CAFDF]">
                          {slot.role}
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-[#5ED3D5]/75 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF5A1F]" />
                      </div>
                    </Link>
                    <div className="partner-line h-px w-full bg-[#5ED3D5]/18" />
                  </div>
                ))}
              </div>

              <div className="mt-8 grid gap-6 border-t border-white/10 pt-6 sm:grid-cols-3">
                {COLLABORATION_SCOPES.map((item) => (
                  <div key={item.title}>
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5ED3D5]">
                      {item.title}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#CFE6F1]/75">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
