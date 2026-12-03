"use client";

import Link from "next/link";
import { ArrowUp, ShieldCheck } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#040B14] py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 border-b border-[#94D2EB]/15 pb-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <div className="flex items-center gap-2.5 font-display text-base font-bold tracking-[0.18em] text-[#E6F1F8]">
              <span className="inline-block h-2.5 w-2.5 bg-[#FF5A1F]" />
              <span>SAGARA ITENAS // V2</span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#8EA8BD]">
              Tim Riset &amp; Pengembangan Remotely Operated Vehicle (ROV)
              Institut Teknologi Nasional Bandung. Jl. PH.H. Mustofa No.23,
              Bandung 40124.
            </p>
          </div>

          <div className="md:col-span-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF5A1F]">
              NAVIGATION
            </div>
            <ul className="mt-3 space-y-2 font-mono text-xs text-[#8EA8BD]">
              <li>
                <a href="#mission" className="hover:text-[#22D3EE]">
                  01 // Mission
                </a>
              </li>
              <li>
                <a href="#rov-viewer" className="hover:text-[#22D3EE]">
                  02 // 3D ROV Viewer
                </a>
              </li>
              <li>
                <a href="#fleet-index" className="hover:text-[#22D3EE]">
                  03 // Fleet &amp; Crew
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#22D3EE]">
                  04 // Gallery
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col items-start justify-between gap-4 md:col-span-3 md:items-end">
            <Link
              href="/admin"
              className="inline-flex items-center gap-2 border border-[#94D2EB]/20 bg-[#071324] px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-[#22D3EE] transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
            >
              <ShieldCheck className="h-4 w-4" />
              <span>Admin Console</span>
            </Link>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#8EA8BD] transition-colors hover:text-[#E6F1F8]"
            >
              <span>Return to 00.0M Surface</span>
              <ArrowUp className="h-4 w-4 text-[#FF5A1F]" />
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-3 font-mono text-[11px] tracking-[0.14em] text-[#8EA8BD]/70 sm:flex-row">
          <span>DEPTH FLOOR // 100.0M REACHED</span>
          <span>© 2026 TIM ROV SAGARA ITENAS BANDUNG</span>
        </div>
      </div>
    </footer>
  );
}

