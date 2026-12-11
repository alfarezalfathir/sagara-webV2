"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { PageOpeningStage } from "@/components/layout/PageOpeningStage";

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const PARTNERSHIP_TIERS = [
  {
    code: "01",
    tier: "Main Partner",
    tag: "Riset & Propulsi",
    focus: "Dukungan riset utama, fabrikasi rangka, dan komponen propulsi",
    benefits: [
      "Penempatan logo utama pada bodi pontoon ROV Sagara MK-II dan seragam tim",
      "Akses dokumentasi uji coba, demo langsung, serta showcase di kampus",
      "Kolaborasi riset teknis atau proyek terapan bersama mahasiswa ITENAS",
    ],
  },
  {
    code: "02",
    tier: "Technology Partner",
    tag: "Elektronika & Sensor",
    focus: "Dukungan elektronika kontrol, sensor bawah air, dan komputasi",
    benefits: [
      "Penempatan logo pada media publikasi digital dan profil wahana ROV",
      "Kredit mitra teknologi pada presentasi kompetisi dan dokumentasi misi",
      "Laporan perkembangan riset serta hasil pengujian berkala setiap musim",
    ],
  },
  {
    code: "03",
    tier: "Supporting Partner",
    tag: "Operasional & Logistik",
    focus: "Dukungan operasional bengkel, material, dan kebutuhan kompetisi",
    benefits: [
      "Apresiasi resmi di website Sagara Itenas dan kanal media sosial tim",
      "Penyebutan mitra pendukung pada kegiatan pameran dan edukasi publik",
      "Undangan menghadiri sesi uji coba kolam dan peluncuran unit baru",
    ],
  },
];

const PARTNER_SLOTS = [
  "ITENAS BANDUNG",
  "ROBOTICS & AUTOMATION LAB",
  "MARINE INNOVATION PARTNER",
  "PARTNER SLOT TERBUKA",
];

export default function SponsorPage() {
  const tiersWrapRef = useRef<HTMLDivElement>(null);
  const ghostCurrentRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const wrap = tiersWrapRef.current;
    if (!wrap) return;

    const ctx = gsap.context(() => {
      const impactBars = wrap.querySelectorAll(".impact-fill-bar");
      if (impactBars.length > 0) {
        gsap.fromTo(
          impactBars,
          { scaleX: 0 },
          {
            scaleX: 1,
            stagger: 0.12,
            duration: 0.7,
            ease: "power2.out",
            transformOrigin: "left center",
            scrollTrigger: {
              trigger: wrap,
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      const tiers = wrap.querySelectorAll(".depth-tier-row");
      if (tiers.length > 0) {
        gsap.fromTo(
          tiers,
          { x: -24, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            stagger: 0.14,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: tiers[0],
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      if (ghostCurrentRef.current) {
        gsap.fromTo(
          ghostCurrentRef.current,
          { xPercent: -6 },
          {
            xPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: ghostCurrentRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    }, tiersWrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <div>
      <PageOpeningStage
        eyebrow="Sponsor & Kemitraan"
        titleLead="Bermitra Bersama"
        titleItalic="Sagara Itenas"
        description="Dorong lahirnya inovasi wahana bawah air karya mahasiswa Indonesia. Setiap dukungan mempercepat pengembangan teknologi ROV 6-DOF, sensor kelautan, dan kesiapan kompetisi nasional."
        metaLeft={{
          label: "Target Operasi",
          value: "100m Depth Rating ROV",
        }}
        metaCenter={{
          label: "Skema Kerjasama",
          value: "Dana Riset & In-Kind Hardware",
        }}
        scrollAnchor={{
          label: "Skema Kemitraan",
          action: "Gulir untuk Melihat Tingkatan",
          href: "#sponsor-tiers",
        }}
      />

      <div
        id="sponsor-tiers"
        ref={tiersWrapRef}
        className="overflow-hidden bg-gradient-to-b from-[#031222] to-[#020A14] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          {/* Impact Strip with Sequential Water-Fill Bars */}
          <div className="grid divide-y divide-white/15 border-b border-white/15 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="pb-6 sm:pr-6">
              <div className="impact-fill-bar mb-4 h-[2px] w-full bg-[#5ED3D5]" />
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5ED3D5]">
                Target Operasi
              </div>
              <div className="mt-2 font-display text-3xl font-bold text-[#EAF4F8]">
                100m Depth
              </div>
              <p className="mt-1 text-xs text-[#9BC2D6]">
                Ketahanan tekanan desain lambung dan kubah optik.
              </p>
            </div>
            <div className="py-6 sm:px-6 sm:pt-0">
              <div className="impact-fill-bar mb-4 h-[2px] w-full bg-[#329290]" />
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5ED3D5]">
                Kolaborasi Prodi
              </div>
              <div className="mt-2 font-display text-3xl font-bold text-[#EAF4F8]">
                Lintas Disiplin
              </div>
              <p className="mt-1 text-xs text-[#9BC2D6]">
                Teknik Mesin, Teknik Elektro, dan Informatika ITENAS Bandung.
              </p>
            </div>
            <div className="pt-6 sm:pl-6 sm:pt-0 sm:pb-6">
              <div className="impact-fill-bar mb-4 h-[2px] w-full bg-[#FF5A1F]" />
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5ED3D5]">
                Skema Kerjasama
              </div>
              <div className="mt-2 font-display text-3xl font-bold text-[#EAF4F8]">
                Dana &amp; In-Kind
              </div>
              <p className="mt-1 text-xs text-[#9BC2D6]">
                Terbuka untuk pendanaan riset maupun dukungan komponen hardware.
              </p>
            </div>
          </div>

          {/* Ocean Depth-Strata Partnership Tiers */}
          <div className="mt-16 divide-y divide-white/15 border-y border-white/15">
            {PARTNERSHIP_TIERS.map((item) => (
              <div
                key={item.code}
                className="depth-tier-row grid gap-6 py-8 lg:grid-cols-12 lg:items-start"
              >
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em]">
                    <span className="text-[#FF5A1F]">{item.code}</span>
                    <span className="text-[#5ED3D5]">{item.tag}</span>
                  </div>
                  <h2 className="mt-2 font-display text-2xl font-bold text-[#EAF4F8] sm:text-3xl">
                    {item.tier}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#7CAFDF] sm:text-sm">
                    {item.focus}
                  </p>
                </div>

                <ul className="space-y-3 text-sm text-[#CFE6F1]/85 lg:col-span-7">
                  {item.benefits.map((benefit, bIdx) => (
                    <li
                      key={benefit}
                      className="flex items-baseline gap-3.5 border-b border-white/8 pb-2.5 last:border-b-0 last:pb-0"
                    >
                      <span className="font-mono text-[10px] text-[#5ED3D5]">
                        0{bIdx + 1}
                      </span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Partner Wall with Scroll-Scrubbed Ghost Current */}
          <div className="relative mt-20">
            <div
              aria-hidden="true"
              className="pointer-events-none mb-2 flex select-none justify-center overflow-hidden opacity-[0.06]"
            >
              <div
                ref={ghostCurrentRef}
                className="whitespace-nowrap font-display text-[clamp(3rem,10vw,7.5rem)] font-extrabold uppercase leading-none tracking-tighter text-transparent"
                style={{
                  WebkitTextStroke: "1.5px rgba(94, 211, 213, 0.9)",
                  willChange: "transform",
                }}
              >
                KEMITRAAN · SAGARA ITENAS · 2026
              </div>
            </div>

            <div className="mb-5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#5ED3D5]">
              Dukungan &amp; Mitra
            </div>
            <div className="grid divide-y divide-white/15 border border-white/15 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
              {PARTNER_SLOTS.map((slot, idx) => (
                <div
                  key={slot}
                  className="flex h-28 items-center justify-center bg-[#041423]/60 px-4 text-center"
                >
                  <span
                    className={`font-mono text-xs tracking-[0.14em] ${
                      idx === PARTNER_SLOTS.length - 1
                        ? "text-[#FF5A1F]"
                        : "text-[#EAF4F8]/85"
                    }`}
                  >
                    {slot}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Single Focused Sponsorship CTA */}
          <div className="mt-16 flex flex-col items-start justify-between gap-5 border-t border-white/15 pt-10 sm:flex-row sm:items-center">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5ED3D5]">
                Proposal Kemitraan
              </div>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#EAF4F8] sm:text-3xl">
                Tertarik menjadi mitra resmi Sagara ITENAS?
              </h3>
            </div>
            <Link
              href="/contact?topic=Sponsorship"
              data-cursor="PARTNER"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#FF5A1F] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#030C16] transition-transform hover:scale-[1.02]"
            >
              <span>Ajukan Kemitraan</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
