"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { SagaraLogo } from "@/components/brand/SagaraLogo";

gsap.registerPlugin(ScrollTrigger);

type DropdownKey = "garage" | "activities";

interface SubNavItem {
  label: string;
  desc: string;
  href: string;
}

const GARAGE_LINKS: SubNavItem[] = [
  {
    label: "Dock Overview",
    desc: "Pusat riset dan rekayasa ROV Sagara",
    href: "/garage",
  },
  {
    label: "3D ROV Digital Twin",
    desc: "Inspeksi model 3D dan komponen wahana",
    href: "/garage/rov-3d",
  },
  {
    label: "Armada Wahana",
    desc: "Spesifikasi dan arsip unit ROV",
    href: "/garage/fleet",
  },
];

const ACTIVITIES_LINKS: SubNavItem[] = [
  {
    label: "All Activities",
    desc: "Semua dokumentasi riset dan lapangan",
    href: "/activities",
  },
  {
    label: "3D DIVE Portal",
    desc: "Galeri interaktif 3D di halaman utama",
    href: "/#gallery",
  },
  {
    label: "Competition",
    desc: "Rekam jejak misi dan kompetisi robotika",
    href: "/activities?category=Competition",
  },
  {
    label: "Pool Test",
    desc: "Uji stabilitas, kalibrasi, dan thruster",
    href: "/activities?category=Pool%20Test",
  },
  {
    label: "Fabrication",
    desc: "Manufaktur rangka, dome, dan elektronika",
    href: "/activities?category=Fabrication",
  },
];

export function Navbar() {
  const pathname = usePathname() ?? "/";
  const depthRef = useRef<HTMLSpanElement>(null);

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<DropdownKey | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (depthRef.current) depthRef.current.textContent = "00.0m";

    const st = ScrollTrigger.create({
      trigger: document.documentElement,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        if (depthRef.current) {
          const pct = Math.max(0, Math.min(1, self.progress));
          depthRef.current.textContent = `${(pct * 100)
            .toFixed(1)
            .padStart(4, "0")}m`;
        }
      },
    });

    return () => st.kill();
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isActiveRoute = (key: string): boolean => {
    if (key === "/") return pathname === "/";
    if (key === "/about") return pathname === "/about";
    if (key === "garage") return pathname.startsWith("/garage");
    if (key === "/team") return pathname === "/team";
    if (key === "activities") return pathname.startsWith("/activities");
    if (key === "/contact") return pathname === "/contact";
    if (key === "/sponsor") return pathname === "/sponsor";
    return false;
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? "border-b border-[#5ED3D5]/18 bg-[#030F1D]/86 backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-[#020A14]/65 to-transparent"
      }`}
    >
      {mobileOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 top-16 -z-10 bg-[#020A14]/55 backdrop-blur-[2px] lg:hidden"
        />
      )}

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Brand */}
        <Link
          href="/"
          data-cursor="HOME"
          onClick={() => {
            setMobileOpen(false);
            setOpenDropdown(null);
          }}
          className="flex items-center gap-3"
        >
          <SagaraLogo variant="white" className="h-7 w-auto" />
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold tracking-[0.18em] text-[#EAF4F8]">
              SAGARA
            </span>
            <span className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-[#7CAFDF]">
              Itenas ROV
            </span>
          </div>
        </Link>

        {/* Spacious Editorial Navigation */}
        <nav
          className="hidden h-full items-center gap-6 lg:flex"
          aria-label="Primary"
        >
          <Link
            href="/"
            data-cursor="HOME"
            className={`relative flex h-full items-center text-[13px] font-medium tracking-wide transition-colors ${
              isActiveRoute("/")
                ? "text-white"
                : "text-[#CFE6F1]/80 hover:text-white"
            }`}
          >
            <span>Home</span>
            {isActiveRoute("/") && (
              <motion.span
                layoutId="navUnderline"
                transition={{ type: "spring", stiffness: 360, damping: 30 }}
                className="absolute inset-x-0 bottom-0 h-[2px] bg-[#5ED3D5]"
              />
            )}
          </Link>

          <Link
            href="/about"
            data-cursor="ABOUT"
            className={`relative flex h-full items-center text-[13px] font-medium tracking-wide transition-colors ${
              isActiveRoute("/about")
                ? "text-white"
                : "text-[#CFE6F1]/80 hover:text-white"
            }`}
          >
            <span>About Us</span>
            {isActiveRoute("/about") && (
              <motion.span
                layoutId="navUnderline"
                transition={{ type: "spring", stiffness: 360, damping: 30 }}
                className="absolute inset-x-0 bottom-0 h-[2px] bg-[#5ED3D5]"
              />
            )}
          </Link>

          {/* Garage Dropdown */}
          <div
            onMouseEnter={() => setOpenDropdown("garage")}
            onMouseLeave={() => setOpenDropdown(null)}
            className="relative flex h-full items-center"
          >
            <button
              type="button"
              data-cursor="DOCK"
              aria-expanded={openDropdown === "garage"}
              onClick={() =>
                setOpenDropdown((prev) => (prev === "garage" ? null : "garage"))
              }
              className={`relative flex h-full items-center gap-1 text-[13px] font-medium tracking-wide transition-colors ${
                isActiveRoute("garage") || openDropdown === "garage"
                  ? "text-white"
                  : "text-[#CFE6F1]/80 hover:text-white"
              }`}
            >
              <span>Garage</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  openDropdown === "garage" ? "rotate-180 text-[#5ED3D5]" : ""
                }`}
              />
              {isActiveRoute("garage") && (
                <motion.span
                  layoutId="navUnderline"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-[#5ED3D5]"
                />
              )}
            </button>

            <AnimatePresence>
              {openDropdown === "garage" && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className="absolute left-0 top-full w-72 pt-2"
                >
                  <div className="rounded-lg border border-white/15 bg-[#041424]/95 p-1.5 shadow-2xl backdrop-blur-xl">
                    {GARAGE_LINKS.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        onClick={() => setOpenDropdown(null)}
                        className="group block rounded-md px-3.5 py-2.5 transition-colors hover:bg-white/[0.06]"
                      >
                        <div className="text-xs font-semibold text-[#EAF4F8] transition-colors group-hover:text-[#5ED3D5]">
                          {sub.label}
                        </div>
                        <div className="mt-0.5 text-[11px] text-[#9BC2D6]">
                          {sub.desc}
                        </div>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href="/team"
            data-cursor="CREW"
            className={`relative flex h-full items-center text-[13px] font-medium tracking-wide transition-colors ${
              isActiveRoute("/team")
                ? "text-white"
                : "text-[#CFE6F1]/80 hover:text-white"
            }`}
          >
            <span>Our Team</span>
            {isActiveRoute("/team") && (
              <motion.span
                layoutId="navUnderline"
                transition={{ type: "spring", stiffness: 360, damping: 30 }}
                className="absolute inset-x-0 bottom-0 h-[2px] bg-[#5ED3D5]"
              />
            )}
          </Link>

          {/* Activities Dropdown */}
          <div
            onMouseEnter={() => setOpenDropdown("activities")}
            onMouseLeave={() => setOpenDropdown(null)}
            className="relative flex h-full items-center"
          >
            <button
              type="button"
              data-cursor="LOGS"
              aria-expanded={openDropdown === "activities"}
              onClick={() =>
                setOpenDropdown((prev) =>
                  prev === "activities" ? null : "activities"
                )
              }
              className={`relative flex h-full items-center gap-1 text-[13px] font-medium tracking-wide transition-colors ${
                isActiveRoute("activities") || openDropdown === "activities"
                  ? "text-white"
                  : "text-[#CFE6F1]/80 hover:text-white"
              }`}
            >
              <span>Activities</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  openDropdown === "activities"
                    ? "rotate-180 text-[#5ED3D5]"
                    : ""
                }`}
              />
              {isActiveRoute("activities") && (
                <motion.span
                  layoutId="navUnderline"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-[#5ED3D5]"
                />
              )}
            </button>

            <AnimatePresence>
              {openDropdown === "activities" && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className="absolute left-0 top-full w-72 pt-2"
                >
                  <div className="rounded-lg border border-white/15 bg-[#041424]/95 p-1.5 shadow-2xl backdrop-blur-xl">
                    {ACTIVITIES_LINKS.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        onClick={() => setOpenDropdown(null)}
                        className="group block rounded-md px-3.5 py-2.5 transition-colors hover:bg-white/[0.06]"
                      >
                        <div className="text-xs font-semibold text-[#EAF4F8] transition-colors group-hover:text-[#5ED3D5]">
                          {sub.label}
                        </div>
                        <div className="mt-0.5 text-[11px] text-[#9BC2D6]">
                          {sub.desc}
                        </div>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href="/contact"
            data-cursor="CONTACT"
            className={`relative flex h-full items-center text-[13px] font-medium tracking-wide transition-colors ${
              isActiveRoute("/contact")
                ? "text-white"
                : "text-[#CFE6F1]/80 hover:text-white"
            }`}
          >
            <span>Contact</span>
            {isActiveRoute("/contact") && (
              <motion.span
                layoutId="navUnderline"
                transition={{ type: "spring", stiffness: 360, damping: 30 }}
                className="absolute inset-x-0 bottom-0 h-[2px] bg-[#5ED3D5]"
              />
            )}
          </Link>

          <Link
            href="/sponsor"
            data-cursor="PARTNER"
            className={`relative flex h-full items-center text-[13px] font-medium tracking-wide transition-colors ${
              isActiveRoute("/sponsor")
                ? "text-white"
                : "text-[#CFE6F1]/80 hover:text-white"
            }`}
          >
            <span>Sponsor</span>
            {isActiveRoute("/sponsor") && (
              <motion.span
                layoutId="navUnderline"
                transition={{ type: "spring", stiffness: 360, damping: 30 }}
                className="absolute inset-x-0 bottom-0 h-[2px] bg-[#5ED3D5]"
              />
            )}
          </Link>
        </nav>

        {/* Right Utility: Integrated Scroll Depth + Subtle Admin + Mobile Menu */}
        <div className="flex items-center gap-3.5">
          <span
            ref={depthRef}
            className="font-mono text-[11px] tabular-nums tracking-[0.14em] text-[#5ED3D5]"
            aria-label="Kedalaman scroll"
          >
            00.0m
          </span>

          <Link
            href="/admin"
            data-cursor="ADMIN"
            className="hidden border border-white/20 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#EAF4F8] transition-colors hover:border-[#5ED3D5] hover:text-[#5ED3D5] lg:inline-flex"
          >
            Admin
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center border border-white/20 bg-white/[0.04] text-[#EAF4F8] lg:hidden"
            aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Full-Width Mobile & Tablet Navigation Panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-white/10 bg-[#030F1D]/96 px-5 py-4 backdrop-blur-xl lg:hidden"
          >
            <nav aria-label="Mobile" className="mx-auto flex max-w-7xl flex-col divide-y divide-white/10">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className={`py-3 text-sm font-medium ${
                  isActiveRoute("/") ? "text-[#5ED3D5]" : "text-[#EAF4F8]"
                }`}
              >
                Home
              </Link>

              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className={`py-3 text-sm font-medium ${
                  isActiveRoute("/about") ? "text-[#5ED3D5]" : "text-[#EAF4F8]"
                }`}
              >
                About Us
              </Link>

              <div className="py-1">
                <button
                  type="button"
                  onClick={() =>
                    setMobileExpanded((prev) =>
                      prev === "garage" ? null : "garage"
                    )
                  }
                  className={`flex w-full items-center justify-between py-2.5 text-sm font-medium ${
                    isActiveRoute("garage") ? "text-[#5ED3D5]" : "text-[#EAF4F8]"
                  }`}
                >
                  <span>Garage</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileExpanded === "garage" ? "rotate-180 text-[#5ED3D5]" : ""
                    }`}
                  />
                </button>
                {mobileExpanded === "garage" && (
                  <div className="mb-2 ml-3 flex flex-col gap-1 border-l border-[#5ED3D5]/25 pl-3">
                    {GARAGE_LINKS.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        onClick={() => setMobileOpen(false)}
                        className="py-2 text-xs text-[#CFE6F1] hover:text-[#5ED3D5]"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/team"
                onClick={() => setMobileOpen(false)}
                className={`py-3 text-sm font-medium ${
                  isActiveRoute("/team") ? "text-[#5ED3D5]" : "text-[#EAF4F8]"
                }`}
              >
                Our Team
              </Link>

              <div className="py-1">
                <button
                  type="button"
                  onClick={() =>
                    setMobileExpanded((prev) =>
                      prev === "activities" ? null : "activities"
                    )
                  }
                  className={`flex w-full items-center justify-between py-2.5 text-sm font-medium ${
                    isActiveRoute("activities")
                      ? "text-[#5ED3D5]"
                      : "text-[#EAF4F8]"
                  }`}
                >
                  <span>Activities</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileExpanded === "activities"
                        ? "rotate-180 text-[#5ED3D5]"
                        : ""
                    }`}
                  />
                </button>
                {mobileExpanded === "activities" && (
                  <div className="mb-2 ml-3 flex flex-col gap-1 border-l border-[#5ED3D5]/25 pl-3">
                    {ACTIVITIES_LINKS.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        onClick={() => setMobileOpen(false)}
                        className="py-2 text-xs text-[#CFE6F1] hover:text-[#5ED3D5]"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className={`py-3 text-sm font-medium ${
                  isActiveRoute("/contact") ? "text-[#5ED3D5]" : "text-[#EAF4F8]"
                }`}
              >
                Contact
              </Link>

              <Link
                href="/sponsor"
                onClick={() => setMobileOpen(false)}
                className={`py-3 text-sm font-medium ${
                  isActiveRoute("/sponsor") ? "text-[#5ED3D5]" : "text-[#EAF4F8]"
                }`}
              >
                Sponsor
              </Link>

              <div className="pt-4 pb-2">
                <Link
                  href="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="block w-full border border-[#FF5A1F] bg-[#FF5A1F] py-2.5 text-center font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#030C16]"
                >
                  Admin
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
