"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, ShieldCheck, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const NAV_ITEMS = [
  { code: "01", label: "Mission", href: "#mission" },
  { code: "02", label: "3D ROV", href: "#rov-viewer" },
  { code: "03", label: "Index", href: "#fleet-index" },
  { code: "04", label: "Gallery", href: "#gallery" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-[#94D2EB]/15 bg-[#040B14]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand + Coordinates */}
        <div className="flex items-center gap-4">
          <Link
            href="#mission"
            className="group flex items-center gap-2.5 font-display text-sm font-bold tracking-[0.18em] text-[#E6F1F8]"
          >
            <span className="inline-block h-2.5 w-2.5 bg-[#FF5A1F] transition-transform duration-300 group-hover:scale-125" />
            <span>SAGARA // ITENAS</span>
          </Link>
          <span className="hidden border-l border-[#94D2EB]/20 pl-4 font-mono text-[11px] tracking-[0.18em] text-[#8EA8BD] lg:inline-block">
            6.8975° S, 107.6358° E — BDG
          </span>
        </div>

        {/* Desktop Indexed Navigation */}
        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.code}
              href={item.href}
              className="group flex items-center gap-1.5 font-mono text-xs tracking-[0.14em] text-[#8EA8BD] transition-colors hover:text-[#E6F1F8]"
            >
              <span className="text-[#FF5A1F] transition-transform group-hover:-translate-y-0.5">
                {item.code}
              </span>
              <span className="uppercase">{item.label}</span>
            </a>
          ))}

          <Link
            href="/admin"
            className="ml-2 inline-flex items-center gap-1.5 border border-[#94D2EB]/25 bg-[#071324] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#22D3EE] transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Admin</span>
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-9 w-9 items-center justify-center border border-[#94D2EB]/20 bg-[#071324] text-[#E6F1F8] md:hidden"
          aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-[#94D2EB]/15 bg-[#040B14]/95 md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.code}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between border border-transparent px-3 py-2.5 font-mono text-xs uppercase tracking-[0.18em] text-[#E6F1F8] hover:border-[#94D2EB]/15 hover:bg-[#071324]"
                >
                  <span>{item.label}</span>
                  <span className="text-[#FF5A1F]">{item.code}</span>
                </a>
              ))}
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex items-center justify-between border border-[#94D2EB]/25 bg-[#071324] px-3 py-2.5 font-mono text-xs uppercase tracking-[0.18em] text-[#22D3EE]"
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

