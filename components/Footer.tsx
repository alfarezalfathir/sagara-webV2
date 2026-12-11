"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { SagaraLogo } from "@/components/brand/SagaraLogo";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function Footer() {
  const scrollToTop = () => {
    window.dispatchEvent(new CustomEvent("sagara:scrollToTop"));
  };

  return (
    <footer className="relative overflow-hidden bg-[#020A14] pt-20 pb-24 sm:pt-28 sm:pb-12">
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
        {/* Seamless fade from #020A14 above down to sandy seafloor */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#020A14] via-[#020A14]/65 to-[#020A14]/30" />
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
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5ED3D5]">
            Tim ROV Itenas Bandung
          </div>
          <h2 className="mt-4 font-display text-[clamp(2rem,9.2vw,6.8rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.03em] text-[#EAF4F8] sm:leading-[0.92]">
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
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 font-mono text-xs text-[#EAF4F8]/85">
              <li>
                <Link href="/" className="hover:text-[#5ED3D5]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#5ED3D5]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/garage/rov-3d" className="hover:text-[#5ED3D5]">
                  3D ROV Twin
                </Link>
              </li>
              <li>
                <Link href="/garage/fleet" className="hover:text-[#5ED3D5]">
                  Armada ROV
                </Link>
              </li>
              <li>
                <Link href="/team" className="hover:text-[#5ED3D5]">
                  Our Team
                </Link>
              </li>
              <li>
                <Link href="/activities" className="hover:text-[#5ED3D5]">
                  Activities
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#5ED3D5]">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/sponsor" className="hover:text-[#5ED3D5]">
                  Sponsor
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-start gap-3 md:col-span-4 md:flex-col md:items-end md:justify-between">
            <MagneticButton strength={0.22}>
              <Link
                href="/admin"
                data-cursor="ADMIN"
                className="inline-flex items-center gap-2 border border-white/20 bg-[#030F1D]/70 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-[#5ED3D5] transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
              >
                <span>Admin Panel</span>
              </Link>
            </MagneticButton>

            <MagneticButton strength={0.22}>
              <button
                type="button"
                data-cursor="TOP"
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 border border-white/20 bg-[#030F1D]/70 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-[#EAF4F8] transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
              >
                <span>Kembali ke Atas</span>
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
