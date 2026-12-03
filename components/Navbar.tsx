"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, ShieldCheck, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { SagaraLogo } from "@/components/brand/SagaraLogo";
import { MagneticButton } from "@/components/ui/MagneticButton";

const NAV_ITEMS = [
  { depth: "00M", label: "Surface", href: "#mission" },
  { depth: "15M", label: "Filosofi", href: "#philosophy" },
  { depth: "50M", label: "3D ROV", href: "#rov-viewer" },
  { depth: "70M", label: "Armada", href: "#fleet-index" },
  { depth: "90M", label: "Arsip", href: "#gallery" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-40 flex justify-center px-4 sm:top-5">
      <div className="pointer-events-auto flex w-full max-w-4xl items-center justify-between rounded-full border border-[#5ED3D5]/25 bg-[#030C16]/75 px-4 py-2 shadow-[0_12px_40px_rgba(3,12,22,0.55)] backdrop-blur-xl sm:px-5">
        <Link
          href="#mission"
          data-cursor="HOME"
          className="flex items-center gap-2.5 pr-2"
        >
          <SagaraLogo variant="white" className="h-7 w-auto" />
          <div className="flex flex-col leading-none">
            <span className="font-display text-xs font-bold tracking-[0.2em] text-[#EAF4F8]">
              SAGARA
            </span>
            <span className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.22em] text-[#5ED3D5]">
              ITENAS ROV
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              data-cursor={item.depth}
              className="group flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#9BC2D6] transition-colors hover:bg-[#084E81]/55 hover:text-[#EAF4F8]"
            >
              <span className="text-[#5ED3D5]/75 group-hover:text-[#FF5A1F]">
                {item.depth}
              </span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <MagneticButton strength={0.2}>
            <Link
              href="/admin"
              data-cursor="ADMIN"
              className="hidden items-center gap-1.5 rounded-full border border-[#5ED3D5]/30 bg-[#084E81]/50 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#5ED3D5] transition-colors hover:border-[#FF5A1F] hover:bg-[#FF5A1F] hover:text-[#030C16] md:inline-flex"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Admin</span>
            </Link>
          </MagneticButton>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#5ED3D5]/25 bg-[#084E81]/40 text-[#EAF4F8] md:hidden"
            aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="pointer-events-auto absolute inset-x-4 top-16 rounded-3xl border border-[#5ED3D5]/20 bg-[#030C16]/95 p-4 shadow-2xl backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-2xl px-4 py-3 font-mono text-xs uppercase tracking-[0.16em] text-[#EAF4F8] transition-colors hover:bg-[#084E81]/40"
                >
                  <span>{item.label}</span>
                  <span className="text-[#5ED3D5]">{item.depth}</span>
                </a>
              ))}
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex items-center justify-between rounded-2xl bg-[#FF5A1F] px-4 py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#030C16]"
              >
                <span>Mission Control</span>
                <ShieldCheck className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
