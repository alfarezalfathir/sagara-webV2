"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { SagaraLogo } from "@/components/brand/SagaraLogo";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#5ED3D5]/18 bg-[#020A14] pt-12 pb-10 sm:pt-14 sm:pb-10">
      {/* Subtle Ocean Floor Seabed Texture */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/ocean-seabed-floor.jpg"
          alt=""
          fill
          unoptimized
          sizes="100vw"
          className="object-cover object-bottom opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#020A14] via-[#020A14]/78 to-[#020A14]/60" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          {/* Left: Brand & Contact Info */}
          <div className="md:col-span-5">
            <SagaraLogo variant="white" showWordmark className="h-10 w-auto" />

            <h3 className="mt-6 font-display text-base font-bold tracking-tight text-[#EAF4F8]">
              Contact Us
            </h3>

            <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#CFE6F1]/85 sm:text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#5ED3D5]" />
                <span>
                  Institut Teknologi Nasional (ITENAS) Bandung
                  <br />
                  Jl. PH.H. Mustofa No.23, Bandung 40124
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#5ED3D5]" />
                <a
                  href="mailto:sagara.rov@itenas.ac.id"
                  className="transition-colors hover:text-[#5ED3D5]"
                >
                  sagara.rov@itenas.ac.id
                </a>
              </li>
            </ul>
          </div>

          {/* Middle: Compact Navigation */}
          <div className="md:col-span-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF5A1F]">
              Navigasi
            </div>
            <ul className="mt-3.5 grid grid-cols-2 gap-x-4 gap-y-2 font-mono text-xs text-[#EAF4F8]/85">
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

          {/* Right: Stay Up to Date */}
          <div className="md:col-span-4">
            <h3 className="font-display text-base font-bold tracking-tight text-[#EAF4F8]">
              Stay Up to Date
            </h3>

            {subscribed ? (
              <p className="mt-3 rounded-lg border border-[#5ED3D5]/30 bg-[#04182B]/70 px-3.5 py-2.5 text-xs text-[#5ED3D5]">
                Terima kasih! Alamat email Anda telah dicatat untuk info riset
                Sagara Itenas.
              </p>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="mt-3 flex items-center gap-2"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@email.com"
                  aria-label="Alamat email untuk pembaruan"
                  className="min-w-0 flex-1 rounded-md border border-white/25 bg-[#030F1D]/75 px-3 py-2 text-xs text-[#EAF4F8] placeholder:text-[#9BC2D6]/55 outline-none transition-colors focus:border-[#5ED3D5]"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-md bg-[#FF5A1F] px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#030C16] transition-colors hover:bg-[#ff6d38]"
                >
                  Subscribe
                </button>
              </form>
            )}

            <div className="mt-4 flex items-center gap-2.5 text-[#CFE6F1]/85">
              <a
                href="https://www.instagram.com/sagara_itenas"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram Sagara Itenas"
                className="flex h-8 w-8 items-center justify-center rounded-md border border-white/15 bg-[#030F1D]/70 transition-colors hover:border-[#5ED3D5] hover:text-[#5ED3D5]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle
                    cx="17.5"
                    cy="6.5"
                    r="1"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/company/sagara-itenas-tim"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Sagara Itenas"
                className="flex h-8 w-8 items-center justify-center rounded-md border border-white/15 bg-[#030F1D]/70 transition-colors hover:border-[#5ED3D5] hover:text-[#5ED3D5]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a
                href="https://youtube.com/@sagaraitenasteam?si=VLsXD0BgaPPosnjg"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube Sagara Itenas"
                className="flex h-8 w-8 items-center justify-center rounded-md border border-white/15 bg-[#030F1D]/70 transition-colors hover:border-[#5ED3D5] hover:text-[#5ED3D5]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <rect x="2" y="5" width="20" height="14" rx="4" />
                  <polygon
                    points="10 9 16 12 10 15"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-[#5ED3D5]/15 pt-5 font-mono text-[10px] tracking-[0.16em] text-[#7CAFDF] sm:flex-row">
          <span>INSTITUT TEKNOLOGI NASIONAL BANDUNG</span>
          <span>© 2026 TIM ROV SAGARA ITENAS</span>
        </div>
      </div>
    </footer>
  );
}
