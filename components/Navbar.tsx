"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, ShieldCheck, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { SagaraLogo } from "@/components/brand/SagaraLogo";
import { MagneticButton } from "@/components/ui/MagneticButton";

const NAV_ITEMS = [
  { label: "Surface", href: "#mission" },
  { label: "Filosofi", href: "#philosophy" },
  { label: "3D ROV", href: "#rov-viewer" },
  { label: "Armada", href: "#fleet-index" },
  { label: "Galeri", href: "#gallery" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [activeHref, setActiveHref] = useState<string>("#mission");

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.querySelector<HTMLElement>(item.href)
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: 0.01 }
    );

    for (const section of sections) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  const currentPillHref = hoveredHref ?? activeHref;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-40 flex flex-col items-center px-3.5 sm:top-5 sm:px-4">
      {mobileOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
          className="pointer-events-auto fixed inset-0 -z-10 bg-[#020A14]/45 backdrop-blur-[2px] md:hidden"
        />
      )}

      <div className="liquid-glass-pill liquid-glass-sheen pointer-events-auto flex w-full max-w-3xl items-center justify-between rounded-full px-3.5 py-2 sm:px-5">
        {/* Minimal Brand */}
        <Link
          href="#mission"
          data-cursor="HOME"
          onClick={() => setActiveHref("#mission")}
          className="relative z-10 flex items-center gap-2.5 pr-2"
        >
          <SagaraLogo variant="white" className="h-6 w-auto" />
          <span className="font-display text-xs font-bold tracking-[0.22em] text-[#EAF4F8]">
            SAGARA
          </span>
        </Link>

        {/* Calm Fluid Water-Drop Navigation (tracks scroll + hover) */}
        <nav
          onMouseLeave={() => setHoveredHref(null)}
          className="relative z-10 hidden items-center gap-0.5 md:flex"
          aria-label="Primary"
        >
          {NAV_ITEMS.map((item) => {
            const isHighlighted = currentPillHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                data-cursor="GO"
                onMouseEnter={() => setHoveredHref(item.href)}
                onFocus={() => setHoveredHref(item.href)}
                onClick={() => setActiveHref(item.href)}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors duration-200 ${
                  isHighlighted
                    ? "text-white"
                    : "text-[#EAF4F8]/85 hover:text-white"
                }`}
              >
                {isHighlighted && (
                  <motion.span
                    layoutId="navWaterDrop"
                    transition={{
                      type: "spring",
                      stiffness: 340,
                      damping: 26,
                      mass: 0.7,
                    }}
                    className="absolute inset-0 rounded-full border border-[#5ED3D5]/45 bg-[#5ED3D5]/18 shadow-[inset_0_1.5px_0_rgba(255,255,255,0.55),0_4px_16px_rgba(94,211,213,0.28)]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Subtle Admin Link + Mobile Toggle */}
        <div className="relative z-10 flex items-center gap-2">
          <MagneticButton strength={0.18}>
            <Link
              href="/admin"
              data-cursor="ADMIN"
              className="hidden items-center gap-1.5 rounded-full border border-white/25 bg-[#04182B]/45 px-3.5 py-1.5 font-sans text-xs font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.5)] transition-colors hover:border-[#5ED3D5] hover:bg-[#5ED3D5]/25 hover:text-[#5ED3D5] md:inline-flex"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-[#5ED3D5]" />
              <span>Admin</span>
            </Link>
          </MagneticButton>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-[#04182B]/45 text-white md:hidden"
            aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Liquid Glass Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="liquid-glass pointer-events-auto mt-2.5 w-full max-w-3xl rounded-3xl p-2.5 md:hidden"
          >
            <nav
              aria-label="Mobile"
              className="relative z-10 flex flex-col gap-1"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeHref === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      setActiveHref(item.href);
                      setMobileOpen(false);
                    }}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? "border border-[#5ED3D5]/35 bg-[#5ED3D5]/18 text-white"
                        : "text-[#EAF4F8]/90 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#5ED3D5]" />
                    )}
                  </a>
                );
              })}
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="mt-1.5 flex items-center justify-between rounded-2xl bg-[#FF5A1F] px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#030C16]"
              >
                <span>Admin Console</span>
                <ShieldCheck className="h-4 w-4" />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
