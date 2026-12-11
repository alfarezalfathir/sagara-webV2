"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { SagaraLogo } from "@/components/brand/SagaraLogo";
import { useLanguage } from "@/lib/i18n/useLanguage";

gsap.registerPlugin(ScrollTrigger);

type DropdownKey = "garage" | "activities";

interface SubNavItem {
  label: string;
  href: string;
}

const GARAGE_LINKS: SubNavItem[] = [
  { label: "Dock Overview", href: "/garage" },
  { label: "3D ROV Digital Twin", href: "/garage/rov-3d" },
  { label: "Armada Wahana", href: "/garage/fleet" },
];

const ACTIVITIES_LINKS: SubNavItem[] = [
  { label: "All Activities", href: "/activities" },
  { label: "3D DIVE Portal", href: "/#gallery" },
  { label: "Competition", href: "/activities?category=Competition" },
  { label: "Pool Test", href: "/activities?category=Pool%20Test" },
  { label: "Fabrication", href: "/activities?category=Fabrication" },
];

export function Navbar() {
  const pathname = usePathname() ?? "/";
  const { locale, setLocale, t } = useLanguage();
  const headerRef = useRef<HTMLElement>(null);
  const causticRef = useRef<HTMLDivElement>(null);
  const depthRef = useRef<HTMLSpanElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<DropdownKey | null>(null);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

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
    if (progressLineRef.current) {
      progressLineRef.current.style.transform = "scaleX(0)";
    }

    const st = ScrollTrigger.create({
      trigger: document.documentElement,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        const pct = Math.max(0, Math.min(1, self.progress));
        if (depthRef.current) {
          depthRef.current.textContent = `${(pct * 100)
            .toFixed(1)
            .padStart(4, "0")}m`;
        }
        if (progressLineRef.current) {
          progressLineRef.current.style.transform = `scaleX(${pct.toFixed(4)})`;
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

  const handleHeaderPointerMove = (e: ReactPointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const header = headerRef.current;
    const caustic = causticRef.current;
    if (!header || !caustic) return;
    const rect = header.getBoundingClientRect();
    const x = e.clientX - rect.left;
    caustic.style.setProperty("--nav-x", `${x.toFixed(1)}px`);
    caustic.style.opacity = "1";
  };

  const handleHeaderPointerLeave = () => {
    if (causticRef.current) {
      causticRef.current.style.opacity = "0";
    }
  };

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

  const isCompact = scrolled || mobileOpen;

  return (
    <header
      ref={headerRef}
      onPointerMove={handleHeaderPointerMove}
      onPointerLeave={handleHeaderPointerLeave}
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        isCompact
          ? "border-b border-[#5ED3D5]/18 bg-[#030F1D]/86 shadow-[0_8px_28px_rgba(2,10,20,0.42)] backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-[#020A14]/65 to-transparent"
      }`}
    >
      {/* Hydrodynamic Pointer-Following Caustic Sheen */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          ref={causticRef}
          className="h-full w-full opacity-0 transition-opacity duration-300"
          style={{
            background:
              "radial-gradient(260px circle at var(--nav-x, 50%) 50%, rgba(94, 211, 213, 0.14), transparent 72%)",
          }}
        />
      </div>

      {/* Submerged Waterline Dive Progress Line */}
      <div
        ref={progressLineRef}
        aria-hidden="true"
        style={{ transform: "scaleX(0)", willChange: "transform" }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-gradient-to-r from-[#5ED3D5] via-[#329290] to-[#FF5A1F]"
      />

      {mobileOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 top-16 -z-10 bg-[#020A14]/55 backdrop-blur-[2px] lg:hidden"
        />
      )}

      <div
        className={`relative mx-auto flex max-w-7xl items-center justify-between px-5 transition-[height] duration-300 sm:px-8 lg:px-12 ${
          isCompact ? "h-16" : "h-[72px]"
        }`}
      >
        {/* Brand with Subtle Buoyancy Tilt */}
        <Link
          href="/"
          data-cursor="HOME"
          onClick={() => {
            setMobileOpen(false);
            setOpenDropdown(null);
          }}
          className="group flex items-center gap-3"
        >
          <SagaraLogo
            variant="white"
            className="h-7 w-auto transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105"
          />
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold tracking-[0.18em] text-[#EAF4F8] transition-colors group-hover:text-white">
              SAGARA
            </span>
            <span className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-[#7CAFDF] transition-colors group-hover:text-[#5ED3D5]">
              Itenas ROV
            </span>
          </div>
        </Link>

        {/* Spacious Editorial Navigation with Gliding Water Hover Pill */}
        <nav
          onMouseLeave={() => setHoveredItem(null)}
          className="hidden h-full items-center gap-6 lg:flex"
          aria-label="Primary"
        >
          <Link
            href="/"
            data-cursor="HOME"
            onMouseEnter={() => setHoveredItem("/")}
            className={`relative flex h-full items-center text-[13px] font-medium tracking-wide transition-colors ${
              isActiveRoute("/")
                ? "text-white"
                : "text-[#CFE6F1]/80 hover:text-white"
            }`}
          >
            {hoveredItem === "/" && (
              <motion.span
                layoutId="navHover"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="pointer-events-none absolute inset-x-[-10px] inset-y-3 rounded-md border border-[#5ED3D5]/15 bg-[#5ED3D5]/[0.1]"
              />
            )}
            <span className="relative z-10">Home</span>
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
            onMouseEnter={() => setHoveredItem("/about")}
            className={`relative flex h-full items-center text-[13px] font-medium tracking-wide transition-colors ${
              isActiveRoute("/about")
                ? "text-white"
                : "text-[#CFE6F1]/80 hover:text-white"
            }`}
          >
            {hoveredItem === "/about" && (
              <motion.span
                layoutId="navHover"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="pointer-events-none absolute inset-x-[-10px] inset-y-3 rounded-md border border-[#5ED3D5]/15 bg-[#5ED3D5]/[0.1]"
              />
            )}
            <span className="relative z-10">About Us</span>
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
            onMouseEnter={() => {
              setOpenDropdown("garage");
              setHoveredItem("garage");
            }}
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
              {hoveredItem === "garage" && (
                <motion.span
                  layoutId="navHover"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="pointer-events-none absolute inset-x-[-10px] inset-y-3 rounded-md border border-[#5ED3D5]/15 bg-[#5ED3D5]/[0.1]"
                />
              )}
              <span className="relative z-10">Garage</span>
              <ChevronDown
                className={`relative z-10 h-3.5 w-3.5 transition-transform duration-200 ${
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
                  initial={{ opacity: 0, y: -8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute left-0 top-full w-72 pt-2"
                >
                  <div className="rounded-lg border border-white/15 bg-[#041424]/95 p-1.5 shadow-2xl backdrop-blur-xl">
                    {GARAGE_LINKS.map((sub, idx) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        onClick={() => setOpenDropdown(null)}
                        className="group block rounded-md border-l-2 border-transparent px-3.5 py-2.5 transition-all hover:border-[#5ED3D5] hover:bg-white/[0.06]"
                      >
                        <div className="text-xs font-semibold text-[#EAF4F8] transition-colors group-hover:text-[#5ED3D5]">
                          {sub.label}
                        </div>
                        <div className="mt-0.5 text-[11px] text-[#9BC2D6]">
                          {t.nav.garageDescriptions[idx]}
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
            onMouseEnter={() => setHoveredItem("/team")}
            className={`relative flex h-full items-center text-[13px] font-medium tracking-wide transition-colors ${
              isActiveRoute("/team")
                ? "text-white"
                : "text-[#CFE6F1]/80 hover:text-white"
            }`}
          >
            {hoveredItem === "/team" && (
              <motion.span
                layoutId="navHover"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="pointer-events-none absolute inset-x-[-10px] inset-y-3 rounded-md border border-[#5ED3D5]/15 bg-[#5ED3D5]/[0.1]"
              />
            )}
            <span className="relative z-10">Our Team</span>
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
            onMouseEnter={() => {
              setOpenDropdown("activities");
              setHoveredItem("activities");
            }}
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
              {hoveredItem === "activities" && (
                <motion.span
                  layoutId="navHover"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="pointer-events-none absolute inset-x-[-10px] inset-y-3 rounded-md border border-[#5ED3D5]/15 bg-[#5ED3D5]/[0.1]"
                />
              )}
              <span className="relative z-10">Activities</span>
              <ChevronDown
                className={`relative z-10 h-3.5 w-3.5 transition-transform duration-200 ${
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
                  initial={{ opacity: 0, y: -8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute left-0 top-full w-72 pt-2"
                >
                  <div className="rounded-lg border border-white/15 bg-[#041424]/95 p-1.5 shadow-2xl backdrop-blur-xl">
                    {ACTIVITIES_LINKS.map((sub, idx) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        onClick={() => setOpenDropdown(null)}
                        className="group block rounded-md border-l-2 border-transparent px-3.5 py-2.5 transition-all hover:border-[#5ED3D5] hover:bg-white/[0.06]"
                      >
                        <div className="text-xs font-semibold text-[#EAF4F8] transition-colors group-hover:text-[#5ED3D5]">
                          {sub.label}
                        </div>
                        <div className="mt-0.5 text-[11px] text-[#9BC2D6]">
                          {t.nav.activitiesDescriptions[idx]}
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
            onMouseEnter={() => setHoveredItem("/contact")}
            className={`relative flex h-full items-center text-[13px] font-medium tracking-wide transition-colors ${
              isActiveRoute("/contact")
                ? "text-white"
                : "text-[#CFE6F1]/80 hover:text-white"
            }`}
          >
            {hoveredItem === "/contact" && (
              <motion.span
                layoutId="navHover"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="pointer-events-none absolute inset-x-[-10px] inset-y-3 rounded-md border border-[#5ED3D5]/15 bg-[#5ED3D5]/[0.1]"
              />
            )}
            <span className="relative z-10">Contact</span>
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
            onMouseEnter={() => setHoveredItem("/sponsor")}
            className={`relative flex h-full items-center text-[13px] font-medium tracking-wide transition-colors ${
              isActiveRoute("/sponsor")
                ? "text-white"
                : "text-[#CFE6F1]/80 hover:text-white"
            }`}
          >
            {hoveredItem === "/sponsor" && (
              <motion.span
                layoutId="navHover"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="pointer-events-none absolute inset-x-[-10px] inset-y-3 rounded-md border border-[#5ED3D5]/15 bg-[#5ED3D5]/[0.1]"
              />
            )}
            <span className="relative z-10">Sponsor</span>
            {isActiveRoute("/sponsor") && (
              <motion.span
                layoutId="navUnderline"
                transition={{ type: "spring", stiffness: 360, damping: 30 }}
                className="absolute inset-x-0 bottom-0 h-[2px] bg-[#5ED3D5]"
              />
            )}
          </Link>
        </nav>

        {/* Right Utility: Scroll Depth + EN/ID Switcher + Admin + Mobile Menu */}
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          <span
            ref={depthRef}
            className="hidden font-mono text-[11px] tabular-nums tracking-[0.14em] text-[#5ED3D5] sm:inline"
            aria-label={t.nav.depthAriaLabel}
          >
            00.0m
          </span>

          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center border border-white/20 bg-white/[0.04] p-0.5 font-mono text-[10px] uppercase tracking-[0.12em]"
          >
            <button
              type="button"
              onClick={() => setLocale("en")}
              className={`px-2 py-1 transition-colors ${
                locale === "en"
                  ? "bg-[#5ED3D5] font-semibold text-[#030C16]"
                  : "text-[#CFE6F1]/75 hover:text-white"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLocale("id")}
              className={`px-2 py-1 transition-colors ${
                locale === "id"
                  ? "bg-[#5ED3D5] font-semibold text-[#030C16]"
                  : "text-[#CFE6F1]/75 hover:text-white"
              }`}
            >
              ID
            </button>
          </div>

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
            className="inline-flex h-9 w-9 items-center justify-center border border-white/20 bg-white/[0.04] text-[#EAF4F8] transition-colors hover:border-[#5ED3D5] lg:hidden"
            aria-label={
              mobileOpen ? t.nav.closeMenuLabel : t.nav.openMenuLabel
            }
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
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-white/10 bg-[#030F1D]/96 px-5 py-4 backdrop-blur-xl lg:hidden"
          >
            <nav
              aria-label="Mobile"
              className="mx-auto flex max-w-7xl flex-col divide-y divide-white/10"
            >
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
                      mobileExpanded === "garage"
                        ? "rotate-180 text-[#5ED3D5]"
                        : ""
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
