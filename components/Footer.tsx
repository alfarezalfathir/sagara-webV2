"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ShieldCheck } from "lucide-react";
import { SagaraLogo } from "@/components/brand/SagaraLogo";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function Footer() {
  const scrollToTop = () => {
    window.dispatchEvent(new CustomEvent("sagara:scrollToTop"));
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#5ED3D5]/25 bg-[#020A14] pt-24 pb-12">
      {/* Ocean Floor Seabed Visual Layer (100.0M Seafloor) */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/ocean-seabed-floor.jpg"
          alt=""
          fill
          unoptimized
          sizes="100vw"
          className="object-cover object-bottom opacity-85"
        />
        {/* Readability scrim keeping sandy ripples & caustic floor visible at bottom */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#020A14]/92 via-[#020A14]/65 to-[#020A14]/45" />
      </div>

      {/* Gently Animated Seabed Caustic Shimmer Line */}
      <div className="pointer-events-none absolute inset-x-0 bottom-20 overflow-hidden opacity-45">
        <svg
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          className="animate-wave-slow h-14 w-[115%] text-[#5ED3D5]/25"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M0,45 Q240,12 480,48 T960,42 T1440,48" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-16 border-b border-[#5ED3D5]/20 pb-12">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#5ED3D5]">
            100.0M OCEAN FLOOR · SEABED REACHED
          </div>
          <h2 className="mt-4 font-display text-[clamp(2.4rem,8vw,6.8rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.03em] text-[#EAF4F8]">
            MENEMBUS{" "}
            <span className="font-serif font-normal italic lowercase text-[#5ED3D5]">
              kedalaman.
            </span>
          </h2>
        </div>

        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <SagaraLogo variant="white" showWordmark className="h-11 w-auto" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#EAF4F8]/85">
              Tim Riset &amp; Pengembangan Remotely Operated Vehicle (ROV)
              Institut Teknologi Nasional Bandung. Jl. PH.H. Mustofa No.23,
              Bandung 40124.
            </p>
          </div>

          <div className="md:col-span-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF5A1F]">
              NAVIGASI
            </div>
            <ul className="mt-4 space-y-2.5 font-mono text-xs text-[#EAF4F8]/85">
              <li>
                <a href="#mission" className="hover:text-[#5ED3D5]">
                  01 · Surface Launch
                </a>
              </li>
              <li>
                <a href="#philosophy" className="hover:text-[#5ED3D5]">
                  02 · Dock Filosofis
                </a>
              </li>
              <li>
                <a href="#rov-viewer" className="hover:text-[#5ED3D5]">
                  03 · 3D Digital Twin
                </a>
              </li>
              <li>
                <a href="#fleet-index" className="hover:text-[#5ED3D5]">
                  04 · Armada &amp; Divisi
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#5ED3D5]">
                  05 · Galeri Riset
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col items-start justify-between gap-4 md:col-span-4 md:items-end">
            <MagneticButton strength={0.22}>
              <Link
                href="/admin"
                data-cursor="ADMIN"
                className="inline-flex items-center gap-2 rounded-full border border-[#5ED3D5]/35 bg-[#084E81]/50 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-[#5ED3D5] transition-colors hover:border-[#FF5A1F] hover:bg-[#FF5A1F] hover:text-[#030C16]"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>Admin Console</span>
              </Link>
            </MagneticButton>

            <MagneticButton strength={0.22}>
              <button
                type="button"
                data-cursor="SURFACE"
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 rounded-full border border-[#5ED3D5]/30 bg-[#030C16]/75 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-[#EAF4F8] transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
              >
                <span>Ascend to 00.0M</span>
                <ArrowUp className="h-4 w-4 text-[#FF5A1F]" />
              </button>
            </MagneticButton>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-[#5ED3D5]/15 pt-6 font-mono text-[11px] tracking-[0.16em] text-[#7CAFDF] sm:flex-row">
          <span>INSTITUT TEKNOLOGI NASIONAL BANDUNG</span>
          <span>© 2026 TIM ROV SAGARA ITENAS</span>
        </div>
      </div>
    </footer>
  );
}
